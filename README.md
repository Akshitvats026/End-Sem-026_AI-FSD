# 🚀 AI-Based Employee Performance Analytics & Recommendation System

An AI-powered MERN Stack web application that analyzes employee performance data and provides intelligent recommendations using OpenRouter AI APIs.

---

# 🌟 Features

## 🔐 Authentication & Security
- User Signup & Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

## 👨‍💼 Employee Management
- Add Employees
- Update Employee Details
- Delete Employees
- Search & Filter Employees
- Department-wise Filtering

## 🤖 AI-Powered Features
- Promotion Recommendations
- Employee Ranking
- Training Suggestions
- AI Feedback Generation
- Intelligent Performance Analysis

## 📊 Analytics Dashboard
- Top Performer Cards
- Employee Rankings
- Performance Insights
- Department Analytics

---

# 🚀 Tech Stack

## Frontend
- React.js (Vite)
- CSS / CSS Modules
- Axios
- React Router DOM

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication
- JWT
- bcryptjs

## AI Integration
- OpenRouter API
- Multiple LLM Fallback Models

## Deployment
- Render
- MongoDB Atlas

---

# 🤖 AI Models Used

```js
const MODELS = [
  "deepseek/deepseek-v4-flash:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "google/gemma-3-27b-it:free",
  "mistralai/mistral-7b-instruct:free",
];
```

---

# 📂 Folder Structure

```txt
root/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   ├── config/
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

---

# 🌐 API Endpoints

## 🔐 Auth APIs

### Signup
```http
POST /api/auth/signup
```

### Login
```http
POST /api/auth/login
```

---

## 👨‍💼 Employee APIs

### Add Employee
```http
POST /api/employees
```

### Get All Employees
```http
GET /api/employees
```

### Search Employees
```http
GET /api/employees/search?department=Development
```

### Update Employee
```http
PUT /api/employees/:id
```

### Delete Employee
```http
DELETE /api/employees/:id
```

---

## 🤖 AI APIs

### AI Recommendation
```http
POST /api/ai/recommend
```

---

# 🔐 Environment Variables

Create a `.env` file inside backend folder:

```env
PORT=5000
OPEN_API=your_openrouter_api_key
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

# 🚀 Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPO_URL
```

## 2️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 3️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

---

# 🚀 Run Project

## Start Backend

```bash
npm run dev
```

## Start Frontend

```bash
npm run dev
```

---

# 🌍 Deployment

## Frontend
Deployed on Render Static Site

## Backend
Deployed on Render Web Service

## Database
MongoDB Atlas

---

# 🔐 Security Features

- JWT Authentication
- Password Hashing
- Protected Routes
- Environment Variables
- Secure API Handling

---

# 📊 Project Workflow

1️⃣ User Login/Signup  
2️⃣ Add Employee Data  
3️⃣ MongoDB Stores Data  
4️⃣ Backend APIs Process Data  
5️⃣ OpenRouter AI Analyzes Employees  
6️⃣ AI Recommendations Generated  
7️⃣ Results Displayed on Frontend

---

# 💡 Challenges Faced

- AI API Rate Limits
- Deployment Issues
- Frontend-Backend Integration
- JSON Parsing from AI Responses
- CORS Configuration

---

# ✅ Solutions Implemented

- Multiple Fallback AI Models
- Proper Error Handling
- Retry Logic
- Secure Authentication
- Deployment Optimization

---

# 📸 Screenshots

Add screenshots for:
- Login Page
- Dashboard
- Employee Form
- AI Recommendations
- MongoDB Atlas
- Postman Testing
- Render Deployment

---

# 🚀 Future Improvements

- Advanced Analytics
- AI Chatbot
- Role-Based Access
- Real-Time Notifications
- Performance Graphs

---

# 👨‍💻 Author

## Akshit Vats

AI Driven Full Stack Development Project 😄🔥
