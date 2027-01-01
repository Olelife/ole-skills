# Casuísticas de seed

Estados mínimos para recorrer Olé con datos sintéticos. El SQL lo define la skill de cada backend. Esta lista sale de las 84 features (812 escenarios) de `ole-ia-automation-testing-playwright` y del Feature Map de `ole-argos-brain` (`feature/pstack`).

Los healthchecks de producción son de solo lectura. No justifican sembrar en prod.

## Auth y sesión

Feature Map: `auth-session`. Playwright: login de advisor y de portal interno en MX, BR e INT.

- Usuario sintético de asesor y de staff por mercado.
- Roles y grants del módulo que se va a abrir. En Portal Olé, un grant faltante oculta el módulo (cobranzas, underwriting, incentivos).
- INT puede entrar por formulario nativo o por OIDC. El seed deja el usuario; el modo de auth lo define el entorno.
- Impersonación INT: usuario staff con el grant de soporte y un asesor sintético. La vista es de solo lectura.

Dueño del seed: `ole-api-auth-server`. Grants de Portal Olé: `npm run seed:grants -- --apply` en `ole-web-internalportal`, después del seed de auth.

## Prospectos y leads

Feature Map: `leads-prospects`. Playwright: assumir leads (BR), prospectos (INT), alta CNSF (MX).

- Prospecto sintético listable, con cotización abierta desde `lead_id`.
- MX y BR: lead de cotización reclamable. El primer claim gana.
- BR: lead originado en la landing Nomad, cuando el journey lo pide.
- INT: la etapa del lead se deriva de las cotizaciones. El alta INT es la que ofrece país de residencia.
- La lista de prospectos pide `lead_store=prospect`.

Dueños: `ole-api-advisorportal` (prospecto y lead) y `ole-api-quotation` (cotización ligada).

## Cotización

Feature Map: `advisor-quotation`. Playwright: nueva cotización, cotizador, filtros, add-ons, detalle, Nomad (BR), calculadora (BR).

- Cotización guardada por mercado, con número de 11 caracteres: `SEEDMX00001`, `SEEDBR00001`, `SEEDINT0001`.
- MX: frecuencia, término, riders (`adb`, cáncer, críticas).
- BR: protección a 5 años, riders de accidente (`ad`, `tpd`), tope de cobertura. Nomad es un origen BR.
- INT: términos 10/15/20/30, sin selector de frecuencia. `country_origin` = `US`.
- INT calculadora: release vigente e historial en `quotation.calculator_release`. El seed no crea un draft. Un admin o revenue clona una versión, la guarda en draft y la publica. Publicar aplica solo a cotizaciones nuevas. `SEED-INT-QUOTE` queda abierta y conserva la versión con la que se creó. `SEED-INT-ACTIVE` queda convertida y conserva la versión y la prima con las que se emitió. Usuarios: `demo.admin` y `demo.revenue` pueden ver, crear draft y publicar; `demo.ops` no.
- Cotización de prueba versus cotización compartible. El link del cliente usa el token, no el número.

Dueño: `ole-api-quotation`. El prospecto asociado vive en advisorportal.

## Solicitud del cliente

Feature Map: `client-application`. Playwright: aplicación cliente, resumen, documentos, firma, e2e de venta.

Etapas que los seeders de Playwright distinguen, y que el seed de Goose tiene que poder dejar listas:

| Mercado | Etapas |
| --- | --- |
| MX | prospecto, cotización, resumen/`attachment`, firmada / en evaluación, aprobada |
| BR | prospecto, cotización, enviada, paga / em avaliação, apólice ativa |
| INT | prospecto, cotización, solicitud intake, póliza |

- MX: adjuntos (`INE` o pasaporte) y firma Logalty. El estado `signed` es la prueba, no el cierre de la ventana.
- BR: firma en `/signature`. "Em avaliação" llega después de firma y pago. El seeder por API de Playwright se detiene en `enviada`.
- INT: el intake proyecta la cotización. Sin esa proyección la cotización puede quedar `registered`.

Dueño: `ole-api-client`. La cotización previa vive en quotation. El runner de client también deja en S3Mock el PDF de requisitos de underwriting y el PNG de identidad, sintéticos y sin PII ni datos de salud.

## Underwriting

Feature Map: `underwriting`. Playwright: aprobación y evaluación en portal interno MX y BR; notas de póliza BR.

- Solicitud sintética en `in_evaluation` o `pending_requirement`.
- MX y BR: resumen firmado descargable y acciones de aprobar, rechazar y nota.
- BR: screening disparado una vez al salir de `signed`.
- INT: el detalle interno no ofrece las acciones de resumen firmado de MX/BR.
- Hace falta una solicitud descartable para aprobar y otra para rechazar.

Dueños: `ole-api-client` (solicitud) y `ole-api-auth-server` (grant de staff).

## Póliza y cartera

Feature Map: `advisor-portfolio`. Playwright: cartera, período de gracia, notas, cambios de contacto, beneficiarios, término, cobertura, cancelación y endoso.

- Póliza sintética visible en el portfolio del asesor y en el interno.
- `pending payment` antes del primer pago. En INT el chip es inactivo; en MX y BR el chip puede verse activo.
- Historial con cuotas pagadas y vencidas. Link de pago solo en `active`, `grace period` y `pending payment`.
- INT: cambios de contacto, beneficiarios, término, cobertura, cancelación y endoso. Una póliza a mitad de año, en gracia o en mora, es un estado distinto de una póliza que arranca hoy.
- BR: período de gracia y notas de underwriting en la apólice.
- MX: pago de pólizas en portal interno.
- La póliza INT listada necesita `approved` y el join con la cotización.

Dueño: `ole-api-policy`. Cotización y solicitud previas en quotation y client. El runner de policy también deja en S3Mock el PDF de certificado de póliza, sintético y sin PII.

## Mi cartera

Feature Map: `advisor-portfolio`. GROWTH-253. `GET /api-advisor-portal/v1/portfolio` en `ole-api-advisorportal`.

- Solo INT. 404 si el país no es INT o si `/growth/<env>/int/portfolio` no es `true`. Fuera de prod, `GROWTH_INT_PORTFOLIO_ENABLED=true` prende esa flag sin SSM.
- Seed: `db/goose-seed/20261229130000_portfolio_casuisticas.sql`. Leads, solicitudes y pólizas sintéticas de `seed.int.agent`, con emails `@example.test`.
- `required_action`: `contact`, `continue_quote`, `complete_application`, `sign_application`, `respond_requirement`, `collect_payment`. El query `required_action` filtra en el servidor.

Dueño: `ole-api-advisorportal`. La póliza listada sigue necesitando el seed de policy cuando el journey lee `ole-api-policy`.

## Pagos y checkout

Feature Map: `payments-checkout`. Playwright: pagos BR, primer pago INT, e2e Nomad + pago.

- Solicitud firmada lista para el primer pago.
- Póliza con cuota cobrable y link vigente.
- Link vencido, y póliza `not payment received` sin link.
- La pantalla de checkout no prueba el cobro. El seed deja el estado; la prueba es la relectura de la cuota o de la póliza.

Dueños: `ole-api-policy` y `ole-api-client`. El checkout (`ole-web-payment`) no tiene seed Goose en este catálogo.

## Cobranzas

Feature Map: `collections`. Playwright: bandejas, gestión y seguimiento INT; pago de pólizas MX; gracia BR.

- Staff con grant de cobranzas. Sin grant el módulo no aparece.
- Póliza sintética con cuota cobrable en una bandeja del mercado.
- BR no tiene bandeja "Por reinstalar".
- El cobro masivo está oculto en la UI. El seed no necesita un caso de cobro masivo.

Dueños: `ole-api-auth-server` (grant), `ole-api-policy` (cuota) y, si el journey es de portal, `ole-web-internalportal` (`seed:grants`).

## Incentivos y comisiones

Feature Map: `incentives`. Playwright: incentivos INT (API y UI), campañas, comisiones INT, facturación MX.

- INT: asesor vendedor real en el servicio de incentivos (un seller id 0 responde 403), campaña sintética, back office.
- MX y BR: campañas de bonus. El módulo Petra de incentivos es solo INT.
- Comisiones: corte, aprobación, liquidación, recupero y facturación, con póliza y asesor sintéticos.

Dueños: auth (usuario y grant), advisorportal (asesor) y policy (póliza que alimenta comisión o incentivo).

## Onboarding de asesor

Playwright INT: invitación, solicitud de contrato de asesor o agencia, gestión (aprobar, rechazar, requiere corrección), mi agencia, migrar contrato. MX: alta de agente y de agencia CNSF. BR: cadastros en revisión y jerarquía.

- Invitación sintética y solicitud en cada estado de gestión.
- Agencia y asesor potencial, con jerarquía cuando el journey la pide.
- MX: agente y agencia CNSF.

Dueños: `ole-api-auth-server` y `ole-api-advisorportal`.

## Qué no cubre este seed

- Checkout, alta de asesor en `ole-web-advisor-application` y landing Nomad se recorren; no tienen skill Goose en los cinco backends.
- Los scripts `npm run seed:*` de Playwright crean datos por API o UI en dev o staging. No sustituyen `OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh`.
- `ole-qa-stack` queda fuera.
