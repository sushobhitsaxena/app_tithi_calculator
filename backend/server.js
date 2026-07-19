const express = require("express");
const cors = require("cors");
require("dotenv").config();

const panchangRoutes = require("./routes/panchangRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/panchang", panchangRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});