# FitTrack - Enhanced Fitness Tracker

A comprehensive mobile-first fitness tracking application with AI-powered food scanning, exercise logging, water intake tracking, and detailed analytics.

## 🚀 Features

### Core Features
- **User Authentication**: Secure registration and login with JWT tokens
- **Food Logging**: Manual entry and AI-powered food scanning (Nutri Scan AI)
- **Exercise Tracking**: Log workouts with duration and calories burned
- **Water Intake**: Track daily hydration with visual glass indicators
- **Dashboard**: Real-time overview of daily progress and statistics
- **Profile Management**: Complete user profile with BMI calculation and calorie goals

### Enhanced Features
- **Backend API Integration**: Full REST API with MySQL database
- **Data Visualization**: Weekly progress charts using Chart.js
- **Error Handling**: Comprehensive error handling with user-friendly notifications
- **Responsive Design**: Mobile-first design that works on all devices
- **Offline Support**: Falls back to localStorage when API is unavailable
- **Security**: Password hashing with bcrypt, JWT authentication

## 📁 Project Structure

```
fitness-unfinished/
├── backend/
│   ├── index.js          # Express.js API server
│   └── package.json      # Backend dependencies
├── index.html            # Frontend application
└── README.md            # This file
```

## 🛠️ Setup Instructions

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Database Setup**
   - Create a MySQL database named `fitness_db`
   - The application expects the following tables:
     - `users` - User accounts
     - `food_logs` - Food entries
     - `water_logs` - Water intake
     - `exercise_logs` - Exercise entries

3. **Database Schema** (SQL)
   ```sql
   CREATE DATABASE fitness_db;
   
   USE fitness_db;
   
   CREATE TABLE users (
       id INT AUTO_INCREMENT PRIMARY KEY,
       fullname VARCHAR(255) NOT NULL,
       email VARCHAR(255) UNIQUE NOT NULL,
       password VARCHAR(255) NOT NULL,
       age INT,
       gender VARCHAR(20),
       height DECIMAL(5,2),
       weight DECIMAL(5,2),
       bmi DECIMAL(4,2),
       goal VARCHAR(50),
       activity VARCHAR(50),
       daily_calories INT DEFAULT 2000,
       join_date DATETIME DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE food_logs (
       id INT AUTO_INCREMENT PRIMARY KEY,
       user_id INT NOT NULL,
       food_name VARCHAR(255) NOT NULL,
       calories INT NOT NULL,
       meal VARCHAR(50),
       log_date DATE NOT NULL,
       log_time TIME DEFAULT CURRENT_TIME,
       scanned BOOLEAN DEFAULT FALSE,
       FOREIGN KEY (user_id) REFERENCES users(id)
   );
   
   CREATE TABLE water_logs (
       id INT AUTO_INCREMENT PRIMARY KEY,
       user_id INT NOT NULL,
       amount_ml DECIMAL(6,2) NOT NULL,
       log_date DATE NOT NULL,
       log_time TIME DEFAULT CURRENT_TIME,
       FOREIGN KEY (user_id) REFERENCES users(id)
   );
   
   CREATE TABLE exercise_logs (
       id INT AUTO_INCREMENT PRIMARY KEY,
       user_id INT NOT NULL,
       exercise_name VARCHAR(255) NOT NULL,
       duration INT,
       calories_burned INT NOT NULL,
       log_date DATE NOT NULL,
       log_time TIME DEFAULT CURRENT_TIME,
       FOREIGN KEY (user_id) REFERENCES users(id)
   );
   ```

4. **Configure Database Connection**
   - Edit `backend/index.js` and update the database connection settings:
     ```javascript
     host: process.env.DB_HOST || "localhost",
     user: process.env.DB_USER || "root",
     password: process.env.DB_PASSWORD || "",
     database: process.env.DB_NAME || "fitness_db"
     ```

5. **Start the Server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   The server will run on `http://localhost:3000`

### Frontend Setup

1. **Open the Application**
   - Simply open `index.html` in a web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

2. **Configure API URL**
   - The frontend is configured to connect to `http://localhost:3000/api`
   - If your backend runs on a different port, update the `API_BASE_URL` in `index.html`:
     ```javascript
     const API_BASE_URL = 'http://localhost:3000/api';
     ```

## 🔐 API Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - Login user

### Food
- `POST /api/food` - Add food entry
- `GET /api/food/:date?` - Get food logs for a date
- `DELETE /api/food/:id` - Delete food entry

### Water
- `POST /api/water` - Add water intake
- `GET /api/water/:date?` - Get water logs for a date
- `DELETE /api/water/:id` - Delete water entry

### Exercise
- `POST /api/exercise` - Add exercise entry
- `GET /api/exercise/:date?` - Get exercise logs for a date
- `DELETE /api/exercise/:id` - Delete exercise entry

### Summary & Profile
- `GET /api/summary/:date?` - Get daily summary
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

## 🎨 Features in Detail

### Nutri Scan AI
- Take photos or upload images of food
- AI-powered food recognition (simulated)
- Automatic nutrition information extraction
- Quick-add to food log

### Dashboard
- Daily calorie tracking with progress bars
- Water intake visualization
- Weekly progress charts
- Recent activities feed

### Profile Management
- Personal information
- Fitness metrics (BMI, weight, height)
- Calorie goal calculation based on activity level
- Editable profile settings

## 🔒 Security Features

- **Password Hashing**: Uses bcrypt for secure password storage
- **JWT Authentication**: Token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Proper CORS setup for API access

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile phones (primary target)
- Tablets
- Desktop browsers

## 🚧 Future Enhancements

- [ ] Real AI food recognition integration
- [ ] Historical data visualization
- [ ] Social features and sharing
- [ ] Workout plans and recommendations
- [ ] Meal planning
- [ ] Export data functionality
- [ ] Push notifications
- [ ] Dark mode

## 🐛 Troubleshooting

### Backend Issues
- **Database Connection Error**: Check MySQL is running and credentials are correct
- **Port Already in Use**: Change the port in `index.js` or stop the conflicting service
- **Module Not Found**: Run `npm install` in the backend directory

### Frontend Issues
- **API Not Connecting**: Check backend is running and CORS is configured
- **Data Not Saving**: Check browser console for errors
- **Charts Not Displaying**: Ensure Chart.js CDN is loading

## 📝 License

This project is open source and available for personal and commercial use.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.

---

**Note**: This is an enhanced version of the fitness tracker with improved backend integration, security, and user experience features.

