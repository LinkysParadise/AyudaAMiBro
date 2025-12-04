# Guía de Migración del Frontend

Este documento detalla los pasos para reemplazar el frontend existente por la nueva versión refactorizada.

## Checklist de Migración

1.  **Eliminar Archivos Antiguos**: Borra todo el contenido del directorio `frontend/src`.
2.  **Copiar Nuevos Archivos**: Copia la nueva estructura de archivos (`features`, `lib`, `providers`, etc.) al directorio `frontend/src`.
3.  **Instalar Dependencias**: Asegúrate de que las nuevas dependencias estén instaladas ejecutando `npm install` en el directorio `frontend`.
4.  **Configurar Variables de Entorno**: Renombra `.env.example` a `.env` y ajusta la variable `VITE_API_URL` si tu backend no se ejecuta en `http://localhost:8000`.
5.  **Verificar Estilos**: Asegúrate de que el archivo `frontend/src/index.css` contenga los estilos globales. Los componentes refactorizados utilizan `className` y estilos en línea que respetan las variables CSS existentes.

## Ejemplos de Payloads de la API

A continuación se muestran ejemplos de los payloads de request/response para los endpoints clave.

### Autenticación

**Login (`/auth/login`)**

*   **Request:**
    ```json
    {
      "email": "user@example.com",
      "password": "password123"
    }
    ```
*   **Response:**
    ```json
    {
      "id": "user@example.com",
      "email": "user@example.com",
      "nombre": "Nombre Usuario",
      "rol": "entrenador", // o "deportista"
      "token": "mock-token-user@example.com"
    }
    ```

**Registro de Entrenador (`/auth/register/trainer`)**

*   **Request:**
    ```json
    {
      "nombre": "Nuevo Entrenador",
      "email": "trainer@example.com",
      "password": "password123",
      "club_nombre": "Club de Voley"
    }
    ```
*   **Response:**
    ```json
    {
      "id": "trainer@example.com",
      "email": "trainer@example.com",
      "nombre": "Nuevo Entrenador",
      "rol": "entrenador",
      "club_id": 1,
      "club_nombre": "Club de Voley",
      "mensaje": "Entrenador registrado exitosamente"
    }
    ```

**Registro de Atleta (`/auth/register/athlete`)**

*   **Request:**
    ```json
    {
      "nombre": "Nuevo Atleta",
      "email": "athlete@example.com",
      "password": "password123",
      "club_id": 1
    }
    ```
*   **Response:**
    ```json
    {
      "id": "athlete@example.com",
      "email": "athlete@example.com",
      "nombre": "Nuevo Atleta",
      "rol": "deportista",
      "club_id": 1,
      "mensaje": "Deportista registrado exitosamente"
    }
    ```

### Clubs

**Crear Club (`/clubs`)**

*   **Request:**
    ```json
    {
      "nombre": "Club Sol",
      "ciudad": "Madrid",
      "descripcion": "Club de voley playa en el centro."
    }
    ```
*   **Response:**
    ```json
    {
      "id": 1,
      "nombre": "Club Sol",
      "ciudad": "Madrid",
      "descripcion": "Club de voley playa en el centro.",
      "logo_url": null,
      "activo": true,
      "usuario_id": "user@example.com",
      "fecha_creacion": "2023-10-27T10:00:00Z",
      "fecha_actualizacion": "2023-10-27T10:00:00Z"
    }
    ```
