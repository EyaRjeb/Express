const express = require("express");
const router = express.Router();

const navBar = `
  <nav style="background:#333; padding:10px;">
    <a href="/" style="color:white; margin-right:10px;">Home</a>
    <a href="/services" style="color:white; margin-right:10px;">Our Services</a>
    <a href="/contact" style="color:white;">Contact Us</a>
  </nav>
  <hr>
`;

router.get("/", (req, res) => res.send(`
  ${navBar}
  <h1>Maxi Zoo</h1>
  <p>Welcome to our website!</p>
  <img src="/images/animals.jpg" alt="Maxi Zoo" style="width:1300px; height:auto;">
`));

router.get("/services", (req, res) => {
    res.send(`
      ${navBar}
      <h1>Our Services</h1>
      <div class="cards">
        <div class="card">
          <img src="/images/img1.jpg" alt="Service 1" style="width:200px;height:150px;">
          <h3>Pet accessories</h3>
          <p>Dog toys and feed for dogs in green plastic bowl on wooden background</p>
        </div>
        <div class="card">
          <img src="/images/img2.jpg" alt="Service 2" style="width:200px;height:150px;">
          <h3>Pet accessories</h3>
          <p>Dog toys and feed for dogs in green plastic bowl on wooden background</p>
        </div>
      </div>
      <style>
        .cards {
          display: flex;
          gap: 20px;
        }
        .card {
          border: 1px solid #ccc;
          padding: 10px;
          border-radius: 8px;
          text-align: center;
        }
      </style>
    `);
  });
  

router.get("/contact", (req, res) => res.send(`
  ${navBar}
  <h1>Contact Us</h1>
  <p>Email: contact@example.com</p>
`));

module.exports = router;
