# 🥗 DietMate

DietMate is a smart cafeteria meal tracking web application designed to help students make healthier food choices by monitoring their daily calorie intake. The application provides nutritional information for cafeteria meals, allowing users to track their consumption and stay within their health goals.

## 📌 Features

- 🍽️ Browse daily cafeteria menu
- 🔥 View calorie information for each meal
- 📊 Track daily calorie intake
- 👤 User authentication
- 📅 Meal history tracking
- 📱 Responsive and user-friendly interface

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JWT (JSON Web Token)
- bcryptjs

## 📂 Project Structure

```
DietMate/
│
├── client/          # React Frontend
├── server/          # Node.js Backend
├── models/          # Database Models
├── routes/          # API Routes
├── controllers/     # Business Logic
├── middleware/      # Authentication Middleware
├── config/          # Database Configuration
└── README.md
```

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/your-username/DietMate.git
```

### Navigate to the project

```bash
cd DietMate
```

### Install dependencies

Backend

```bash
cd server
npm install
```

Frontend

```bash
cd client
npm install
```

### Configure Environment Variables

Create a `.env` file inside the server folder.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Run the application

Backend

```bash
npm start
```

Frontend

```bash
npm start
```

The application will run at:

```
Frontend: http://localhost:3000
Backend: http://localhost:5000
```

## 🎯 Future Enhancements

- AI-based personalized diet recommendations
- BMI and health goal tracking
- Weekly nutrition reports
- Food image recognition
- QR-based cafeteria meal logging
- Mobile application

## 📸 Screenshots

> Add screenshots of your application here.

Example:

- Login Page
- Dashboard
- Cafeteria Menu
- Calorie Tracker

## 🤝 Contributing

Contributions are welcome. Feel free to fork this repository and submit a pull request.

## 📄 License

This project is intended for educational purposes.

## 👩‍💻 Author

**Dhrithi Karkera**

Artificial Intelligence & Data Science Student

GitHub: https://github.com/your-username
LinkedIn: https://linkedin.com/in/your-linkedin
