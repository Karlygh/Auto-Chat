# Despliegue de Auto-Chat · Estado y plan para retomar

> Documento de handoff (2026-12-20). Objetivo: `https://automatizaciones-chat.com` y
> `https://automatizaciones-chat.com/condiciones` funcionando con candado HTTPS.
> Al retomar, decir al asistente: **"seguimos con el despliegue"** o **"comprueba el DNS"**.

## 1. Datos fijos

| Cosa | Valor |
|---|---|
| Dominio | `automatizaciones-chat.com` (+ alias `www`) |
| Registrador | Arsys (solo registrador, SIN hosting contratado; ignorar aviso naranja "A tu dominio le falta algo") |
| Hosting | Netlify, equipo `carlosgrandio6`, sitio `cool-sunburst-f52ba3` |
| URL provisional Netlify | `https://cool-sunburst-f52ba3.netlify.app` |
| Carpeta que se sube a Netlify | `dist\auto-chat\browser` (entera, arrastrar en Netlify Drop / Deploys) |
| IP del balanceador de Netlify (registro A) | `75.2.60.5` |
| Nameservers originales de Arsys | `dns97.servidoresdns.net`, `dns98.servidoresdns.net` |
| Nameservers de Netlify (NO usar, ver diagnóstico) | `dns1.p01.nsone.net` … `dns4.p01.nsone.net` |
| Panel Arsys | secure.arsys.es → producto dominio → **PANEL DE CONTROL → ACCEDER** |
| Rutas del panel Arsys | Menú izq.: Dominio → **Servidores DNS** (delegación en el registro) y **Registros DNS** (zona A/AAAA/CNAME…) |
| Netlify dominio | Sitio → menú izq. **Domain management** (NO Project configuration, NO ajustes de equipo) |
| Soporte Arsys | Burbuja azul de chat abajo a la derecha del panel, o tel. 941 620 100 |

## 2. Lo que YA está hecho y verificado

- [x] Código: página `/condiciones` (feature `terms` con .ts/.html/.scss), router con lazy loading,
      enlace "Condiciones de uso" en el footer (`final-cta`). Tests Jest 24/24 y `npm run build` OK.
- [x] `public/.htaccess` (rewrite Apache) y `public/_redirects` (`/* /index.html 200`, Netlify)
      incluidos en el build → `/condiciones` funciona al recargar.
- [x] Build subido a Netlify arrastrando `dist\auto-chat\browser` (Netlify Drop). Publicado.
- [x] Dominio + www añadidos en Netlify → Domain management (quedan en "Pending DNS verification").
- [x] **Prueba de que la web está bien en Netlify**: petición HTTP a `http://75.2.60.5/` con cabecera
      `Host: automatizaciones-chat.com` → **200** y devuelve el index.html de Auto-Chat.
- [x] Nameservers de Arsys **restaurados** a `dns97/dns98.servidoresdns.net` (guardado en
      Servidores DNS → Modificar; el usuario confirmó "restablecí de fábrica dejando 2").

## 3. Diagnóstico exacto (qué pasó y por qué)

1. Se cambiaron los nameservers de Arsys a `dns1–4.p01.nsone.net` creyendo que Netlify usaría
   "Netlify DNS". **Error de planteamiento**: Netlify NO tiene zona DNS creada para este dominio
   en ningún pool (`dns1.p01…p05.nsone.net` responden todos **"Query refused"**).
2. Con la delegación .com apuntando a nsone (que no sirve la zona), el dominio dejó de resolver:
   `8.8.8.8`, `1.1.1.1` y `a.gtld-servers.net` → **SERVFAIL**. Netlify mostró el error rojo
   **"DNS verification failed / doesn't appear to be served by Netlify"** y no emitió certificado.
   El aviso de Chrome "Este sitio no admite una conexión segura" venía de la caché del ISP
   (página parking de Arsys por HTTP), no de la web real.
3. Conclusión: este dominio se conecta a Netlify por **DNS externo (registros A/CNAME en Arsys)**,
   no por nameservers de Netlify.
4. Tras restaurar dns97/98 en Arsys, el registro .com **seguía delegando a nsone** en la última
   comprobación (el empuje Arsys/Registro.com → registro va con retraso). Mientras la delegación
   no sea de Arsys, el panel de Arsys deja la zona **en solo lectura**: casillas deshabilitadas,
   panel lateral solo "Copiar", y «Ver detalles» no abre nada. **No es un fallo de clics.**

## 4. Estado de la zona DNS de Arsys (captura 17, antes de editar)

| Tipo | Nombre | Valor | TTL | Acción pendiente |
|---|---|---|---|---|
| A | www | 217.160.0.184 | 3600 | cambiar Valor a `75.2.60.5` |
| A | @ | 217.160.0.184 | 3600 | cambiar Valor a `75.2.60.5` |
| AAAA | @ | 2001:8d8:100f:f000::200 | 3600 | **borrar** |
| AAAA | www | 2001:8d8:100f:f000::200 | 3600 | **borrar** |
| NS | @ | dns98.servidoresdns.net | 86400 | NO tocar |
| NS | @ | dns97.servidoresdns.net | 86400 | NO tocar |
| SOA | @ | dns97… hostmaster… | 86400 | NO tocar |
| TXT | _dep_ws_mutex.www / _dep_ws_mutex | "…" | 3600 | NO tocar |

Interfaz de edición observada: clic en la fila → se selecciona (azul) + panel derecho de solo
lectura con enlace **«Ver detalles»** (con la zona bloqueada no hace nada). Cuando la zona se
desbloquee, probar: clic fila → Ver detalles → ficha con Modificar/Eliminar; o icono de hojita al
final de la fila seleccionada; o casilla + papelera superior; o borrar + «+ Nuevo registro DNS»
(Tipo A, Nombre `@` o `www`, Valor `75.2.60.5`, TTL 3600 o 300).

## 5. Plan pendiente (en orden, al retomar)

1. **Comprobar delegación del registro .com** (comando abajo). Debe salir `dns97/dns98.servidoresdns.net`.
   - Si sigue nsone/SERVFAIL: re-guardar Servidores DNS en Arsys (dispara el empuje) y/o pedir por
     chat/teléfono de Arsys que empujen el cambio al registro y desbloqueen la zona. Esperar.
2. **Cuando la zona de Arsys se pueda editar** (casillas activas / Ver detalles abre ficha):
   hacer los 4 cambios de la tabla del apartado 4. Guardar.
3. **Netlify** → Domain management → sección HTTPS → botón gris **«Retry DNS verification»**.
   ⚠️ NUNCA pulsar "Provide your own certificate".
4. Esperar minutos: dominios verificados + certificado Let's Encrypt emitido solo.
   El enlace del Project overview pasará de `http://` a `https://`.
5. **Prueba final en ventana de incógnito** (Ctrl+Shift+N, evita caché):
   `https://automatizaciones-chat.com` (landing con candado) y
   `https://automatizaciones-chat.com/condiciones` (página legal). El `www` redirige solo.
6. Plan B (solo si la zona de Arsys quedara bloqueada indefinidamente): en Netlify, el
   "DNS setup navigator" / panel de "Pending DNS verification" ofrece usar **Netlify DNS**:
   crea la zona y asigna un pool nsone concreto; solo entonces volver a poner esos nameservers
   en Arsys (los 4 exactos que indique Netlify, no suponer p01).

## 6. Comandos de comprobación (ejecutar desde la raíz del repo)

```cmd
:: Delegación real en el registro .com (esperado: dns97/dns98.servidoresdns.net)
powershell -NoProfile -Command "Resolve-DnsName -Name automatizaciones-chat.com -Type NS -Server a.gtld-servers.net -DnsOnly | Format-List Name, Type, NameHost"

:: Resolución pública (esperado tras los cambios: 75.2.60.5)
nslookup -type=A automatizaciones-chat.com 8.8.8.8

:: ¿Existe zona en Netlify DNS? (hoy: Query refused en todos los pools)
nslookup -type=A automatizaciones-chat.com dns1.p01.nsone.net

:: Prueba de que Netlify sirve la web (esperado: STATUS 200 + title Auto-Chat)
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://75.2.60.5/' -Headers @{Host='automatizaciones-chat.com'} -UseBasicParsing -TimeoutSec 20; Write-Output ('STATUS ' + $r.StatusCode) } catch { Write-Output ('ERROR: ' + $_.Exception.Message) }"
```

## 7. Redespliegue futuro (cada cambio de código)

1. `npm run build`
2. Arrastrar la carpeta `dist\auto-chat\browser` a Netlify (Drop o Deploys del sitio).
3. No hace falta tocar DNS ni certificados otra vez.
