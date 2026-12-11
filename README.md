# MERCADO VIVO 🌱

Prototipo web móvil interactivo (`390x844px`) desarrollado con **HTML5, CSS3 y JavaScript Vanilla** sin dependencias externas (solo Google Fonts: *Poppins*).

## 📁 Estructura de Archivos

```text
mercado-vivo/
├── index.html   # Estructura semántica, contenedor móvil, header, 5 vistas y navegación fija
├── styles.css   # Identidad visual, paleta verde bosque/menta/amarillo, animaciones y responsive
├── app.js       # Navegación SPA, buscador en tiempo real, carrito, favoritos y chat VIVO.IA
└── README.md    # Documentación y guía de despliegue en GitHub Pages
```

## ✨ Funcionalidades Incluidas

1. **Identidad Visual y Marco Smartphone (`390x844px`)**:
   - Header superior fijo con menú lateral desplegable, logo **MERCADO VIVO** (con detalle de hojas verdes sobre la letra **I**), carrito con contador dinámico y acceso a perfil.
   - Barra de navegación inferior fija de 5 botones (`INICIO`, `OFERTAS`, botón central circular `MERCADOS`, `IA`, `PERFIL`).
2. **Vista 1 — INICIO**:
   - Buscador superior `¿QUÉ NECESITAS?` con filtrado instantáneo de productos.
   - Tarjetas de acción rápida en 2 columnas (`¡OFERTAS DE HOY! -30%` y `BUSCA MERCADOS CERCANOS`).
   - Widget interactivo **VIVO.IA** que envía la consulta directamente al chat inteligente.
   - Carrusel horizontal desplazable `POPULARES HOY!` con favoritos y botón para agregar al carrito.
3. **Vista 2 — OFERTAS DE HOY**:
   - Filtros por categoría (`Todos`, `Frutas`, `Verduras`, `Panadería`) y tarjetas horizontales detalladas con precio anterior tachado, descuento y botón de compra.
4. **Vista 3 — VIVO.IA**:
   - Chat interactivo con respuestas inteligentes preprogramadas sobre precios de tomates, listas saludables, recetas rápidas y horarios.
   - Tarjeta inferior **GUÍA DE USO** con pasos numerados `1.` y `2.`.
5. **Vista 4 — MERCADOS CERCANOS y PERFIL**:
   - Mapa ilustrativo, listado de mercados locales con distancia y horarios, además de perfil de usuario con favoritos e historial de pedidos.

## 🚀 Cómo subirlo a GitHub y desplegarlo en GitHub Pages

1. **Crea un nuevo repositorio** en [GitHub](https://github.com/new) llamado `mercado-vivo`.
2. **Sube los 4 archivos** (`index.html`, `styles.css`, `app.js`, `README.md`) a la raíz del repositorio (puedes arrastrarlos desde **Add file → Upload files** o usar Git por consola):
   ```bash
   git init
   git add index.html styles.css app.js README.md
   git commit -m "feat: prototipo web móvil Mercado Vivo"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/mercado-vivo.git
   git push -u origin main
   ```
3. **Activa GitHub Pages**:
   - Entra a **Settings → Pages** dentro de tu repositorio.
   - En **Build and deployment → Source**, elige `Deploy from a branch`.
   - Selecciona la rama `main` y la carpeta `/ (root)`, luego presiona **Save**.
4. En menos de 1 minuto tendrás tu enlace público `https://TU-USUARIO.github.io/mercado-vivo/` listo para abrir desde computadora o celular.
