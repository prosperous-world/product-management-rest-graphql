# Quick Setup Guide

## Step 1: Backend Setup

1. **Install Composer dependencies:**
   ```bash
   composer install
   ```

2. **Create .env file:**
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

3. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

4. **Create SQLite database file:**
   ```bash
   # On Windows (PowerShell)
   New-Item -ItemType File -Path database/database.sqlite

   # On Linux/Mac
   touch database/database.sqlite
   ```

5. **Run migrations:**
   ```bash
   php artisan migrate
   ```

6. **Start the server:**
   ```bash
   php artisan serve
   ```

## Step 2: Frontend Setup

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

The frontend will open at `http://localhost:3000` and the backend API will be at `http://localhost:8000`.

## Testing

Once both servers are running:
- Open `http://localhost:3000` in your browser
- You can toggle between REST and GraphQL APIs using the tabs
- Add products using the form
- View all products in the grid below

