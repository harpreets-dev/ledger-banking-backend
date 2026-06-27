const express = require("express")

// Middleware to verify JWT
const authMiddleware = require("../middleware/auth.middleware")

// Transaction controller
const transactionController = require("../controllers/transaction.controller")

// Create router
const router = express.Router()

/*
|--------------------------------------------------------------------------
| POST /api/transactions
|--------------------------------------------------------------------------
| Creates a normal transaction (Money Transfer)
|
| Flow:
| Browser
  |    ↓
| authMiddleware
|    ↓
| createTransaction()
*/
router.post(
    "/",
    authMiddleware.authMiddleware,
    transactionController.createTransaction
)

/*
|--------------------------------------------------------------------------
| POST /api/transactions/system/initial-funds
|--------------------------------------------------------------------------
| Creates an initial balance transaction.
| Only a SYSTEM USER is allowed to access this route.
|
| Flow:
| Browser
|    ↓
| authSystemUserMiddleware
|    ↓
| createInitialFundsTransaction()
*/
router.post(
    "/system/initial-funds",
    authMiddleware.authSystemUserMiddleware,
    transactionController.createInitialFundsTransaction
)

module.exports = router