# Gestión de Inventario

## Backend - Laravel API

### Instrucciones de Instalación y Ejecución

#### Requisitos Previos
- PHP 8.3 o superior
- Composer
- MySQL 8.0
- Docker y Docker Compose (opcional)

#### Instalación Local

1. **Clonar el repositorio y navegar al directorio backend:**
   ```bash
   cd backend
   ```

2. **Instalar dependencias de PHP:**
   ```bash
   composer install
   ```

3. **Configurar el archivo de entorno:**
   ```bash
   cp .env.example .env
   ```
   
   Editar el archivo `.env` con la configuración de tu base de datos:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=inventory
   DB_USERNAME=tu_usuario
   DB_PASSWORD=tu_contraseña
   ```

4. **Generar la clave de aplicación:**
   ```bash
   php artisan key:generate
   ```

5. **Ejecutar las migraciones:**
   ```bash
   php artisan migrate
   ```

6. **Iniciar el servidor de desarrollo:**
   ```bash
   php artisan serve
   ```

#### Instalación con Docker

1. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```

2. **Construir y ejecutar los contenedores**
   ```bash
   docker-compose up -d --build
   ```

3. **Instalar dependencias PHP**
    ```bash
    docker-compose exec app composer install
    ```


4. **Configurar Laravel**
    ```bash
    # Generar clave de aplicación
    docker-compose exec app php artisan key:generate

    # Ejecutar migraciones
    docker-compose exec app php artisan migrate
    ```

5. **Acceder a la aplicación**
- **Aplicación:** http://localhost:8000
- **phpMyAdmin:** http://localhost:8080

## Frontend - React + TypeScript + Vite

### Instrucciones de Instalación y Ejecución

#### Requisitos Previos
- Node.js 18 o superior
- npm o yarn
- Backend ejecutándose en http://localhost:8000

#### Instalación

1. **Navegar al directorio frontend:**
   ```bash
   cd frontend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   ```bash
   copy .env.example .env
   ```
   
   El archivo `.env` debe contener:
   ```
   VITE_API_URL=http://backend-url/api
   ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en: http://localhost:5173

#### Stack Tecnológico
- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS 4**
- **Redux Toolkit**
- **React Router DOM**
- **React Hook Form**
- **Axios**


### Explicación de Decisiones Técnicas

#### Arquitectura y Patrones

1. **Laravel Sanctum**: Implementado para autenticación de API mediante tokens, proporcionando:
   - Autenticación stateless para SPA
   - Gestión segura de tokens
   - Middleware de protección de rutas

2. **Patrón Repository**: Implementado para separar la lógica de acceso a datos:
   - Capa responsable de la separación de registros por usuario
   - Permite cambios en la implementación sin afectar la lógica de negocio

4. **Patrón Service**: Para encapsular la lógica de negocio:
   - Separación de responsabilidades
   - Reutilización de código
   - Facilita el testing unitario

5. **Maatwebsite/Excel**: Para exportación de datos:
   - Generación eficiente de archivos Excel
   - Soporte para grandes volúmenes de datos
   - Personalización de formatos

#### Base de Datos

- **MySQL 8.0**: Base de datos relacional robusta y confiable
- **Migraciones de Laravel**: Control de versiones de la base de datos

#### Contenedorización

- **Docker Compose**: Orquestación de servicios para desarrollo:
  - Ambiente consistente entre desarrolladores
  - Aislamiento de dependencias
  - Configuración de servicios (app, nginx, mysql, phpmyadmin)

### Breve Descripción del Flujo del Sistema

#### Autenticación
1. **Registro/Login**: Los usuarios se registran o inician sesión mediante /login - /register (frontend)
2. **Token Generation**: El sistema genera un token de acceso usando Laravel Sanctum
3. **Protección de Rutas**: Todas las rutas de la API están protegidas

#### Gestión de Productos
1. **CRUD Completo**: Crear, leer, actualizar y eliminar productos
2. **Validación**: Validación de datos en el cliente y servidor
3. **Respuestas JSON**: API RESTful que devuelve respuestas en formato JSON

#### Gestión de Movimientos de Inventario
1. **Registro de Movimientos**: Entrada y salida de productos del inventario
2. **Consulta de Historial**: Visualización del historial de movimientos
3. **Exportación**: Generación de reportes en Excel de los movimientos

#### Flujo de Datos
```
Cliente (Frontend) 
    ↓ HTTP Request + Token
Middleware de Autenticación
    ↓ Token Válido
Controller (Validación de Request)
    ↓ Datos Validados
Service Layer (Lógica de Negocio)
    ↓ Operaciones Procesadas
Repository Layer (Acceso a Datos)
    ↓ Consultas Optimizadas
Base de Datos (MySQL)
    ↓ Resultados
Response JSON al Cliente
```

