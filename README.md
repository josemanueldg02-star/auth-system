¡🚀 Arquitectura y Tecnologías
El proyecto sigue una estructura de monorepo separando claramente las responsabilidades del servidor, la base de datos y la interfaz de usuario:

Backend: Java 21, Spring Boot 3, Spring Security.

Base de Datos: PostgreSQL (Contenerizada con Docker).

Frontend: React (Vite), React Router DOM para protección de rutas.

Ciberseguridad: Implementación de JSON Web Tokens (JWT) para sesiones Stateless, algoritmo Bcrypt para el hash de contraseñas y configuración estricta de CORS.

✨ Características Principales
Registro Seguro: Validación de usuarios únicos y encriptación de contraseñas en base de datos.

Login y Emisión de JWT: Verificación de credenciales y generación de Tokens con tiempo de expiración.

Rutas Protegidas en React: Interceptor en el frontend que verifica la existencia del Token en el localStorage antes de permitir el acceso al Dashboard.

Manejo de Secretos: Exclusión de credenciales reales mediante .gitignore y uso de plantillas .example para despliegues seguros.

⚙️ Guía de Ejecución Rápida
Sigue estos pasos para levantar todo el ecosistema en tu entorno local.

Prerrequisitos
Asegúrate de tener instalados:

Docker Desktop

Java JDK 17 o superior

Node.js (LTS)

1. Clonar el repositorio y configurar variables de entorno
Debido a las políticas de seguridad del proyecto, los secretos no están subidos al repositorio. Debes configurar los archivos locales:

git clone https://github.com/josemanueldg02-star/auth-system.git
cd auth-system

Base de datos: Renombra el archivo docker-compose.example.yml a docker-compose.yml y asigna un usuario y contraseña en los campos indicados.

Backend: En la ruta src/main/resources/, renombra application.example.properties a application.properties. Rellena las credenciales de la base de datos (las mismas que pusiste en Docker) y genera una clave secreta en Base64 para firmar los JWT.

2. Levantar la Base de Datos
En la raíz del proyecto, ejecuta este comando en tu terminal:

docker-compose up -d

(PostgreSQL se iniciará en el puerto 5433).

3. Iniciar el Servidor Backend (Spring Boot)
Abre el proyecto en tu IDE (Visual Studio Code, IntelliJ) y ejecuta la clase principal AuthApiApplication.java, o lanza el servidor desde la terminal:

./mvnw spring-boot:run

(El servidor se levantará de forma segura en http://localhost:8082).

4. Iniciar el Frontend (React)
Abre una nueva terminal, navega a la carpeta del frontend, instala las dependencias y arráncalo:

cd auth-dashboard
npm install
npm run dev

5. Probar el flujo del sistema
Abre tu navegador web en http://localhost:5173.

El sistema te redirigirá automáticamente a la pantalla de /login. Haz clic en Regístrate aquí.

Crea un usuario nuevo con tus datos.

Inicia sesión con ese usuario recién creado.

Observa cómo el sistema procesa el JWT y te da acceso restringido al Panel Secreto (/dashboard).