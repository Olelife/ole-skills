---
name: client-data-hygiene
description: Chequeo de higiene de datos de clientes y de salud en código de Olé Life. Busca datos personales (PII), pólizas, siniestros y diagnósticos en logs, stack traces, errores HTTP, respuestas sobredimensionadas, URLs, analítica, capturas y datos de prueba. Usar al tocar logging, manejo de errores, respuestas de API, integraciones con terceros o antes de un PR que maneje datos de clientes. Informa y corrige lo nuevo sin frenar el flujo.
---

# Higiene de datos de clientes y de salud

Los datos de clientes de Olé Life (nombre, documento, mail, teléfono, póliza, siniestros, datos de salud y diagnósticos) se usan solo
donde la tarea los necesita. Este chequeo busca dónde se filtran sin querer.

## Dónde mirar (solo en el diff y lo que llama)

1. **Logs.** `console.log`, `logger.*`, `print`, logs de requests o de auditoría que escriban el body completo, el objeto cliente, headers de autorización, cookies o tokens.
   Bien: loguear un ID interno o número de caso, sin datos personales.
2. **Errores.** Respuestas HTTP o excepciones que devuelven el stack trace, la consulta, el objeto recibido o datos del cliente. Al cliente va un mensaje genérico; el detalle queda en el log interno, también sin datos personales.
3. **Respuestas sobredimensionadas.** Endpoints que devuelven el registro completo (`SELECT *`, el modelo entero, includes de relaciones) cuando la pantalla usa pocos campos,
   o listados sin filtro por dueño o tenant. Devolver solo los campos necesarios.
4. **URLs y analítica.** Datos personales en query strings, rutas, eventos de analítica, nombres de archivos o mensajes a terceros (Sentry, Slack, mails).
5. **Capturas, demos y datos de prueba.** Usar datos ficticios; si aparecen datos reales o secretos, taparlos antes de adjuntar.
6. **Salud.** Diagnósticos y datos médicos solo en el caso o sistema de ese cliente; nunca en logs, errores ni canales amplios.

## Criterio

- **Código nuevo:** corregir (sacar el dato del log o del error, recortar la respuesta) y decirlo en una línea.
- **Código existente que solo se movió:** no cambiar el comportamiento; recomendarlo en una línea y en el PR.
- No reportar como hallazgo logs que solo llevan IDs internos, códigos de estado o métricas.

## Resultado

Lista corta: archivo:línea, qué dato se expone, dónde termina (log, respuesta, tercero) y el fix mínimo.
Si no hay nada: **"Higiene de datos OK: sin hallazgos relevantes."**
En el reporte, no copiar el dato real encontrado: describirlo (por ejemplo, "loguea el DNI del cliente").
