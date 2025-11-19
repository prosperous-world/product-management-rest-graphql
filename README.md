# Product Catalog API

A simple product catalog API built with Laravel (PHP) featuring both REST and GraphQL endpoints, with a React frontend.

## Features

- **RESTful API** endpoints for product management
- **GraphQL** endpoint for flexible data queries
- **SQLite** database for easy setup
- **Input validation** for product creation
- **React frontend** with modern UI

## Requirements

- PHP >= 8.1
- Composer
- Node.js >= 16.x and npm
- SQLite extension for PHP

## Installation

### Backend (Laravel)

1. **Install PHP dependencies:**
   ```bash
   composer install
   ```

2. **Create environment file:**
   
   Create a `.env` file in the root directory with the following content:
   ```
   APP_NAME=Laravel
   APP_ENV=local
   APP_KEY=
   APP_DEBUG=true
   APP_URL=http://localhost:8000
   
   DB_CONNECTION=sqlite
   DB_DATABASE=database/database.sqlite
   ```
   
   Or create it manually and add the above configuration.

3. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

4. **Create SQLite database:**
   
   On Windows (PowerShell):
   ```powershell
   New-Item -ItemType File -Path database/database.sqlite
   ```
   
   On Linux/Mac:
   ```bash
   touch database/database.sqlite
   ```

5. **Run migrations:**
   ```bash
   php artisan migrate
   ```

6. **Start the Laravel development server:**
   ```bash
   php artisan serve
   ```

   The API will be available at `http://localhost:8000`

### Frontend (React)

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## API Endpoints

### REST API

#### GET /api/products
Returns a JSON list of all products.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Product Name",
    "price": "29.99"
  }
]
```

#### POST /api/products
Creates a new product.

**Request Body:**
```json
{
  "name": "Product Name",
  "price": 29.99
}
```

**Validation Rules:**
- `name`: Required, string, max 255 characters
- `price`: Required, numeric, minimum 0

**Response (Success - 201):**
```json
{
  "id": 1,
  "name": "Product Name",
  "price": "29.99"
}
```

**Response (Validation Error - 422):**
```json
{
  "errors": {
    "name": ["The name field is required."],
    "price": ["The price must be a number."]
  }
}
```

### GraphQL API

#### Endpoint: POST /graphql

**Query Example:**
```graphql
{
  products {
    id
    name
    price
  }
}
```

**Response:**
```json
{
  "data": {
    "products": [
      {
        "id": "1",
        "name": "Product Name",
        "price": 29.99
      }
    ]
  }
}
```

**Get Single Product:**
```graphql
{
  product(id: 1) {
    id
    name
    price
  }
}
```

## Database Schema

The products table has the following structure:

```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);
```

The SQL schema file is available at `database/schema.sql`.

## Project Structure

```
.
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── ProductController.php
│   └── Models/
│       └── Product.php
├── config/
│   ├── database.php
│   └── lighthouse.php
├── database/
│   ├── migrations/
│   │   └── 2024_01_01_000000_create_products_table.php
│   └── schema.sql
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── graphql/
│   └── schema.graphql
├── routes/
│   └── api.php
└── README.md
```

## Testing the API

### Using cURL

**Get all products:**
```bash
curl http://localhost:8000/api/products
```

**Create a product:**
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":19.99}'
```

**GraphQL query:**
```bash
curl -X POST http://localhost:8000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ products { id name price } }"}'
```

## Frontend Features

The React frontend provides:
- Toggle between REST and GraphQL APIs
- Add new products with form validation
- Display products in a responsive grid
- Real-time refresh functionality
- Modern, responsive UI design

## Troubleshooting

1. **Database connection error:**
   - Ensure `database/database.sqlite` exists
   - Check file permissions

2. **CORS issues:**
   - The React app is configured to proxy requests to `http://localhost:8000`
   - Ensure both servers are running

3. **GraphQL endpoint not found:**
   - Verify Lighthouse package is installed: `composer require nuwave/lighthouse`
   - Check `config/lighthouse.php` configuration

## License

MIT

