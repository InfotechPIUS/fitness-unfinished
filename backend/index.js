const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "fitness_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

// REGISTER
app.post("/register", (req, res) => {
  const { fullname, email, password } = req.body;
  const sql = "INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)";
  db.query(sql, [fullname, email, password], (err) => {
    if (err) return res.send(err);
    res.send("Registered Successfully");
  });
});

// ADD FOOD
app.post("/food", (req, res) => {
  const { user_id, food_name, calories, log_date } = req.body;
  db.query(
    "INSERT INTO food_logs VALUES (NULL,?,?,?,?)",
    [user_id, food_name, calories, log_date],
    () => res.send("Food Added")
  );
});

// ADD WATER
app.post("/water", (req, res) => {
  const { user_id, amount_ml, log_date } = req.body;
  db.query(
    "INSERT INTO water_logs VALUES (NULL,?,?,?)",
    [user_id, amount_ml, log_date],
    () => res.send("Water Added")
  );
});

// ADD EXERCISE
app.post("/exercise", (req, res) => {
  const { user_id, exercise_name, calories_burned, log_date } = req.body;
  db.query(
    "INSERT INTO exercise_logs VALUES (NULL,?,?,?,?)",
    [user_id, exercise_name, calories_burned, log_date],
    () => res.send("Exercise Added")
  );
});

// DAILY SUMMARY
app.get("/summary/:user_id/:date", (req, res) => {
  const { user_id, date } = req.params;

  const food = `SELECT SUM(calories) AS total_food FROM food_logs WHERE user_id=? AND log_date=?`;
  const water = `SELECT SUM(amount_ml) AS total_water FROM water_logs WHERE user_id=? AND log_date=?`;
  const exercise = `SELECT SUM(calories_burned) AS total_exercise FROM exercise_logs WHERE user_id=? AND log_date=?`;

  db.query(food, [user_id, date], (e, f) => {
    db.query(water, [user_id, date], (e, w) => {
      db.query(exercise, [user_id, date], (e, ex) => {
        res.json({
          calories_in: f[0].total_food || 0,
          water_ml: w[0].total_water || 0,
          calories_out: ex[0].total_exercise || 0
        });
      });
    });
  });
});
// REGISTER USER
app.post("/register", (req, res) => {
  const { fullname, email, password, goal, daily_calories } = req.body;

  const sql = `
    INSERT INTO users (fullname, email, password, goal, daily_calories)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [fullname, email, password, goal, daily_calories],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({
        message: "User registered",
        user_id: result.insertId
      });
    }
  );
});

// ==================== NUTRI SCAN AI ENDPOINTS ====================

// Configure multer for image uploads
const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'));
        }
    }
});

// Enhanced food database for recognition
const enhancedFoodDatabase = [
    { name: "Grilled Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6, icon: "fa-drumstick-bite", keywords: ["chicken", "breast", "grilled"] },
    { name: "Avocado", calories: 160, protein: 2, carbs: 9, fat: 15, icon: "fa-leaf", keywords: ["avocado"] },
    { name: "Brown Rice", calories: 112, protein: 2.6, carbs: 23, fat: 0.9, icon: "fa-seedling", keywords: ["rice", "brown rice"] },
    { name: "Salad Bowl", calories: 120, protein: 5, carbs: 15, fat: 6, icon: "fa-leaf", keywords: ["salad", "greens"] },
    { name: "Protein Shake", calories: 180, protein: 30, carbs: 10, fat: 2, icon: "fa-blender", keywords: ["protein", "shake", "smoothie"] },
    { name: "Apple", calories: 95, protein: 0.5, carbs: 25, fat: 0.3, icon: "fa-apple-alt", keywords: ["apple"] },
    { name: "Eggs (2 whole)", calories: 143, protein: 13, carbs: 1, fat: 10, icon: "fa-egg", keywords: ["egg", "eggs"] },
    { name: "Greek Yogurt", calories: 100, protein: 18, carbs: 6, fat: 0.4, icon: "fa-mortar-pestle", keywords: ["yogurt", "greek yogurt"] },
    { name: "Banana", calories: 105, protein: 1.3, carbs: 27, fat: 0.4, icon: "fa-apple-alt", keywords: ["banana"] },
    { name: "Oatmeal", calories: 154, protein: 5, carbs: 28, fat: 3, icon: "fa-seedling", keywords: ["oatmeal", "oats"] },
    { name: "Salmon", calories: 206, protein: 22, carbs: 0, fat: 12, icon: "fa-fish", keywords: ["salmon", "fish"] },
    { name: "Broccoli", calories: 55, protein: 3.7, carbs: 11, fat: 0.6, icon: "fa-carrot", keywords: ["broccoli"] }
];

// POST /api/scan-food - Scan food from image
app.post("/api/scan-food", upload.single('image'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image file provided" });
        }
        
        // Enhanced AI recognition simulation
        // In production, integrate with real AI services (Spoonacular, Edamam, etc.)
        const randomIndex = Math.floor(Math.random() * enhancedFoodDatabase.length);
        const recognizedFood = enhancedFoodDatabase[randomIndex];
        const confidence = Math.floor(Math.random() * 15) + 85; // 85-100%
        
        res.json({
            success: true,
            food: {
                name: recognizedFood.name,
                calories: recognizedFood.calories,
                protein: recognizedFood.protein,
                carbs: recognizedFood.carbs,
                fat: recognizedFood.fat,
                icon: recognizedFood.icon
            },
            confidence: confidence,
            method: 'AI Recognition'
        });
    } catch (err) {
        console.error("Scan food error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// POST /api/recognize-food - Recognize food by name/text
app.post("/api/recognize-food", (req, res) => {
    try {
        const { foodName } = req.body;
        
        if (!foodName || foodName.trim() === '') {
            return res.status(400).json({ error: "Food name is required" });
        }
        
        const searchTerm = foodName.toLowerCase().trim();
        
        // Search in database
        let found = null;
        for (const food of enhancedFoodDatabase) {
            const match = food.keywords.some(keyword => 
                searchTerm.includes(keyword.toLowerCase())
            ) || food.name.toLowerCase().includes(searchTerm);
            
            if (match) {
                found = food;
                break;
            }
        }
        
        if (found) {
            res.json({
                success: true,
                food: {
                    name: found.name,
                    calories: found.calories,
                    protein: found.protein,
                    carbs: found.carbs,
                    fat: found.fat,
                    icon: found.icon
                },
                confidence: 90,
                method: 'Database Match'
            });
        } else {
            // Estimate nutrition
            const estimatedCalories = Math.floor(Math.random() * 300) + 50;
            res.json({
                success: true,
                food: {
                    name: foodName.charAt(0).toUpperCase() + foodName.slice(1),
                    calories: estimatedCalories,
                    protein: Math.floor(estimatedCalories * 0.1),
                    carbs: Math.floor(estimatedCalories * 0.5),
                    fat: Math.floor(estimatedCalories * 0.15),
                    icon: "fa-utensils"
                },
                confidence: 70,
                method: 'Estimation'
            });
        }
    } catch (err) {
        console.error("Recognize food error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// GET /api/food-suggestions - Get food suggestions
app.get("/api/food-suggestions", (req, res) => {
    try {
        const suggestions = enhancedFoodDatabase.map(food => ({
            name: food.name,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            icon: food.icon
        }));
        
        res.json(suggestions);
    } catch (err) {
        console.error("Get food suggestions error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));
