// Import Express framework
const express = require("express")

// Middleware for reading cookies from incoming requests
const cookieParser = require("cookie-parser")

// Create Express application
const app = express()

// Middleware that converts JSON request body into req.body
app.use(express.json())

// Middleware that parses cookies into req.cookies
app.use(cookieParser())

/* ==========================
   Route Imports
   ========================== */

// Authentication routes
const authRouter = require("./routes/auth.routes")

// Account routes
const accountRouter = require("./routes/account.routes")

// Transaction routes
const transactionRouter = require("./routes/transaction.routes")

/* ==========================
   Health Check Route
   ========================== */

// Simple route to verify server is running
app.get("/", (req, res) => {
    res.send("Ledger Service is up and running")
})

/* ==========================
   Route Registration
   ========================== */

// All auth routes start with /api/auth
app.use("/api/auth", authRouter)

// All account routes start with /api/accounts
app.use("/api/accounts", accountRouter)

// All transaction routes start with /api/transactions
app.use("/api/transactions", transactionRouter)

/* ==========================
   Export Express App
   ========================== */

// Export app so server.js can start it
module.exports = app