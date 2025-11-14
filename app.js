const express = require("express");
const router = require("./routes/user");
const loginRouter = require("./routes/loginUser");
const staticRouter = require("./routes/staticRouter");
const connectdb = require("./connection");
const path = require("path");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;
//=====================EJS==================
app.set("view engine", "ejs");
app.set("views", path.resolve("./view"));

// Connect to database
connectdb()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/", staticRouter);

app.use("/api/login", loginRouter);

app.use("/api/users", router);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
