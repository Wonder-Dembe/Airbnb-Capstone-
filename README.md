# Airbnb Capstone Project

## Project Overview

Airbnb Capstone is a full-stack accommodation booking application inspired by Airbnb. It allows users to browse accommodation listings, view property details, register and log in, and manage reservations.

The project also includes an administration dashboard where administrators can manage accommodation listings and monitor platform activity.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)

### Development Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas
- Postman

## Project Structure

```text
Airbnb-Capstone/
│
├── client/       # User-facing frontend application
├── admin/        # Admin dashboard application
├── server/       # Backend API and database connection
├── .gitignore
└── README.md
```

## Main Features

### User Application
- User registration and login
- Browse accommodation listings
- View accommodation details
- Filter accommodation listings
- Create reservations
- View and cancel reservations

### Admin Dashboard
- Administrator login
- Admin dashboard
- Create accommodation listings
- View accommodation listings
- Update accommodation details
- Delete accommodation listings

### Backend API
- RESTful API using Express.js
- MongoDB database integration
- User authentication using JWT
- Accommodation management
- Reservation management

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Wonder-Dembe/Airbnb-Capstone-.git
```

### 2. Navigate to the Project

```bash
cd Airbnb-Capstone-
```

### 3. Install Dependencies

Install dependencies separately in each application folder:

```bash
cd server
npm install
```

```bash
cd ../client
npm install
```

```bash
cd ../admin
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and a secure JWT secret. Never upload your actual `.env` file or credentials to GitHub.

### 5. Run the Applications

Start the backend server:

```bash
cd server
npm run dev
```

Start the user frontend in a separate terminal:

```bash
cd client
npm run dev
```

Start the admin frontend in another terminal:

```bash
cd admin
npm run dev
```

## API Information

The backend API runs locally on:

`http://localhost:5000`

Available API routes include:

- `/api/users`
- `/api/accommodations`
- `/api/reservations`

## Author

**Airbnb Capstone Project**

Developed as part of the Zaio Full Stack Developer Boot Camp.

## Repository

[View the Airbnb Capstone GitHub Repository](https://github.com/Wonder-Dembe/Airbnb-Capstone-)