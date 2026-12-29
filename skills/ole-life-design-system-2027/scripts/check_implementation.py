#!/usr/bin/env python3

import argparse
import os
import re
import sys
import tempfile
from pathlib import Path

UI_EXT = {
    ".css",
    ".scss",
    ".less",
    ".html",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".vue",
    ".svelte",
}
SKIP_DIRS = {
    "node_modules",
    "dist",
    "build",
    ".git",
    ".next",
    "coverage",
    "vendor",
    "out",
}
SECRET_NAMES = re.compile(
    r"(^|/)\.env($|\.)|(^|/)credentials|(^|/)secrets/|\.pem$|\.key$|\.p12$|\.pfx$",
    re.I,
)
HEX_RE = re.compile(r"#[0-9A-Fa-f]{3,8}\b")
FONT_RE = re.compile(
    r"font-family\s*:\s*([^;}\n]+)|fontFamily\s*:\s*([\"'])(.*?)\2|(?:^|[^-\w])font\s*:\s*([^;}\n]+)",
    re.I,
)
EMOJI_RE = re.compile(
    "[\U0001F300-\U0001FAFF\U0001F1E6-\U0001F1FF\u2705\u274c\u2728\u2764\u26a0]"
)
VOSEO_RE = re.compile(
    r"\b("
    r"vos|sos|fijate|decime|contame|avisame|"
    r"tenés|tenes|podés|podes|querés|queres|sabés|hacés|decís|decis|venís|"
    r"andá|mirá|completá|ingresá|escribí|escribi|hacé|poné|elegí|elegi|"
    r"tocá|seguí|segui|volvé|volve|probá|proba"
    r")\b",
    re.I,
)
GOOGLE_MARK = {"#4285f4", "#34a853", "#fbbc05", "#ea4335"}
BLOCK_COMMENT = re.compile(r"/\*.*?\*/", re.S)
LINE_COMMENT = re.compile(r"(^|[^:\\])//[^\n]*", re.M)
HTML_COMMENT = re.compile(r"<!--.*?-->", re.S)
CODE_EXT = {".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"}
MAX_BYTES = 1_000_000


def skill_root():
    return Path(__file__).resolve().parent.parent


def normalize(raw):
    body = raw[1:].lower()
    if len(body) == 3:
        body = "".join(ch * 2 for ch in body)
    elif len(body) == 4:
        body = "".join(ch * 2 for ch in body)
    if len(body) == 6:
        return "#" + body
    if len(body) == 8:
        return "#" + body[:6]
    return None


def hexes(text):
    found = set()
    for match in HEX_RE.findall(text):
        color = normalize(match)
        if color:
            found.add(color)
    return found


def load_allowlists():
    ref = skill_root() / "references"
    tokens = ref / "tokens.css"
    tabla = ref / "components" / "Tabla.md"
    vista = ref / "components" / "SelectorVista.md"
    email = ref / "components" / "EmailTransaccional.md"
    missing = [path for path in (tokens, tabla, vista, email) if not path.is_file()]
    if missing:
        names = ", ".join(str(path) for path in missing)
        raise SystemExit("faltan archivos del skill: " + names)
    base = hexes(tokens.read_text(encoding="utf-8"))
    status = hexes(tabla.read_text(encoding="utf-8"))
    status |= hexes(vista.read_text(encoding="utf-8"))
    status -= base
    email_only = hexes(email.read_text(encoding="utf-8")) - base - status
    return base, status, email_only


def blank_match(match):
    return re.sub(r"[^\n]", " ", match.group(0))


def visible_text(text, ext):
    if ext in UI_EXT:
        text = BLOCK_COMMENT.sub(blank_match, text)
    if ext in CODE_EXT:
        text = LINE_COMMENT.sub(blank_match, text)
    if ext == ".html":
        text = HTML_COMMENT.sub(blank_match, text)
    return text


def consider_file(path, rel, files, warnings):
    if SECRET_NAMES.search(path.as_posix()):
        warnings.append(f"{rel}: no se leyó porque el nombre parece un secreto")
        return
    try:
        size = path.stat().st_size
    except OSError:
        warnings.append(f"{rel}: no se pudo leer")
        return
    if size > MAX_BYTES:
        warnings.append(f"{rel}: pesa más de 1 MB y no se revisó")
        return
    files.append(path)


def collect_files(root):
    files = []
    warnings = []
    if root.is_file():
        if root.suffix.lower() in UI_EXT:
            consider_file(root, root.name, files, warnings)
        return files, warnings
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [name for name in dirnames if name not in SKIP_DIRS]
        for name in filenames:
            path = Path(dirpath) / name
            if path.suffix.lower() not in UI_EXT:
                continue
            try:
                rel = str(path.relative_to(root))
            except ValueError:
                rel = str(path)
            consider_file(path, rel, files, warnings)
    return files, warnings


def font_value(match):
    if match.group(1) is not None:
        return match.group(1).strip()
    if match.group(3) is not None:
        return match.group(3).strip()
    return match.group(4).strip()


def font_ok(value, email_file):
    lowered = value.lower().strip()
    if lowered in {"inherit", "initial", "unset", "revert", "revert-layer"}:
        return True
    if "var(--font-sans)" in lowered or "var(--text-" in lowered:
        return True
    if "plus jakarta sans" in lowered:
        return False
    if re.search(r"\bgeist\b|editorial today|geist mono", lowered):
        return True
    if "var(--font-display)" in lowered or "var(--font-mono)" in lowered or "var(--type-" in lowered:
        return True
    return email_file and "monospace" in lowered


def check_file(path, rel, base, status, email_only):
    errors = []
    warnings = []
    ext = path.suffix.lower()
    raw = path.read_text(encoding="utf-8", errors="replace")
    visible = visible_text(raw, ext)
    email_file = "email" in rel.lower()
    mentions_google = "google" in rel.lower() or "google" in visible.lower()
    for number, line in enumerate(visible.splitlines(), start=1):
        for match in HEX_RE.findall(line):
            color = normalize(match)
            if color is None or color in base or color in status:
                continue
            if color in email_only and email_file:
                continue
            if color in GOOGLE_MARK and mentions_google:
                continue
            if color in email_only:
                errors.append(
                    f"{rel}:{number}: color {color} solo vale en un archivo cuyo path contiene email"
                )
            elif color in GOOGLE_MARK:
                errors.append(
                    f"{rel}:{number}: color {color} es de la marca Google y este archivo no la nombra"
                )
            else:
                errors.append(f"{rel}:{number}: color {color} fuera de tokens.css")
        for match in FONT_RE.finditer(line):
            value = font_value(match)
            if value and not font_ok(value, email_file):
                errors.append(
                    f"{rel}:{number}: font-family no usa Geist, Editorial Today ni var(--font-sans) ({value})"
                )
        if re.search(r"plus jakarta sans", line, re.I) and FONT_RE.search(line):
            errors.append(f"{rel}:{number}: Plus Jakarta Sans es anterior al rebranding. Usa Geist")
        if re.search(r"\boutfit\b", line, re.I):
            errors.append(f"{rel}:{number}: Outfit quedó afuera. Usa Geist")
        for match in VOSEO_RE.finditer(line):
            errors.append(
                f"{rel}:{number}: voseo \"{match.group(0)}\". El copy de la interfaz usa tú"
            )
        if EMOJI_RE.search(line):
            errors.append(f"{rel}:{number}: emoji. La interfaz no lleva emoji")
        if re.search(r"grayscale\s*\(", line, re.I):
            warnings.append(
                f"{rel}:{number}: grayscale() solo en una foto, con grayscale(1)"
            )
    motion = re.search(r"@keyframes|\banimation\s*:|\btransition\s*:", raw, re.I)
    if motion and "prefers-reduced-motion" not in raw:
        warnings.append(f"{rel}: hay movimiento y no aparece prefers-reduced-motion")
    return errors, warnings


def check_tree(root, base, status, email_only):
    errors = []
    files, warnings = collect_files(root)
    if not files:
        errors.append(f"{root}: no hay archivos de UI para revisar")
        return errors, warnings
    for path in files:
        try:
            rel = str(path.relative_to(root))
        except ValueError:
            rel = str(path)
        file_errors, file_warnings = check_file(path, rel, base, status, email_only)
        errors.extend(file_errors)
        warnings.extend(file_warnings)
    return errors, warnings


def print_report(errors, warnings):
    for line in errors:
        print("error " + line)
    for line in warnings:
        print("warning " + line)
    print(f"resultado: {len(errors)} errores, {len(warnings)} warnings")


def write_fixture(folder, name, text):
    path = folder / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return path


def self_test():
    base, status, email_only = load_allowlists()
    if "#2c90ff" not in base or "#c41e56" not in base:
        raise SystemExit("self-test: tokens.css no cargó índigo ni error")
    # Tras el rebranding, los colores de estado y de correo están en tokens.css,
    # así que status y email_only pueden quedar vacíos. Se verifica que los archivos carguen.
    for name in ("components/Tabla.md", "components/SelectorVista.md", "components/EmailTransaccional.md"):
        if not (skill_root() / "references").joinpath(name).read_text(encoding="utf-8").strip():
            raise SystemExit("self-test: " + name + " está vacío")
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        write_fixture(
            root,
            "ok.css",
            "button{color:var(--action-indigo,#2c90ff);font-family:var(--font-sans);"
            "transition:opacity .2s}"
            "@media (prefers-reduced-motion:reduce){button{transition:none}}",
        )
        write_fixture(root, "chip.tsx", "export const chip = { background: '#f1ebf8' }\n")
        write_fixture(
            root,
            "email/otp.tsx",
            "export const link = '#7fb0ff'\nfontFamily: \"Geist\", Helvetica, Arial\n",
        )
        write_fixture(
            root,
            "login.tsx",
            "export const mark = '#4285F4'\nconst label = 'Continuar con Google'\n",
        )
        bad = root / "bad"
        bad.mkdir()
        write_fixture(
            bad,
            "widget.css",
            "a{color:#ff00ff;font-family:Outfit,sans-serif}\n"
            "p{font:16px/1.4 Inter,sans-serif}\n",
        )
        write_fixture(bad, "copy.tsx", "export const label = 'Completá tu registro ✅'\n")
        write_fixture(bad, "mail-color.tsx", "export const link = '#7fb0ff'\n")
        ok_errors, ok_warnings = check_tree(root, base, status, email_only)
        ok_only = [line for line in ok_errors if not line.startswith("bad/")]
        bad_only = [line for line in ok_errors if line.startswith("bad/")]
        if ok_only:
            raise SystemExit("self-test: el caso válido falló\n" + "\n".join(ok_only))
        needed = ["#ff00ff", "Outfit", "Inter", "voseo", "emoji", "email"]
        blob = "\n".join(bad_only)
        missing = [word for word in needed if word not in blob]
        if missing:
            raise SystemExit("self-test: faltan hallazgos " + ", ".join(missing) + "\n" + blob)
        if any(line.startswith("ok.css:") and line.endswith("prefers-reduced-motion") for line in ok_warnings):
            raise SystemExit("self-test: ok.css no debía avisar movimiento")
        empty = root / "empty-dir"
        empty.mkdir()
        empty_errors, _ = check_tree(empty, base, status, email_only)
        if not empty_errors:
            raise SystemExit("self-test: un directorio vacío no debe pasar")
    print("self-test ok")
    return 0


def main(argv):
    parser = argparse.ArgumentParser(
        description="Revisa UI contra los tokens de Olé Life 2027."
    )
    parser.add_argument("path", nargs="?", help="Archivo o directorio de la UI")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args(argv)
    if args.self_test:
        return self_test()
    if not args.path:
        parser.error("pasá un directorio de UI, o --self-test")
    root = Path(args.path)
    if not root.exists():
        print(f"error {root}: no existe")
        return 1
    base, status, email_only = load_allowlists()
    errors, warnings = check_tree(root, base, status, email_only)
    print_report(errors, warnings)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
