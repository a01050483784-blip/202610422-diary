require("dotenv").config();
const path = require("path");
const express = require("express");
const methodOverride = require("method-override");
const dbConnect = require("../config/dbConnect");
const diaryRoutes = require("../routes/diaryRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

app.use(async (req, res, next) => {
  try {
    await dbConnect();
    next();
  } catch (err) {
    next(err);
  }
});

app.use("/", diaryRoutes);

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`http://localhost:${PORT} 실행 중`);
  });
}

module.exports = app;