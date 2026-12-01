# PF — API REST de Productos (Node.js + Express + Firebase)

API REST desarrollada con **Node.js**, **Express 5** (ES Modules), **Firebase Firestore** y autenticación mediante **JSON Web Tokens (JWT)** para la gestión de un catálogo de productos.

---

## Tecnologías utilizadas

- [Node.js](https://nodejs.org/) (ES Modules - `"type": "module"`)
- [Express](https://expressjs.com/) (`^5.3.0`)
- [Firebase / Firestore](https://firebase.google.com/) (`^13.4.0`)
- [JSON Web Token (`jsonwebtoken`)](https://github.com/auth0/node-jsonwebtoken) (`^9.0.3`)
- [dotenv](https://github.com/motdotla/dotenv) (`^18.0.10`)
- [CORS](https://github.com/expressjs/cors) (`^2.8.6`)
- [body-parser](https://github.com/expressjs/body-parser) (`^2.4.0`)

---

## Estructura del proyecto

```text
PF/
├── index.js                         # Punto de entrada, configuración de Express, rutas y manejo de 404
├── package.json                     # Dependencias y scripts del proyecto
├── .env                             # Variables de entorno (no incluir en el repositorio)
└── src/
    ├── controllers/
    │   ├── auth_controller.js       # Controlador de inicio de sesión y emisión de JWT
    │   └── producto_controller.js   # Controladores para consultar, crear y eliminar productos
    ├── data/
    │   ├── data.js                  # Inicialización de Firebase y conexión a Firestore (db)
    │   └── data.json                # Datos de ejemplo del catálogo de productos
    ├── middlewares/
    │   └── authentication.js        # Middleware de validación de Bearer Token JWT
    ├── models/
    │   └── products_models.js       # Acceso a la colección "products" en Firestore
    ├── routes/
    │   ├── auth_routes.js           # Definición de rutas bajo /auth
    │   └── products_routes.js       # Definición de rutas bajo /api
    ├── services/
    │   └── products_services.js     # Capa de servicios para la lógica de productos
    └── utils/
        └── token-generator.js       # Generación de tokens JWT (expiración de 1 hora)
```

---

## Requisitos previos

- **Node.js** instalado (v18 o superior recomendado).
- Un proyecto en **Firebase** con **Cloud Firestore** habilitado y una colección llamada `products`.

---

## Instalación y configuración

1. Ingresar a la carpeta del proyecto e instalar las dependencias:

   ```bash
   cd PF
   npm install
   ```

2. Crear un archivo `.env` en la raíz de `PF/` con las variables de entorno requeridas:

   ```env
   JWT_SECRET_KEY=tu_clave_secreta_jwt
   apiKey=tu_firebase_api_key
   authDomain=tu_proyecto.firebaseapp.com
   storageBucket=tu_proyecto.firebasestorage.app
   appId=tu_firebase_app_id
   ```

   > **Nota:** En `src/data/data.js` también se utilizan `projectId` y `messagingSenderId` dentro de `firebaseConfig`. Ajusta esos valores si conectas otro proyecto de Firebase.

---

## Ejecución

Para iniciar el servidor:

```bash
npm start
```

El servidor quedará escuchando por defecto en:

```text
http://localhost:3000
```

CORS está habilitado para cualquier origen (`origin: "*"`) y cada petición entrante se registra en consola con su método y URL.

---

## Documentación de la API

### Autenticación (`/auth`)

#### `POST /auth/login`

Valida las credenciales del usuario y devuelve un token JWT con expiración de `1h`.

- **Body (`application/json`)** — credenciales de ejemplo configuradas en `src/controllers/auth_controller.js`:

  ```json
  {
    "email": "admin@gmail.com",
    "password": "123456"
  }
  ```

- **Respuestas:**
  - `200 OK`:
    ```json
    {
      "token": "<jwt_token>"
    }
    ```
  - `401 Unauthorized`: credenciales incorrectas.

Para consumir los endpoints protegidos se debe enviar el header:

```text
Authorization: Bearer <jwt_token>
```

- Si falta el token, el middleware devuelve `401 Unauthorized`.
- Si el token es inválido o expiró, devuelve `403 Forbidden`.

---

### Productos (`/api`)

| Método | Endpoint | Autenticación | Descripción |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/products` | No | Lista todos los productos (permite filtrar por `?category=...`) |
| `GET` | `/api/products/:id` | No | Obtiene un producto por su ID de documento en Firestore |
| `POST` | `/api/products/create` | Sí (JWT) | Crea un nuevo producto en Firestore |
| `DELETE` | `/api/products/:id` | Sí (JWT) | Elimina un producto por su ID de documento en Firestore |

#### `GET /api/products`

Obtiene todos los documentos de la colección `products`.

- **Query params opcionales:**
  - `category`: filtra los productos en Firestore donde el campo `categoria` coincida exactamente con el valor enviado (`GET /api/products?category=electronics`).
- **Respuestas:**
  - `200 OK`: `{ "message": "Productos encontrados", "data": [...] }`
  - `404 Not Found`: si no se encuentran productos.
  - `500 Internal Server Error`: error interno del servidor.

#### `GET /api/products/:id`

Obtiene el detalle de un producto según su ID en Firestore.

- **Respuestas:**
  - `200 OK`: `{ "message": "Producto encontrado", "data": { "id": "...", ... } }`
  - `404 Not Found`: `{ "message": "producto no encontrado" }`
  - `500 Internal Server Error`: `{ "message": "error interno" }`

#### `POST /api/products/create` 🔒

Crea un nuevo producto en la colección `products` de Firestore.

- **Headers:**
  - `Authorization: Bearer <jwt_token>`
  - `Content-Type: application/json`
- **Body (`application/json`):**

  ```json
  {
    "title": "Auriculares inalámbricos",
    "price": 99.99,
    "description": "Auriculares Bluetooth con cancelación de ruido",
    "categoria": "electronics",
    "image": "https://ejemplo.com/imagen.png"
  }
  ```

- **Respuestas:**
  - `200 OK`: `{ "message": "Creación de producto exitosa", "data": { "id": "...", ... } }`
  - `401 Unauthorized` / `403 Forbidden`: token faltante, inválido o expirado.
  - `500 Internal Server Error`: `{ "message": "error interno" }`

#### `DELETE /api/products/:id` 🔒

Elimina un producto de Firestore por su ID.

- **Headers:**
  - `Authorization: Bearer <jwt_token>`
- **Respuestas:**
  - `200 OK`: `{ "message": "Producto eliminado", "data": "<id>" }`
  - `401 Unauthorized` / `403 Forbidden`: token faltante, inválido o expirado.
  - `500 Internal Server Error`: `{ "message": "error interno" }`

---

### Rutas no encontradas

Cualquier ruta no definida responde con estado `404`:

```json
{
  "error": "404 ruta no encontrada",
  "mensaje": "el recurso /ruta-inexistente no existe"
}
```
