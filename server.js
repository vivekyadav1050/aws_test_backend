const express = require("express");


const app = express();

const PORT = process.env.PORT || 3000;
const datareturn=process.env.DATA_RETURN || "Hello from Node.js + Express";

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Server is healthy"
    });
});

// Status API
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        status: "UP",
        message: "Server is running"
    });
});

// Home API
app.get("/", (req, res) => {
    res.json({
        message: datareturn
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});