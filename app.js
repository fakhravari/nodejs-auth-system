const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("express-flash");
const passport = require("passport");

const app = express();

// اتصال به دیتابیس
mongoose
  .connect("mongodb://localhost:27017/auth_demo")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// تنظیمات قالب و فرم
app.use(express.urlencoded({ extended: false }));

// Session
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(express.static("public"));

// Flash
app.use(flash());

// Passport
app.use(passport.initialize());
app.use(passport.session());
require("./config/passport")(passport);

// Routes
app.use("/", require("./routes/index"));
app.use("/auth", require("./routes/auth"));

app.listen(3000, () => console.log("Server running on port 3000"));
