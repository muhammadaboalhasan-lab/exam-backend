const cors = require("cors");
const express = require("express");
const ai = require("ai");
const movieRouter = require("./Routers/movieRouter");
const globalErrorHandler = require("./Controllers/globalErrorHandler");
const AppError = require("./utils/AppError");
const aiRouter = require("./Routers/aiRouter");

//Initialization the Express Server
const app = express();

//Middleware Hooks
app.use(cors());
app.use(express.json());
app.set("query parser", "extended");

//Routes
app.use("/movies", movieRouter);
app.use("/ai", aiRouter);

app.all("*all", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
