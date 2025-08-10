const express = require("express");
const app = express();

function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0=Dimanche, 1=Lundi, ..., 6=Samedi
  const hour = now.getHours();

  // Autoriser uniquement du lundi (1) au vendredi (5)
  const isWeekday = day >= 1 && day <= 5;
  // Heure entre 9h (inclus) et 17h (exclus)
  const isWorkingTime = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingTime) {
    next();
  } else {
    res.send("<h1>Website only available Monday–Friday, 9:00–17:00</h1>");
  }
}

app.use(workingHours);

// Import routes from routes/pages.js
const pagesRoutes = require("./routes/pages");
app.use("/", pagesRoutes);

app.listen(5000, (err) =>
  err ? console.log(err) : console.log("Server running on http://localhost:5000")
);
app.use(express.static('public'));