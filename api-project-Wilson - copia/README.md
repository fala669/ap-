# Proyecto API con Autenticación por Token (JWT)

Este proyecto ha sido actualizado para incluir un sistema de autenticación robusto basado en JSON Web Tokens (JWT) con un mecanismo de invalidación de tokens por usuario.

## Cambios Implementados

1.  **Invalidación de Token por Usuario:** Se ha añadido el campo `tokenVersion` al modelo `usuarios` en `prisma/schema.prisma`. Cada vez que un usuario inicia sesión, este número se incrementa, invalidando automáticamente cualquier token anterior que contenga la versión antigua.
2.  **Ruta de Login (`routes/af_login.js`):**
    *   Ahora incrementa `tokenVersion` del usuario al iniciar sesión.
    *   Incluye la nueva `tokenVersion` en el payload del JWT.
3.  **Middleware de Autenticación (`middleware/auth.js`):**
    *   Verifica la validez del JWT.
    *   Compara la `tokenVersion` del JWT con la versión actual en la base de datos del usuario. Si no coinciden, el token es rechazado.
4.  **Protección de Rutas (`index.js`):**
    *   Todas las rutas de la API (excepto `/api/login` y `/api/docs`) están protegidas por el nuevo middleware de autenticación.

## Pasos de Configuración y Ejecución

### 1. Configuración de la Base de Datos

El proyecto utiliza **Prisma** con **MySQL**.

1.  **Archivo `.env`:** Asegúrate de tener un archivo `.env` en la raíz del proyecto con la cadena de conexión a tu base de datos.

    ```env
    DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
    JWT_SECRET="TU_SECRETO_SEGURO"
    JWT_EXPIRES_IN="8h"
    PORT=3000
    ```

2.  **Aplicar Migraciones:** Debes aplicar la migración para añadir el campo `tokenVersion` a la tabla `usuarios`.

    ```bash
    # Asegúrate de estar en el directorio del proyecto
    cd api-project-Wilson
    
    # Ejecuta la migración de Prisma
    npx prisma migrate dev --name add_token_version_to_usuarios
    ```
    *   **Nota:** Si tu base de datos ya tiene datos, la migración intentará establecer el valor por defecto de `tokenVersion` a `1` para todos los usuarios existentes.

### 2. Instalación de Dependencias

```bash
# Asegúrate de estar en el directorio del proyecto
cd api-project-Wilson

# Instalar dependencias
npm install
```

### 3. Iniciar la API

```bash
# Iniciar en modo desarrollo (con nodemon)
npm run dev

# O iniciar en modo producción
npm start
```

## Uso de la API

1.  **Login:** Envía una solicitud `POST` a `/api/login` con `login` y `password` en el cuerpo.
    *   Respuesta exitosa: Recibirás un `token` JWT.
2.  **Acceso a Rutas Protegidas:** Para acceder a cualquier otra ruta (ej. `/api/departamentos`), debes incluir el token en el encabezado `Authorization` con el formato:

    ```
    Authorization: Bearer [TU_TOKEN_JWT]
    ```

3.  **Invalidación de Token:** Si inicias sesión de nuevo con el mismo usuario, el token anterior dejará de funcionar inmediatamente. Si otro usuario inicia sesión, su token anterior será invalidado, pero el tuyo seguirá siendo válido hasta que tú inicies sesión de nuevo.
