const orderRoutes =
require("./routes/orderRoutes");
const express = require("express");
require("dotenv").config();

const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

const reservationRoutes =
require("./routes/reservationRoutes");


app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});
app.use(
  "/api/orders",
  orderRoutes
);
app.listen(5000, () => {
  console.log("Server running");
});

app.use(
  "/api/reservations",
  reservationRoutes
);