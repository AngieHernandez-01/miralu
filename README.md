# Miralú

**Biblioteca infantil curada por padres y rincón de aprendizaje Montessori (0–6 años) — sin anuncios, sin algoritmos, sin sobreestimulación.**

Miralú es una aplicación web (PWA) en español pensada para que madres y padres decidan con calma exactamente qué videos y actividades ven sus hijos. Combina curaduría familiar por perfil, cuentos originales narrados de baja estimulación, 16 actividades Montessori interactivas, taller de juegos hechos en casa y rutinas visuales de transición hacia el mundo físico.

> **Estado actual:** Frontend React 19 + TypeScript + Vite completamente funcional en modo local (`localStorage`) + migraciones SQL `B1`–`B4` verificadas en PostgreSQL 18. La integración en la nube (**Supabase Auth con Google/correo**, sincronización multi-dispositivo, Storage privado con URLs firmadas y despliegue en `miralu.angiehernandez.dev`) es el siguiente hito planificado.

---

## Qué incluye hoy

### Espacio adulto (panel familiar)
- **Inicio y Diario tranquilo:** resumen por perfil infantil de los últimos videos vistos y actividades jugadas (sin puntajes ni rachas adictivas) + preguntas sugeridas para conversar en familia.
- **Catálogo familiar:** curaduría por perfil, buscador rápido (solo en espacio adulto), vista previa con guía para acompañar, aprobación de **series completas en 1 clic**, y gestión de **categorías personalizadas** (crear, renombrar, eliminar).
- **Agregar y editar videos propios:** soporta enlaces de YouTube y videos directos (`.mp4` / `.webm`), detección automática de título, canal y duración, 12 portadas Montessori neutras y edición/eliminación segura con confirmación.
- **Juegos y Taller familiar:** activa o pausa cualquiera de las **16 actividades Montessori** por perfil, pruébalas antes y crea tus propios juegos de **preguntas**, **unir parejas** o **clasificar en 2 canastas** vinculados a tus videos.
- **Perfiles y Rutinas de calma:** perfiles personalizables (nombre, color, tema claro/oscuro independiente para adulto y niño), límite de sesión por videos o reloj (`h / min`) y **Tablero Visual de Transición** (*Tarde de juego*, *Antes de dormir*, *Hora de comer*, *Salir a explorar*).
- **Equipos (espejo local `B4`):** generación, canje y revocación unidireccional de códigos de vinculación de un solo uso con hash SHA-256.

### Modo niño (superficie separada tipo libro ilustrado)
- **Cero ruido y cero escapes:** sin barra de navegación adulta, sin buscador, sin recomendaciones automáticas, sin reproducción automática ni publicidad.
- **Videos aprobados + puente al mundo real:** un solo reproductor a la vez; al terminar cada video muestra su actividad sin pantalla y, si existe un juego familiar vinculado y aprobado, ofrece abrirlo en un toque.
- **6 videos originales narrados en español:** incluye el cuento ilustrado animado *Lulo, el caracol que escuchó la lluvia* (`2:45`) y 5 cápsulas Montessori de `1:00` en HD (`src/assets/*.mp4`, pipelines reproducibles en `video-studio/`).
- **16 actividades Montessori sin gamificación adictiva:** *Tarjetas en 3 pasos (Lección en Tres Tiempos)*, *Libro de colorear*, *Ciclos de la naturaleza*, *Degradado de tonos*, *Campanas Montessori*, *Respira con la nube*, *La Torre Rosa*, *Letras y números de lija*, *¿Dónde va cada cosa?*, *Contar con semillas*, *Vocales y letras*, *Secuencias y patrones*, *Memorama de naturaleza*, *Rompecabezas de madera*, *Encaje de formas* y *Clasificar colores*.
- **Puerta matemática parental:** requerida para salir del modo niño o abrir enlaces externos hacia YouTube.

---

## Stack y calidad de ingeniería

- **Frontend:** React 19, TypeScript 5.9 (`strict`), Vite 8 (con *code-splitting* y `React.lazy`; bundle inicial `~40 kB` gzip), fuentes auto-hospedadas (`@fontsource/nunito`) e íconos locales (`@phosphor-icons/react`). **Cero CDNs externos ni rastreo.**
- **Pruebas:** Vitest (`21` archivos, `97` pruebas), incluyendo **tests guardia** ([src/architecture-guards.test.ts](src/architecture-guards.test.ts)) que verifican ausencia de secretos/`service_role`, CDNs externos, `console.log`, íconos AI sparkle, aislamiento de repositorios puros y seguridad de `ChildLibrary`.
- **Git hooks versionados (`.githooks/`):** bloqueo de commits en `main`, bloqueo de archivos `.env`/claves privadas, Conventional Commits y verificación `typecheck` + `test` antes de `push`.
- **CI ligero (`.github/workflows/ci.yml`):** `typecheck`, `test` y `build` en Pull Requests hacia `main`.
- **Base de datos (`supabase/migrations/`):** migraciones `B1`–`B4` con RLS y pruebas de autorización SQL en PostgreSQL 18 (`./scripts/test-db.sh`).

---

## Cómo ejecutarlo localmente

Requisitos: **Node.js 20+** y `npm`.

```bash
# 1. Instalar dependencias
npm ci

# 2. Activar los Git hooks versionados del proyecto (una vez por clon)
npm run setup:hooks

# 3. Levantar el servidor de desarrollo
npm run dev
```

### Comandos principales

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia Vite en `http://localhost:5173` |
| `npm test` | Ejecuta la suite completa de Vitest (`21` archivos / `97` pruebas) |
| `npm run typecheck` | Verificación estricta de tipos con `tsc --noEmit` |
| `npm run build` | Genera el build optimizado de producción en `dist/` |
| `npm run setup:hooks` | Activa `.githooks/` (`pre-commit`, `commit-msg`, `pre-push`) |
| `./scripts/test-db.sh` | Ejecuta migraciones `B1`–`B4` y pruebas SQL RLS en contenedor `postgres:18` |

---

## Documentación del proyecto

| Tema | Documento |
|---|---|
| Especificación de producto y criterios de aceptación | [docs/spec.md](docs/spec.md) |
| Arquitectura y límites de confianza | [docs/architecture.md](docs/architecture.md) |
| Pedagogía Montessori y baja estimulación | [docs/montessori-pedagogy.md](docs/montessori-pedagogy.md) |
| Base de datos y migraciones `B1`–`B4` | [docs/database.md](docs/database.md) |
| Guía de desarrollo, privacidad y verificación | [docs/development.md](docs/development.md) |
| Catálogo de medios y revisión de licencias | [docs/media-catalog.md](docs/media-catalog.md) |
| Estado actual y próximos pasos | [STATUS.md](STATUS.md) |
| Hoja de ruta por iteraciones | [docs/iterations.md](docs/iterations.md) |
| Guía para contribuidores y agentes | [AGENTS.md](AGENTS.md) |

---

## Límites conocidos y transparencia

- La garantía de modo niño aplica a la interfaz y reproductor de **Miralú**, no al control total del sistema operativo del dispositivo.
- Las reglas *cross-origin* de los navegadores impiden interceptar clics internos dentro de un `<iframe>` de YouTube; solo los videos servidos desde almacenamiento privado garantizan cero enlaces o sugerencias de terceros.
- Actualmente el estado se guarda en `localStorage` del navegador; la autorización real en servidor llegará al conectar Supabase y aplicar las migraciones `B1`–`B4`.

---

## Licencia

**Todos los derechos reservados © 2026 Angie Hernández.**

Este repositorio es público con fines de **portafolio, revisión técnica y referencia educativa**. No se autoriza la copia, redistribución ni uso comercial del código fuente, la marca **Miralú** ni los videos/cuentos originales sin autorización previa por escrito. Consulta [LICENSE](LICENSE) para más detalles. Las librerías de terceros conservan sus propias licencias open-source.
