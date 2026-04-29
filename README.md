# Alpha Travelers Full-Stack Booking Platform

Welcome to the Alpha Travelers repository! This is a complete full-stack web application designed for a modern travel booking platform.

## 🚀 Technologies Used

**Frontend**
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios

**Backend**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT) for Authentication
- Bcryptjs for Password Hashing
- Nodemailer for Email Services
- Cookie Parser & CORS

## 🌟 Features
- **User Authentication:** Secure signup and login flows using JWT and HTTP-only cookies.
- **Admin Dashboard:** Manage travel plans, locations, and user access. Includes deletion and export functionalities.
- **Dynamic Content:** Browse rich, day-wise itineraries with integrated emojis.
- **Search & Filtering:** Dynamic search functionality to filter travel plans by location or title.
- **Responsive Design:** A beautifully styled, mobile-friendly interface built with Tailwind CSS.
- **Localized Data:** Supports local currency formatting and localized destination data.

## 📁 Project Structure

The repository is divided into two main parts:
- `frontend/`: Contains the React application built with Vite.
- `backend/`: Contains the Express server and MongoDB database models.

## 🛠️ Installation & Setup

To run this project locally, follow these steps:

### Prerequisites
- Node.js installed on your machine
- MongoDB instance (local or Atlas)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and configure the necessary environment variables (e.g., `PORT`, `MONGO_URI`, `JWT_SECRET`, email credentials).
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory for frontend environment variables (like the backend API URL).
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
