# Café de Barrio - Mini E-commerce Fullstack

Aplicación web fullstack para la gestión de catálogo, carrito de compras y pedidos de la cafetería de especialidad **Café de Barrio**, desarrollada con **Java + Spring Boot**, **Angular** y **PostgreSQL**.

---

## Tecnologías utilizadas

* **Backend:** Java 21, Spring Boot 3, Spring Data JPA, Lombok, Maven.
* **Frontend:** Angular, TypeScript, HTML5, CSS3.
* **Base de Datos:** PostgreSQL.
* **Pruebas de API:** Postman (Colección v2.1 incluida).

---

## Estructura del proyecto

```text
cafe-barrio/
├── cafe-barrio-backend/       # API REST en Spring Boot (controller, service, repository, model, dto)
├── cafe-barrio-frontend/      # Aplicación web SPA en Angular (páginas, componentes, servicios, modelos)
├── capturas/                  # Capturas de pantalla de las vistas principales y pruebas en Postman
├── cafe-barrio-postman.json   # Colección de pruebas con los 9 endpoints validados
└── README.md                  # Instrucciones de instalación, ejecución y documentación
```

---

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:
1. **JDK 21** o superior.
2. **Node.js (v18+)** y **Angular CLI**.
3. **PostgreSQL** activo en el puerto `5432`.

---

## Configuración y ejecución

### 1. Base de datos (PostgreSQL)
1. Crea una base de datos vacía en PostgreSQL llamada `cafe_barrio`.
2. Verifica las credenciales en `cafe-barrio-backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/cafe_barrio
   spring.datasource.username=postgres
   spring.datasource.password=tu_password
   spring.jpa.hibernate.ddl-auto=update
   ```

### 2. Levantar el Backend (Spring Boot)
Abre una terminal en la carpeta del backend y ejecuta:
```bash
cd cafe-barrio-backend
./mvnw spring-boot:run
```
*(En Windows PowerShell usa `.\mvnw.cmd spring-boot:run`)*

* El servidor iniciará en: `http://localhost:8080`
* Al arrancar por primera vez, el componente `DataSeeder` cargará automáticamente las categorías y productos iniciales.

### 3. Levantar el Frontend (Angular)
Abre una segunda terminal en la carpeta del frontend y ejecuta:
```bash
cd cafe-barrio-frontend
npm install
npm start
```
* Abre tu navegador en: `http://localhost:4200`

---

## Endpoints principales (API REST)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/productos` | Lista los productos activos disponibles |
| `GET` | `/api/productos/{id}` | Obtiene el detalle de un producto por ID |
| `GET` | `/api/productos?categoriaId={id}` | Filtra productos por categoría |
| `POST` | `/api/productos` | Registra un nuevo producto |
| `PUT` | `/api/productos/{id}` | Actualiza los datos y stock de un producto |
| `DELETE` | `/api/productos/{id}` | Desactiva lógicamente un producto (`activo = false`) |
| `GET` | `/api/pedidos` | Lista todos los pedidos registrados |
| `POST` | `/api/pedidos` | Registra un nuevo pedido y descuenta stock automáticamente |
| `PATCH` | `/api/pedidos/{id}/estado` | Actualiza el estado (`PENDIENTE`, `EN_PREPARACION`, `ENTREGADO`) |

---

## Checklist de entregables incluidos

* [x] Código fuente completo de Backend y Frontend.
* [x] Colección de pruebas en Postman (`cafe-barrio-postman.json`).
* [x] Documentación técnica (`README.md`).
* [x] Capturas de pantalla de catálogo, carrito, checkout, mantenimiento de productos y listado de pedidos.
