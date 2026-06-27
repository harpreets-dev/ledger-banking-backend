# 🏦 Ledger Banking Backend

A production-inspired RESTful banking backend that demonstrates secure authentication, ledger-based accounting, atomic money transfers using MongoDB transactions, and idempotent payment processing.

## Features

- JWT Authentication & Authorization
- User Registration, Login & Logout
- Token Blacklisting
- System User Authorization
- Multiple Bank Accounts per User
- Initial Fund Distribution
- Secure User-to-User Fund Transfers
- Double-Entry Ledger Accounting
- MongoDB Transactions (Atomic Operations)
- Idempotent Transaction Processing
- Dynamic Balance Calculation using MongoDB Aggregation Pipeline

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

---

## Project Structure

```
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── app.js
```

---

## Database Design

Collections:

- Users
- Accounts
- Transactions
- Ledger
- Token Blacklist

Relationship:

```
User
 ├── Account 1
 ├── Account 2
 └── Account N

Transaction
 ├── Debit Ledger Entry
 └── Credit Ledger Entry
```

---

## Transaction Workflow

1. Authenticate user using JWT.
2. Validate request and idempotency key.
3. Verify sender and receiver accounts.
4. Calculate sender balance from ledger entries.
5. Start MongoDB transaction.
6. Create transaction with `PENDING` status.
7. Create debit ledger entry.
8. Create credit ledger entry.
9. Mark transaction as `COMPLETED`.
10. Commit database transaction.

---

## API Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| POST | `/api/auth/logout` |

### Accounts

| Method | Endpoint |
|---------|----------|
| POST | `/api/accounts` |
| GET | `/api/accounts` |
| GET | `/api/accounts/balance/:accountId` |

### Transactions

| Method | Endpoint |
|---------|----------|
| POST | `/api/transactions` |
| POST | `/api/transactions/system/initial-funds` |

---

## Key Concepts Demonstrated

- REST API Design
- JWT Authentication
- Authorization Middleware
- MongoDB Transactions
- Aggregation Pipeline
- One-to-Many Relationships
- Double-Entry Accounting
- Idempotent API Design
- Secure Backend Architecture





