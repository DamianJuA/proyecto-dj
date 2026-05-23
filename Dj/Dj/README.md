# GDL – DJ & Producción Musical CDMX

Sitio web profesional para servicios de DJ y producción musical.  
HTML + CSS + JavaScript puro. Sin frameworks. Sin instalación.

---

## ▶️ Cómo abrir el proyecto

Solo abre `index.html` en tu navegador. No necesita servidor ni instalación.

---

## 📁 Estructura de carpetas

```
gdl-dj/
│
├── index.html              ← Página principal (toda la estructura HTML)
│
├── css/
│   ├── variables.css       ← Colores, fuentes y estilos base globales
│   ├── nav-hero-stats.css  ← Navbar, sección hero y estadísticas
│   ├── servicios-precios-form.css  ← Servicios, precios, tabla y formulario
│   └── componentes.css     ← Cabinas, cobertura, reseñas, FAQ, blog, footer
│
├── js/
│   ├── ui.js               ← FAQ accordion + efecto scroll del navbar
│   └── formulario.js       ← Calculadora de precio + envío del formulario
│
└── assets/                 ← (carpeta vacía lista para imágenes y fotos)
```

---

## 🎨 ¿Cómo modificar cada parte?

| Quiero cambiar...        | Archivo a editar                      |
|--------------------------|---------------------------------------|
| Colores / fuentes        | `css/variables.css`                   |
| El navbar o hero         | `css/nav-hero-stats.css`              |
| Tarjetas de servicios    | `css/servicios-precios-form.css`      |
| El formulario de cotizar | `css/servicios-precios-form.css`      |
| Cabinas / footer / FAQ   | `css/componentes.css`                 |
| Textos y contenido       | `index.html`                          |
| Lógica del formulario    | `js/formulario.js`                    |
| FAQ o scroll del nav     | `js/ui.js`                            |

---

## 🔌 Para el backend (Express / Flask)

En `js/formulario.js`, dentro del evento `submit`, hay un comentario marcado con `TODO`:

```js
// TODO: aquí el backend enviará los datos al servidor
// Ejemplo: fetch('/api/cotizacion', { method: 'POST', body: JSON.stringify({...}) })
```

Ahí es donde se conecta el backend. Los campos del formulario son:
- `nombre`, `telefono`, `email`, `fecha`
- `tipo`, `espacio`, `horas`, `personas`, `paquete`, `direccion`

---

## 🗃️ Agregar imágenes

Guarda tus fotos en la carpeta `assets/` y reemplaza los emojis del HTML por etiquetas `<img>`.  
Ejemplo:
```html
<!-- Antes -->
<div class="catalog-img">🎚️</div>

<!-- Después -->
<div class="catalog-img">
  <img src="assets/cabina-x1.jpg" alt="Pro Series X1" />
</div>
```
