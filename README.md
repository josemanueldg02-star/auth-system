# 🔐 Sistema de Autenticación Seguro (Auth System)

Este proyecto es un sistema de autenticación completo y robusto implementado bajo una estructura de **monorepo**. Separa de manera estricta las responsabilidades del servidor, la base de datos y la interfaz de usuario, garantizando un flujo seguro y moderno de inicio de sesión y registro.

![Java](https://shields.io)
![Spring Boot](https://shields.io)
![React](https://shields.io)
![PostgreSQL](https://shields.io)
![Docker](https://shields.io)

---

## 📝 Tabla de contenidos
- [Arquitectura y Tecnologías](#-arquitectura-y-tecnologías)
- [Características Principales](#-características-principales)
- [Prerrequisitos](#-prerrequisitos)
- [Guía de Ejecución Rápida](#%EF%B8%8F-guía-de-ejecución-rápida)
  - [1. Clonar y Configurar Variables](#1-clonar-el-repositorio-y-configurar-variables-de-entorno)
  - [2. Levantar Base de Datos](#2-levantar-la-base-de-datos)
  - [3. Iniciar Backend](#3-iniciar-el-servidor-backend-spring-boot)
  - [4. Iniciar Frontend](#4-iniciar-el-frontend-react)
- [Flujo de Prueba](#-probar-el-flujo-del-sistema)
- [Licencia](#-licencia)

---

## 🏗️ Arquitectura y Tecnologías

El ecosistema está dividido en tres capas principales:

*   **Backend:** Java 21, Spring Boot 3 y Spring Security.
*   **Base de Datos:** PostgreSQL (Contenerizada de forma aislada con Docker).
*   **Frontend:** React (compilado con Vite) y React Router DOM para la gestión de vistas.
*   **Ciberseguridad:** 
    *   Sesiones *Stateless* mediante **JSON Web Tokens (JWT)**.
    *   Encriptación de contraseñas con el algoritmo **Bcrypt**.
    *   Configuración estricta y segura de políticas **CORS**.

---

## ✨ Características Principales

*   **Registro Seguro:** Validación estricta de usuarios únicos y hashing de contraseñas antes del almacenamiento.
*   **Login y Emisión de JWT:** Verificación de credenciales en el servidor y generación de tokens con tiempo de expiración integrado.
*   **Rutas Protegidas en React:** Un interceptor en el cliente verifica la existencia y validez del Token en el `localStorage` antes de renderizar el Dashboard.
*   **Manejo de Secretos:** Exclusión total de credenciales reales mediante `.gitignore` y provisión de plantillas `.example` para despliegues limpios y seguros.

---

## ⚙️ Guía de Ejecución Rápida

Sigue estos pasos detallados para levantar todo el ecosistema en tu entorno local.

### 📋 Prerrequisitos
Asegúrate de tener instalados los siguientes componentes en tu máquina:
*   [Docker Desktop](https://docker.com)
*   [Java JDK 17 o superior](https://adoptium.net) (Recomendado Java 21)
*   [Node.js (Versión LTS)](https://nodejs.org)

---

### 🛠️ Pasos para la Instalación

#### 1. Clonar el repositorio y configurar variables de entorno
Debido a las políticas de seguridad, los secretos locales no se suben al repositorio. Debes configurar tus propios archivos de propiedades:

```bash
git clone https://github.com/josemanueldg02-star/auth-system.git
cd auth-system
```

*   **Base de datos:** Renombra el archivo `docker-compose.example.yml` a `docker-compose.yml` y asigna un usuario y contraseña seguros en los campos indicados.
*   **Backend:** En la ruta `src/main/resources/`, renombra `application.example.properties` a `application.properties`. Rellena las credenciales de la base de datos (usa las mismas que definiste en Docker) y genera una clave secreta en Base64 para firmar los JWT.

#### 2. Levantar la Base de Datos
En la raíz del proyecto (donde se encuentra el archivo `docker-compose.yml`), ejecuta en tu terminal:

```bash
docker-compose up -d
```
*(PostgreSQL se iniciará de forma automática y quedará expuesto en el puerto `5433`).*

#### 3. Iniciar el Servidor Backend (Spring Boot)
Abre el proyecto en tu IDE preferido (Visual Studio Code, IntelliJ IDEA) y ejecuta la clase principal `AuthApiApplication.java`, o lanza el servidor directamente desde tu terminal:

```bash
./mvnw spring-boot:run
```
*(El servidor se levantará de forma segura en `http://localhost:8082`).*

#### 4. Iniciar el Frontend (React)
Abre una nueva pestaña o ventana de la terminal, navega hacia la carpeta del frontend, instala las dependencias necesarias y arranca el entorno de desarrollo:

```bash
cd auth-dashboard
npm install
npm run dev
```
*(La interfaz de usuario se desplegará en `http://localhost:5173`).*

---

## 🚀 Probar el flujo del sistema

Una vez que tengas los tres servicios corriendo, realiza la siguiente prueba de concepto:

1. Abre tu navegador web e ingresa a `http://localhost:5173`.
2. El sistema detectará que no estás autenticado y te redirigirá automáticamente a la pantalla de `/login`.
3. Haz clic en el enlace **"Regístrate aquí"**.
4. Crea un usuario nuevo completando el formulario con tus datos.
5. Inicia sesión con las credenciales que acabas de registrar.
6. **Resultado:** Observa cómo el sistema procesa el JWT generado por el backend, lo almacena en el cliente y te otorga acceso restringido al Panel Secreto (`/dashboard`).

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo `LICENSE` para obtener más información.