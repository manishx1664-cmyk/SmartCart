# SmartCart Frontend

Modern React-based E-Commerce Platform Frontend

## 📦 Tech Stack

- **React 18** - UI library
- **React Router DOM v6** - Client-side routing
- **Axios** - HTTP client for API communication
- **Context API** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server

## 🚀 Features

### Authentication
- User registration and login
- JWT token-based authentication
- Persistent authentication with localStorage
- Protected routes for authenticated users
- Admin role-based access control

### Product Management
- Browse all products with pagination
- Search and filter products by category
- View detailed product information
- Admin dashboard to manage products (CRUD operations)

### Shopping Cart
- Add/remove items from cart
- Update item quantities
- Real-time cart counter
- Persistent cart across sessions

### Order Management
- Place orders from cart
- View order history
- Order status tracking
- Detailed order summaries

### User Interface
- Responsive design for all devices
- Modern, clean interface
- Loading states and error handling
- Success notifications
- Smooth animations and transitions

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartItem.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── LoadingSpinner.jsx
│   ├── pages/                # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Orders.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── ManageProducts.jsx
│   ├── context/              # Context API for state management
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── services/             # API service layer
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   └── orderService.js
│   ├── utils/                # Utility functions
│   │   └── tokenStorage.js
│   ├── App.jsx               # Main App component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file (if needed):**
   ```bash
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:5173`

5. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 API Integration

The frontend connects to a Spring Boot backend API. Configure the API base URL in:
- `.env` file: `VITE_API_BASE_URL`
- Default: `http://localhost:8080/api`

### Authentication
- JWT tokens are automatically attached to all requests
- Tokens are stored in localStorage
- Invalid tokens trigger automatic logout and redirect to login

## 🔐 Protected Routes

The following routes require authentication:
- `/cart` - Shopping cart
- `/orders` - Order history
- `/admin` - Admin dashboard
- `/admin/products` - Product management

## 📋 Available Routes

| Route | Component | Protected | Description |
|-------|-----------|-----------|-------------|
| `/` | Home | No | Featured products and info |
| `/products` | Products | No | All products with filtering |
| `/products/:id` | ProductDetails | No | Individual product details |
| `/login` | Login | No | User login |
| `/register` | Register | No | User registration |
| `/cart` | Cart | Yes | Shopping cart |
| `/orders` | Orders | Yes | Order history |
| `/admin` | AdminDashboard | Yes | Admin panel |
| `/admin/products` | ManageProducts | Yes | Product management |

## 🎨 Styling

The application uses Tailwind CSS for styling. To customize:
- Edit `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Use Tailwind utility classes for component styling

## 📡 API Endpoints Used

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:id` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

## 🐛 Troubleshooting

### CORS Issues
- Ensure backend has CORS enabled for `http://localhost:5173`

### API Connection Issues
- Check if backend is running on `http://localhost:8080`
- Verify `VITE_API_BASE_URL` in environment configuration

### Authentication Issues
- Clear browser cache and localStorage
- Ensure JWT token is properly stored and sent

## 📝 Notes

- Default demo credentials (set up in backend):
  - Email: `user@example.com`
  - Password: `password123`

- Admin credentials:
  - Email: `admin@example.com`
  - Password: `admin123`

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Output
- Build files are generated in `dist` folder
- Ready for deployment to any static hosting service

### Recommended Hosting
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📞 Support

For issues or questions, please refer to the backend repository or contact the development team.

## 📄 License

This project is part of the SmartCart E-Commerce Platform. All rights reserved.
