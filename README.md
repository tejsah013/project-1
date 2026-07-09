# Society Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing society/complex residential properties.

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (Admin, Resident)

### Admin Features
- Dashboard with summary statistics
- Manage residents (CRUD operations)
- Manage flats (CRUD operations)
- Generate and manage maintenance bills
- View all payment records
- Post and manage notices
- Manage complaints (update status)

### Resident Features
- View profile and update details
- View flat information
- Pay maintenance bills online
- View payment history
- Submit complaints
- Track complaint status
- View society notices

## Tech Stack

### Frontend
- React.js 19
- React Router DOM 7
- Axios
- Tailwind CSS 4
- Vite

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```
society-management/
├── server/                 # Backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── server.js          # Entry point
│   └── package.json
│
├── src/                   # Frontend
│   ├── components/        # Reusable components
│   ├── context/           # React context (Auth)
│   ├── layouts/           # Layout components
│   ├── pages/            # Page components
│   │   ├── admin/        # Admin pages
│   │   └── resident/     # Resident pages
│   ├── services/         # API services
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   
```
bash
   cd society-management
   
```

2. **Install backend dependencies**
   
```
bash
   cd server
   npm install
   
```

3. **Configure backend**
   - Create a `.env` file in the `server` directory with:
   
```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/society_management
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   
```

4. **Install frontend dependencies**
   
```
bash
   cd ..
   npm install
   
```

### Running the Application

1. **Start MongoDB** (if running locally)
   
```
bash
   mongod
   
```

2. **Start the backend server**
   
```
bash
   cd server
   npm run dev
   
```
   The server will run on http://localhost:5000

3. **Start the frontend** (in a new terminal)
   
```
bash
   npm run dev
   
```
   The frontend will run on http://localhost:5173

### Default Admin Account
After first run, create an admin user through the registration page with role "Admin".

## API Endpoints

### Auth Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### User Routes (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Flat Routes (Admin)
- `GET /api/flats` - Get all flats
- `GET /api/flats/:id` - Get flat by ID
- `POST /api/flats` - Create flat
- `PUT /api/flats/:id` - Update flat
- `DELETE /api/flats/:id` - Delete flat

### Payment Routes
- `GET /api/payments` - Get all payments
- `GET /api/payments/stats` - Get payment statistics
- `POST /api/payments` - Create payment
- `PUT /api/payments/:id` - Update payment
- `DELETE /api/payments/:id` - Delete payment

### Notice Routes
- `GET /api/notices` - Get all notices
- `POST /api/notices` - Create notice (Admin)
- `PUT /api/notices/:id` - Update notice
- `DELETE /api/notices/:id` - Delete notice

### Complaint Routes
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/stats` - Get complaint statistics
- `POST /api/complaints` - Create complaint
- `PUT /api/complaints/:id` - Update complaint
- `DELETE /api/complaints/:id` - Delete complaint

## License

MIT
