# Shri Balaji Agency

**Shri Balaji Green House Construction** - Specialists in Green House Construction, Net House, and End-to-End Solutions from Planning to Maintenance. 

Offering National Horticulture Board (NHB) Approved Support with 50% Subsidy and 100% Security.

## 🚀 Tech Stack

This project is a full-stack application divided into a frontend and a backend.

### Frontend
- **Framework:** Next.js (React 19)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Language:** TypeScript

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (using Mongoose)
- **Other:** CORS, dotenv for environment variables

## 📁 Project Structure

- `/frontend`: Contains the Next.js application (Landing page, features, subsidy checklist, contact form).
- `/backend`: Contains the Express server and MongoDB models (Lead generation API).

## 🌟 Features
- **Responsive Landing Page:** Built with modern UI/UX principles, featuring animations and professional agricultural design.
- **Lead Generation:** Users can submit inquiries for Greenhouse/Polyhouse construction, which are securely stored in the database.
- **Subsidy Information:** Provides details on NHB subsidies and eligibility check.

## 🛠️ Getting Started

Follow these steps to run the project locally.

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and add your MongoDB connection string (optional, defaults to local):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/shribalaji
   ```
4. Start the server:
   ```bash
   npm start
   ```
   *(Ensure you have a start script or run `node server.js`)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 License
This project is private.
