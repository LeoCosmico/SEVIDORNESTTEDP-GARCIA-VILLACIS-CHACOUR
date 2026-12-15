# 🛸 Base Científica Planetaria - Servidor REST & GraphQL

Servidor desarrollado en **NestJS** aplicando **Clean Code**, **Programación Orientada a Aspectos (AOP)** y flujo de trabajo **GitFlow** para el catálogo de muestras geológicas y anomalías biológicas.

## 🚀 Instalación y Ejecución

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run start:dev
   ```
3. Acceder a los servicios:
   - **Interfaz Web:** `http://localhost:3000`
   - **API REST:** `http://localhost:3000/api/samples`
   - **GraphQL Playground:** `http://localhost:3000/graphql`

## 🧪 Ejemplos de Uso

### API REST
- **Listar muestras:** `GET /api/samples`
- **Consultar muestra por ID:** `GET /api/samples/:id`
- **Crear muestra:** `POST /api/samples`
  ```json
  {
    "title": "Núcleo de Obsidiana",
    "description": "Muestra volcánica densa",
    "status": "Scanning",
    "properties": ["Crystalline", "Volatile"],
    "collectionDate": "2026-12-08T14:00:00.000Z",
    "sector": "Subsuelo Alpha"
  }
  ```
- **Editar muestra:** `PATCH /api/samples/:id`
- **Eliminar muestra:** `DELETE /api/samples/:id`

### API GraphQL
```graphql
query {
  samples {
    id
    title
    description
    status
    properties
    collectionDate
    sector
  }
}
```

```graphql
mutation {
  createSample(
    createSampleInput: {
      title: "Espora Bioluminiscente"
      description: "Anomalía orgánica con emisión lumínica"
      status: QUARANTINED
      properties: [ORGANIC]
      collectionDate: "2026-12-15T00:00:00.000Z"
      sector: CRATER_NORTE
    }
  ) {
    id
    title
    status
  }
}
```

## 🧩 Arquitectura y AOP

- **Aspectos (`src/common/aspects/`):**
  - `LoggingInterceptor`: audita tiempos de ejecución y trazas en REST y GraphQL.
  - `HttpExceptionFilter`: captura y estandariza respuestas JSON de error HTTP en la API REST.
- **Validación global (`src/main.ts`):** `ValidationPipe` con `whitelist`, `forbidNonWhitelisted` y `transform`.
- **Interfaz Web (`public/index.html`):** Cliente ligero servido estáticamente desde NestJS (`@nestjs/serve-static`) que permite alternar entre REST y GraphQL para listar, registrar, avanzar estado y eliminar muestras.
- **Documentación:** Código documentado mediante estándares **JSDoc**.
