# ElectroGadget Backend

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure MongoDB Atlas**
   - Create a MongoDB Atlas account at https://www.mongodb.com/atlas
   - Create a new cluster
   - Get your connection string
   - Update the `.env` file with your MongoDB URI:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/electrogadget?retryWrites=true&w=majority
   ```

3. **Set Environment Variables**
   Update the `.env` file with your values:
   ```
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=your-secret-key-here
   PORT=5000
   NODE_ENV=development
   ```

4. **Seed Database**
   ```bash
   node scripts/seed.js
   ```

5. **Start Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Products
- GET `/api/products` - Get all products
- GET `/api/products/deals` - Get products on sale
- POST `/api/products` - Create product (Admin)
- PUT `/api/products/:id` - Update product (Admin)
- DELETE `/api/products/:id` - Delete product (Admin)

### Orders
- POST `/api/orders` - Create order
- GET `/api/orders/my-orders` - Get user orders
- GET `/api/orders` - Get all orders (Admin)
- PUT `/api/orders/:id/status` - Update order status (Admin)

### Users
- GET `/api/users` - Get all users (Admin)
- PUT `/api/users/profile` - Update profile
- DELETE `/api/users/:id` - Delete user (Admin)

## Default Admin Credentials
- Email: admin@electrogadget.com
- Password: admin123