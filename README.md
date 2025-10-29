# Dulce Tentación - Sitio Web de Panadería y Dulcería

¡Bienvenido al sitio web de Dulce Tentación! Esta es una aplicación web interactiva para mostrar y vender productos de panadería y dulcería, con un diseño atractivo en colores pasteles y funcionalidades completas de administración de productos y carrito de compras.

## Características Principales

- **Catálogo de Productos**: Muestra todos los productos organizados por categorías.
- **Panel de Administración**: Permite agregar, editar y eliminar productos fácilmente.
- **Carrito de Compras**: Funcionalidad completa de carrito para realizar pedidos.
- **Diseño Responsive**: Se adapta a diferentes tamaños de pantalla.
- **Tema de Colores Pasteles**: Diseño atractivo y moderno.
- **Almacenamiento Local**: Los productos y el carrito se guardan en el navegador.

## Estructura del Proyecto

```
HC PagWeb/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS
├── js/
│   └── app.js         # Lógica de la aplicación
└── images/             # Carpeta para imágenes (si se usan locales)
```

## Cómo Usar

1. **Agregar un Nuevo Producto**:
   - Desplázate hasta la sección "Panel de Administración".
   - Completa el formulario con los detalles del producto.
   - Sube una imagen (opcional).
   - Haz clic en "Guardar Producto".

2. **Editar un Producto Existente**:
   - Haz clic en el botón "Editar" en la tarjeta del producto.
   - Realiza los cambios necesarios en el formulario.
   - Haz clic en "Guardar Producto".

3. **Eliminar un Producto**:
   - Haz clic en el botón "Eliminar" en la tarjeta del producto.
   - Confirma la eliminación en el cuadro de diálogo.

4. **Usar el Carrito de Compras**:
   - Haz clic en el ícono del carrito en la esquina superior derecha.
   - Para agregar productos, haz clic en "Añadir al carrito".
   - Para eliminar un producto del carrito, haz clic en la "X" junto al producto.
   - Para vaciar el carrito, haz clic en "Vaciar Carrito".
   - Para proceder al pago, haz clic en "Pagar".

## Personalización

### Cambiar los Colores
Puedes personalizar los colores editando las variables CSS en el archivo `css/styles.css`:

```css
:root {
    --primary: #FFD1DC;    /* Color primario (Rosa pastel) */
    --secondary: #B5EAD7;  /* Color secundario (Verde menta) */
    --accent: #C7CEEA;    /* Color de acento (Azul lila) */
    --light: #FFF9E6;     /* Fondo claro */
    --dark: #6B4E4E;      /* Color de texto oscuro */
    --text: #5A4A42;      /* Color de texto principal */
    --danger: #FF9AA2;    /* Color para acciones peligrosas */
}
```

### Agregar Más Categorías
Para agregar más categorías de productos:

1. Agrega un nuevo botón de filtro en `index.html`:
   ```html
   <button class="filter-btn" data-category="nueva-categoria">Nueva Categoría</button>
   ```

2. Agrega la opción en el formulario de administración:
   ```html
   <option value="nueva-categoria">Nueva Categoría</option>
   ```

3. Agrega el nombre legible en la función `getCategoryName` en `app.js`:
   ```javascript
   const categories = {
       'panaderia': 'Panadería',
       'dulceria': 'Dulcería',
       'pasteleria': 'Pastelería',
       'nueva-categoria': 'Nueva Categoría'  // Agregar esta línea
   };
   ```

## Cómo Desplegar el Sitio Web

1. **Localmente**:
   - Simplemente abre el archivo `index.html` en tu navegador web.

2. **En un Servidor Web**:
   - Sube todos los archivos a tu servidor web usando FTP o el panel de control de tu proveedor de alojamiento.
   - Asegúrate de que la estructura de carpetas se mantenga igual.

## Compatibilidad

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Diseño responsive para móviles y tablets
- Requiere JavaScript habilitado

## Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usarlo y modificarlo según tus necesidades.

---

¡Disfruta de tu nueva tienda en línea de panadería y dulcería! Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarme.
