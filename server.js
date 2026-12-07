import express from "express";
import passport from "passport";

import httpError from "./middleware/HttpError.js";

import connectDB from "./config/db.js";

import authRoute from "./routes/auth.route.js";
import profileRoute from "./routes/profile.route.js";
import "./config/passport.js";

import session from "express-session";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET || "local-development-session-secret",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());
app.use(express.json());
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home", { user: req.user });
});


app.use("/auth", authRoute);
app.use("/profile", profileRoute);

app.use((req, res, next) => {
  return next(new httpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) 
  {
    return next(new httpError(error.message));
  }
  res
    .status(error.statusCode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = process.env.PORT || 6600;

async function startServer() {
  try {
    await connectDB();
    console.log("DB Connected");
  } catch (error) {
    console.log("DB connection failed (continuing without DB):", error.message);
  }

  app.listen(port, (err) => {
    if (err) {
      return console.log(err.message);
    }
    console.log(`server running on port ${port}`);
  });
}
startServer();
