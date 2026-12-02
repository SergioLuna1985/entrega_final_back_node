# API de productos y usuarios para el curso de backend 

API REST creada con Node.js y Express para gestionar productos y usuarios. Los datos se almacenan en **Cloud Firestore** y las rutas de productos y usuarios requieren un token JWT.

## Requisitos

- [Node.js 24](https://nodejs.org/) y npm.
- Una cuenta de [Firebase](https://firebase.google.com/) y un proyecto con Cloud Firestore habilitado.
- Git, para clonar el repositorio.
- Una herramienta para enviar solicitudes HTTP, como Postman, Insomnia o curl.

## Instalación

```bash
git clone https://github.com/SergioLuna1985/entrega_final_back_node.git
cd entrega_final_back_node
npm install
```

## Configuración de Firebase

1. Creá un proyecto en la [consola de Firebase](https://console.firebase.google.com/) y habilitá Cloud Firestore.
2. Registrá una aplicación web en el proyecto y copiá los valores de su configuración (`firebaseConfig`).
3. Creá un archivo `.env` en la raíz del repositorio con estos datos:

```env
PORT=el_puerto_a_utilizar
JWT_SECRET=una_clave_larga_aleatoria_y_privada
FIRE_BASE_API_KEY=tu_api_key
FIRE_BASE_AUTH_DOMAIN=tu_auth_domain
FIRE_BASE_PROJECT_ID=tu_project_id
FIRE_BASE_STORAGE_BUCKET=tu_storage_bucket
FIRE_BASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
FIRE_BASE_APP_ID=tu_app_id
```

Los nombres de las variables deben respetarse exactamente. El puerto predeterminado es `3000`. Las colecciones utilizadas son `users` y `products`; Firestore las crea al guardar el primer documento.

La aplicación usa el SDK web de Firebase y no inicia sesión en Firebase Authentication: las reglas de Firestore deben permitir las lecturas y escrituras que realiza este cliente sin autenticar. Esto **no es seguro para producción**. Para probar, usá un proyecto aislado y reglas temporales; no dejes la base abierta ni la uses con datos reales. El JWT de la API no autentica las solicitudes ante Firestore.

No publiques el archivo `.env` ni compartas `JWT_SECRET`. Configurá una clave larga y aleatoria; el valor predeterminado del código no es seguro.

## Iniciar el servidor

```bash
npm run start
```

La API estará disponible en `http://localhost:3000`, salvo que cambies `PORT`.

## Cómo probar la API

Las rutas `/auth/register` y `/auth/login` son públicas. El resto requiere enviar el token obtenido al iniciar sesión en el encabezado:

```http
Authorization: Bearer TU_TOKEN
```

### 1. Registrar un usuario

Enviá una solicitud `POST` a `http://localhost:3000/auth/register` con `Content-Type: application/json`:

```json
{
  "name": "Nombre ejemplo",
  "user": "usuario ejemplo",
  "email": "usuario@example.com",
  "password": "una-contrasena"
}
```

### 2. Iniciar sesión

Enviá una solicitud `POST` a `http://localhost:3000/auth/login`:

```json
{
  "user": "usuarioejemplo",
  "password": "una-contrasena"
}
```

Si el usuario existe y las credenciales son correctas, la respuesta incluye un `token` válido durante una hora. 

### 3. Consultar o agregar productos

Con el token, enviá `GET http://localhost:3000/api/products` para consultar los productos. Para agregar uno, enviá `POST` a la misma dirección con el encabezado de autorización y este cuerpo JSON:

```json
{
  "name": "Teclado mecánico",
  "price": 45000,
  "category": "Accesorios",
  "description": "Teclado mecánico para computadora",
  "stock": 10,
  "has_discount": false,
  "discount": 0
}
```

`name`, `price`, `category`, `description` y `stock` son obligatorios. `has_discount` y `discount` son opcionales. Usá números para precio, stock y descuento; el descuento se expresa como porcentaje.

## Rutas disponibles

### Autenticación

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/auth/register` | Registrar un usuario. |
| POST | `/auth/login` | Iniciar sesión y obtener un JWT. |

### Productos

Todas requieren JWT. `:id` es el identificador del documento en Firestore.

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/products` | Listar productos. |
| GET | `/api/products/:id` | Consultar un producto. |
| GET | `/api/products/category/:categoryId` | Filtrar por el valor de la categoría. |
| GET | `/api/products/price/greater/:price` | Filtrar por precio mayor al indicado. |
| GET | `/api/products/price/less/:price` | Filtrar por precio menor al indicado. |
| POST | `/api/products` | Crear un producto. |
| PUT | `/api/products/:id` | Actualizar un producto (ver limitaciones). |
| DELETE | `/api/products/:id` | Eliminar un producto. |

### Usuarios

Todas requieren JWT; `:id` corresponde al documento en Firestore.

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/user` | Listar usuarios. |
| GET | `/user/:id` | Consultar un usuario. |
| POST | `/user` | Crear un usuario. |
| PUT | `/user/:id` | Actualizar un usuario. |
| DELETE | `/user/:id` | Eliminar un usuario. |

