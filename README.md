README.md
# EasyHome - E-Commerce Platform

A full-stack e-commerce application for electronics with buy, rent-to-own, and refurbished product options.

## Features

- 🛒 Product catalog (New, Refurbished, Rental)
- 🔐 User authentication (JWT-based)
- 👤 User profile management
- 📦 Product details and rent-to-own calculator
- 🎨 Modern, responsive UI with notifications
- 💳 Secure payment integration ready

## Tech Stack

**Frontend:**
- HTML, CSS, JavaScript
- Bootstrap 5
- Font Awesome icons

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- JWT authentication
- bcryptjs for password hashing

## Local Development

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd backend
npm install
# Create .env file with:
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=5001
npm start
```

### Frontend Setup
```bash
cd frontend
npx serve .
```

Visit `http://localhost:3000`

## Deployment

- **Frontend**: Deployed on Vercel
- **Backend**: Deployed on Render
- **Database**: MongoDB Atlas

## Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
PORT=5001
NODE_ENV=production
```

## License

MIT
