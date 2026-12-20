# Auto-Chat

Landing page de **Auto-Chat**, un servicio de automatización de WhatsApp para negocios
locales: el asistente responde preguntas frecuentes, agenda citas con disponibilidad real
y las sincroniza en el Google Calendar del negocio, con intervención humana cuando hace falta.

La web es el escaparate comercial del servicio: demo interactiva, ejemplos simulados,
vídeos explicativos, planes de precios y contratación vía WhatsApp.

## Stack

- **Angular 20** (CLI 20.3.43), componentes standalone con `ChangeDetectionStrategy.OnPush`.
- **TypeScript ~5.9** y **SCSS** (un archivo de estilos por componente).
- **Jest 30** + `jest-preset-angular` (jsdom) para tests unitarios. No se usa Karma.
- Rutas con **lazy loading** y scroll a anclas gestionado por el router.
- Sin backend: todo el contenido vive en servicios del frontend; los CTA abren WhatsApp.

## Puesta en marcha

Requisitos: Node compatible con Angular 20 (^20.19, ^22.12 o ≥24) y npm.

```bash
npm install
npm start          # servidor de desarrollo en http://localhost:4200/
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo con recarga automática (`ng serve`). |
| `npm run build` | Build de producción en `dist/auto-chat/browser`. |
| `npm run watch` | Build en modo desarrollo continuo. |
| `npm test` | Tests unitarios con Jest (25 tests, 5 suites). |
| `npm run test:watch` | Jest en modo watch. |
| `npm run test:cov` | Jest con informe de cobertura. |

## Arquitectura

Estructura `core / shared / features`, con cada componente en sus tres archivos
(`.ts` + `.html` + `.scss`, nunca plantillas ni estilos inline). Alias de importación:
`@core`, `@shared`, `@features` (definidos en `tsconfig.json`).

```
src/
├── app/
│   ├── core/                  # lógica y datos, sin UI
│   │   ├── models/            # content.models.ts: tipos del copy, planes, flujos…
│   │   └── services/
│   │       ├── content.service.ts    # TODO el copy y los precios: fuente única editable
│   │       ├── assistant.service.ts  # simulación de la demo (mensajes + citas)
│   │       └── marketing.service.ts  # marca y enlaces wa.me de los CTA
│   ├── shared/
│   │   ├── assets/            # video1.mp4 y video2.mp4 (servidos en /assets)
│   │   └── ui/                # header, ui-card (tarjeta reutilizable), appReveal
│   ├── features/
│   │   ├── landing/           # página principal + sections/ (12 secciones)
│   │   └── terms/             # página /condiciones
│   ├── app.config.ts          # providers + router (scroll restoration y anchorScrolling)
│   ├── app.routes.ts          # rutas lazy: '' y 'condiciones'; '**' redirige a ''
│   └── app.ts                 # componente raíz
├── styles/                    # styles.scss (utilidades globales) + _tokens.scss (design tokens)
└── index.html
public/                        # favicon, _redirects (SPA en Netlify), .htaccess (SPA en Apache)
```

### Navegación

El navbar y los CTA internos usan `routerLink="/" fragment="<id>"`; el router tiene
`anchorScrolling: 'enabled'` y `scrollPositionRestoration: 'enabled'`, y las secciones
reservan `scroll-margin-top` para el header fijo. No uses anclas `href="#id"` sueltas:
con esta configuración del router no hacen scroll.

## Contenido de la landing

Orden narrativo actual (ids de ancla entre paréntesis):

1. Hero (`#inicio`) — promesa principal + mock de WhatsApp y Google Calendar.
2. Demo en vivo (`#demo`) — conversación simulada móvil ↔ portátil, reproducible.
3. Tiempo y dinero (`#tiempo-dinero`) — vídeo `video2.mp4`.
4. Ejemplos reales (`#ejemplo`) — dos flujos simulados y etiquetados como simulación.
5. La solución (`#solucion`) — bloque oscuro con los puntos clave.
6. Cómo funciona (`#como-funciona`) — vídeo `video1.mp4` + tres pilares.
7. Beneficios (`#beneficios`) — tarjetas desplegables con detalle.
8. Para tu negocio (`#sectores`) — sectores con iconos de negocio (emojis).
9. Planes (`#planes`) — ver precios abajo.
10. Confianza (`#confianza`) — métricas orientativas, testimonios de demo y garantías.
11. Preguntas frecuentes (`#faq`).
12. CTA final (`#demo-final`) — cierre + footer con enlace a `/condiciones`.

### Precios vigentes

- **Instalación: 139 €**, pago único (configuración, pruebas y puesta en marcha).
- **Plan Mensual: 69 €/mes**, sin permanencia.
- **Plan Anual: 60 €/mes** facturado anualmente (720 €/año), destacado como recomendado.
- Ambas cuotas incluyen las licencias de las herramientas (ManyChat + WhatsApp) y el
  mantenimiento. Los precios están en `content.service.ts` (`plans`) y replicados en la
  página `/condiciones`; si cambias uno, cambia el otro.

### Dónde editar qué

- Textos, precios, FAQs, testimonios, ejemplos: `core/services/content.service.ts`.
- Guion de la demo interactiva: `core/services/assistant.service.ts`.
- Número/mensaje de WhatsApp de los CTA: `core/services/marketing.service.ts`.
- Colores, radios, sombras y fuentes: `src/styles/_tokens.scss`.

## Assets y vídeos

`angular.json` copia `public/` a la raíz y `src/app/shared/assets/` a `/assets`.
Por eso las plantillas referencian `assets/video1.mp4` y `assets/video2.mp4`.
Si mueves los vídeos, mantén ese mapeo o actualiza las rutas en las plantillas.

## Diseño

Lenguaje visual corporativo azul (`#2563EB`, navy `#1E3A8A`) sobre fondos claros con
resplandores y degradados; tipografías Manrope (títulos) e Inter (cuerpo). El verde de
WhatsApp solo aparece dentro de las simulaciones de WhatsApp. Animaciones de entrada con
la directiva `appReveal` (como atributo). En móvil: `overflow-x: clip` y objetivos táctiles
≥48 px en los CTA.

## Tests

Jest con `jest-preset-angular` (config en `jest.config.js`, setup en `setup-jest.ts`).
Cubren servicios (`content`, `assistant`, `marketing`), la demo y la landing (orden de
secciones, navbar, planes, CTA de WhatsApp). Ejecuta `npm test` antes de dar un cambio
por terminado; el build de producción se valida con `npm run build`.

## Despliegue

- **Hosting: Netlify.** Se sube la carpeta `dist/auto-chat/browser` completa (Netlify Drop
  o Deploys). `public/_redirects` (`/* /index.html 200`) hace que `/condiciones` funcione
  al recargar; `public/.htaccess` cubre el mismo caso en Apache.
- **Dominio: `automatizaciones-chat.com`** (registrador Arsys, DNS externo con registro A
  hacia el balanceador de Netlify). El estado del DNS, el diagnóstico y los pasos
  pendientes están documentados en **[DESPLIEGUE.md](DESPLIEGUE.md)**: léelo antes de
  tocar nada del dominio.