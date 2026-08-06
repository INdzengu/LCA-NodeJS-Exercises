// server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config(); // loads environment variables from .env file

const productRoutes = require("./routes/productRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// middleware setup
app.use(cors()); // prevents CORS errors when fetching from frontend
app.use(express.json()); // parses json body data in req.body

// mounting router endpoints
app.use("/products", productRoutes);
app.use("/employees", employeeRoutes);

// start server on configured PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
