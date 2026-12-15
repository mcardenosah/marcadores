---
tipo: herramienta
titulo: "Mis marcadores (versión GitHub)"
tags:
  - herramienta
  - marcadores
---

# Mis marcadores · versión GitHub

App web para guardar enlaces con etiquetas y notas. Sustituye a wallabag. Funciona en iPad, Android y ordenador, y no depende de Claude:

- **La app** vive en un repositorio público con GitHub Pages: `https://mcardenosah.github.io/marcadores/`
- **Tus datos** viven en un repositorio privado (`marcadores-datos`), en un único archivo `marcadores.json`. Cada cambio es un commit, así que tienes historial completo.
- **El token** de GitHub se guarda solo en cada dispositivo, nunca en los repositorios.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa |
| `manifest.webmanifest` | Permite instalarla y que aparezca en «Compartir» de Android |
| `sw.js` | Permite abrir la app sin conexión (los datos siempre van a GitHub) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Iconos |
| `LEEME.md` | Esta guía |

## Puesta en marcha (unos 10 minutos, una sola vez)

### 1. Crear los dos repositorios

1. En GitHub, **New repository** → nombre `marcadores` → **Public** → crear.
2. Sube a ese repositorio todos los archivos de esta carpeta.
3. En `marcadores` → **Settings → Pages** → *Source*: «Deploy from a branch», rama `main`, carpeta `/ (root)` → **Save**. A los 1-2 minutos la app está en `https://mcardenosah.github.io/marcadores/`.
4. **New repository** → nombre `marcadores-datos` → **Private** → crear. Puede quedarse vacío: la app crea el archivo al guardar el primer enlace.

### 2. Crear el token

1. GitHub → foto de perfil → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. *Token name*: `Mis marcadores`. *Expiration*: la que prefieras (por ejemplo, 1 año; apúntate cuándo renovarlo).
3. *Repository access*: **Only select repositories** → marca `marcadores-datos` y, si quieres la página pública, también `marcadores`.
4. *Permissions → Repository permissions → Contents*: **Read and write**. Nada más.
5. **Generate token** y copia el texto `github_pat_…` (solo se muestra una vez).

### 3. Conectar cada dispositivo

1. Abre `https://mcardenosah.github.io/marcadores/`.
2. Despliega **Conexión con GitHub y ajustes**, pega el token y pulsa **Guardar y conectar**.
3. Repite en cada dispositivo.

> **iPad:** si añades la app a la pantalla de inicio (Safari → Compartir → «Añadir a pantalla de inicio»), iOS la trata como un espacio aparte de Safari: pega el token también dentro de la app de la pantalla de inicio.

### 4. Traer tus datos

En **Importar y exportar** → *Importar JSON*: sirve tanto el JSON de wallabag como la «Copia de seguridad (.json)» de la versión de Claude.

## Guardar un enlace con un toque

### Android (Chrome)

1. Abre la app en Chrome → menú ⋮ → **Instalar aplicación** (o «Añadir a pantalla de inicio»).
2. A partir de ahí, en cualquier web: **Compartir → Marcadores**. Se abre la app y guarda el enlace con su título.

### iPad (Atajo de Safari)

Crea el atajo una vez en la app **Atajos**:

1. **+** → nombre: *Guardar en marcadores*.
2. Icono ⓘ → activa **Mostrar en la hoja de compartir**; tipos: *URL* y *Páginas web de Safari*.
3. Acción **Codificar URL** (entrada: *Entrada del atajo*).
4. Acción **Texto**: `https://mcardenosah.github.io/marcadores/?url=` seguido de la variable *URL codificada*.
5. Acción **Abrir URLs** (entrada: *Texto*).

Uso: en Safari, **Compartir → Guardar en marcadores**. Se abre la app y guarda el enlace.

### Ordenador

En la app, dentro de **Conexión con GitHub y ajustes**, arrastra el botón **+ Marcadores** a la barra de marcadores del navegador. En cualquier web, púlsalo y se guarda.

## Página pública por etiquetas

1. Pestaña **Por etiquetas** → *Página para compartir*: elige título y etiquetas (sin marcar ninguna salen todas). Las notas solo salen si marcas «Incluir mis notas».
2. En **Conexión con GitHub y ajustes** → activa **Actualizar automáticamente** (el token debe tener permiso sobre `marcadores`).
3. La página queda en `https://mcardenosah.github.io/marcadores/publico/` y se regenera sola cada vez que cambian esos enlaces.

## Envío a Obsidian (opcional)

En **Importar y exportar** → **Activar envío a Obsidian**. Cada marcador puede enviarse con «Mandar a Obsidian» (abre Obsidian con la nota creada), descargarse como `.md`, o enviarse en bloque en un `.zip` con propiedades YAML. Nunca se modifican notas existentes.

## Copias y seguridad

- **Historial**: cada guardado es un commit en `marcadores-datos`; puedes recuperar cualquier versión desde GitHub.
- **Copia local**: clona `marcadores-datos` en tu PC, o usa «Copia de seguridad (.json)».
- **Sin conexión**: los cambios se guardan en el dispositivo y se suben solos al recuperar la red.
- **Token**: solo da acceso a los repositorios elegidos. Si pierdes un dispositivo, revoca el token en GitHub y crea otro. Las demás apps de `mcardenosah.github.io` comparten origen web con esta; son tuyas, pero no publiques ahí código de terceros.
