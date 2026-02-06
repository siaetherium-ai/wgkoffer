# PLAN TÉCNICO DE IMPLEMENTACIÓN: PANEL ADMIN WE GOT KICKS

## 1. Arquitectura del Sistema
El sistema utiliza una arquitectura **Headless** o **Desacoplada**.
- **Frontend (Actual):** React SPA (Single Page Application).
- **Backend (Recomendado):** Node.js con Express o NestJS.
- **Base de Datos:** PostgreSQL (relacional para integridad de pedidos/stock) o MongoDB (flexible para atributos de productos).

### Diagrama de Flujo de Usuario (Admin)
1. **Acceso:** Usuario entra a `/admin`.
2. **Guardian (Auth Guard):**
   - Si no hay token válido -> Redirige a `/admin/login`.
   - Si hay token -> Carga `Dashboard`.
3. **Gestión:**
   - Crear Producto -> Formulario Multi-paso -> Validación -> POST `/api/products`.
   - Editar Stock -> Tabla Interactiva -> PATCH `/api/products/:id/stock`.

## 2. Especificación de Base de Datos (Esquema Relacional Propuesto)

### Tabla: `users_admin`
| Campo | Tipo | Notas |
|-------|------|-------|
| id | UUID | PK |
| email | VARCHAR | Unique, Indexed |
| password_hash | VARCHAR | Bcrypt hash |
| role | ENUM | 'SUPER_ADMIN', 'EDITOR' |
| last_login | TIMESTAMP | |

### Tabla: `products`
| Campo | Tipo | Notas |
|-------|------|-------|
| id | UUID | PK |
| sku | VARCHAR | Unique, Indexed |
| name | VARCHAR | |
| slug | VARCHAR | Unique (SEO) |
| description_html | TEXT | Rich text |
| brand | VARCHAR | Indexed |
| base_price | DECIMAL | Precio público |
| cost_price | DECIMAL | Privado (Margen) |
| is_active | BOOLEAN | |
| metadata | JSONB | Para tags, SEO, detalles extra |

### Tabla: `product_variants` (Tallas)
| Campo | Tipo | Notas |
|-------|------|-------|
| id | UUID | PK |
| product_id | UUID | FK -> products.id |
| size | VARCHAR | US 8, US 9, etc. |
| stock_quantity | INTEGER | Control de inventario |
| override_price | DECIMAL | Opcional (si esta talla es más cara) |

### Tabla: `product_images`
| Campo | Tipo | Notas |
|-------|------|-------|
| id | UUID | PK |
| product_id | UUID | FK |
| url | VARCHAR | S3 / Cloudinary URL |
| display_order | INTEGER | 0 = Principal |
| alt_text | VARCHAR | SEO |

## 3. Endpoints API (RESTful)

### Autenticación
- `POST /api/auth/login`: Recibe {email, password}. Retorna JWT.
- `POST /api/auth/refresh`: Refresca el token.

### Productos
- `GET /api/products`: Lista paginada (público/privado según rol).
- `GET /api/products/:id`: Detalle completo.
- `POST /api/products`: Crear nuevo (Requiere Auth).
- `PUT /api/products/:id`: Actualizar completo.
- `PATCH /api/products/:id/stock`: Actualización rápida de inventario.
- `DELETE /api/products/:id`: Soft delete.

## 4. Checklist de Seguridad y Despliegue
- [ ] **SSL/HTTPS:** Obligatorio para encriptar credenciales en tránsito.
- [ ] **Rate Limiting:** Implementar `express-rate-limit` en `/api/auth/login` para evitar fuerza bruta (máx 5 intentos/minuto).
- [ ] **JWT Storage:** Almacenar el token en `httpOnly cookies` para evitar ataques XSS, no en localStorage.
- [ ] **Input Sanitization:** Usar librerías como `Joi` o `Zod` para validar datos de entrada en el backend.
- [ ] **CORS:** Restringir peticiones API solo al dominio del frontend (`wegotkickspr.com`).
- [ ] **Backups:** Configurar snapshots diarios de la BD (AWS RDS automatizado).
