# MotoMoto local

Aplicación web local para administrar restaurantes, pedidos, favoritos y perfiles con archivos JSON. No usa Neon, credenciales de base de datos ni servicios de alojamiento.

## Iniciar

1. Instala [Node.js 20 o superior](https://nodejs.org/).
2. En esta carpeta ejecuta `npm start`.
3. Abre `http://localhost:3000` y el panel en `http://localhost:3000/admin.html`.

La primera ejecución crea `data/restaurantes.json` desde el menú inicial y `data/datos.json` vacío. Los cambios se guardan ahí. Conserva la carpeta `data` para mantener la información y haz copias de esos JSON para respaldarla.

La distancia entre ubicaciones se calcula localmente en línea recta. Las imágenes de muestra y la búsqueda de direcciones del mapa aún usan recursos externos configurados en la interfaz.
