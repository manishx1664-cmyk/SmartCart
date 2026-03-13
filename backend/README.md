# SmartCart Backend

This is the Spring Boot backend for the SmartCart e-commerce application.

## Technology Stack
- Java 17+
- Spring Boot 3.5
- Spring Data JPA
- Spring Security
- JWT Authentication (jjwt)
- MySQL
- Maven
- Swagger / OpenAPI (springdoc)
- Lombok
- JUnit & Mockito

## Packages
```
com.ecommerce.smartcart
  controller
  service
  repository
  entity
  dto
  security
  config
  exception
  util (not used yet)
```

## Setup
1. Create a MySQL database `ecommerce_db` and update credentials in `application.properties`.
2. Build with Maven:
   ```bash
   mvn clean package
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

## API Documentation
Swagger UI available at `http://localhost:8080/swagger-ui.html` once the application is running.

## Notes
- JWT secret and expiration are configured in `application.properties`.
- Admin-only endpoints are protected using `@PreAuthorize` annotations.
- DTOs and global exception handler are provided.
- Basic unit tests included for service and controller layers.
