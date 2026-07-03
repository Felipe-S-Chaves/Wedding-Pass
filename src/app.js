const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const guestRoutes = require("./routes/guest.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const errorHandler = require("./middlewares/error");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.redirect("/html/login.html");
});

app.get("/html/wedding-pass-login.html", (req, res) => {
    res.redirect(301, "/html/login.html");
});

app.use("/", authRoutes);
app.use("/guests", guestRoutes);
app.use("/dashboard", dashboardRoutes);

app.use(errorHandler);

module.exports = app;