// Load environment variables from .env file
require("dotenv").config()

// Import configured Express application
const app = require("./src/app")

// Import database connection function
const connectToDB = require("./src/config/db")

// Establish connection with MongoDB
connectToDB()

// Start HTTP server on port 3000
app.listen(3000, () => {
    console.log("Server is running on port 3000")
})