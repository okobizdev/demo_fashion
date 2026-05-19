const cors = require("cors");
const express = require("express");
const moment = require("moment-timezone");
const morgan = require("morgan");
const mongoose = require("mongoose");
const rootRouter = require("./api/index.js");
const config = require("./config/config.js");
const globalErrorHandler = require("./middleware/errors/globalErrorHandler.js");
const colors = require("colors");
require("dotenv").config();

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

moment.tz.setDefault("Asia/Dhaka");
const currentDate = moment();

app.use(`/api/v1${config.uploadPath}`, express.static(config.uploadFolder));
app.use("/api/v1", rootRouter);

app.get("/api", (req, res, next) => {
  res.send("welcome to okobiz");
});

app.get("/time", (req, res, next) => {
  res.send(currentDate.format("YYYY-MM-DD HH:mm:ss"));
});

app.use(globalErrorHandler);

const connectWithRetry = () => {
  mongoose
    .connect(config.databaseUrl, {
      serverSelectionTimeoutMS: 10000, // Wait max 10s for initial server selection
      socketTimeoutMS: 30000, // Close socket after 45s if no response
      maxPoolSize: 5, // Prevent overloading limited resources
    })
    .then(() => {
      console.log("✅ MongoDB Atlas connected successfully");
    })
    .catch((err) => {
      console.error(
        "❌ Initial MongoDB connection failed. Retrying in 5s...\n",
        err.message
      );
      setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();

app.listen(config.port, () => {
  console.log(`app listening to port `, config.port);
});
