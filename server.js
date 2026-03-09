const express = require("express");
const path = require("path");
const fs = require("fs");

const schemeRoutes = require("./routes/schemeRoutes");

const app = express();

/* Body Parser */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Logging Middleware */

app.use((req, res, next) => {

const log = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;

fs.appendFile("log.txt", log, (err) => {
if (err) console.log("Log write error");
});

next();

});

/* Static Files (VERY IMPORTANT) */

app.use(express.static(path.join(__dirname, "public")));

/* API Routes */

app.use("/api/schemes", schemeRoutes);

/* Pages */

app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/login", (req, res) => {
res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/signup", (req, res) => {
res.sendFile(path.join(__dirname, "views", "signup.html"));
});

/* Server */

const PORT = 5000;

app.listen(PORT, () => {
console.log(`🚀 Server running at http://localhost:${PORT}`);
});