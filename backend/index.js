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


app.listen(3000, () => console.log("Server running on port 3000"));
