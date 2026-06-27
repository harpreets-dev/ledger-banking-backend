const mongoose = require("mongoose")

// Stores JWTs that should no longer be accepted
// (for example after logout)
const tokenBlacklistSchema = new mongoose.Schema({

    // JWT token to block
    token: {


        type: String,

        required: [
            true,
            "Token is required to blacklist"
        ],


        unique: [
            true,
            "Token is already blacklisted"
        ]
    }

}, {

   
    timestamps: true
})

// TTL (Time To Live) Index
// MongoDB automatically deletes blacklist entries
// after 3 days.
tokenBlacklistSchema.index(
    { createdAt: 1 },
    {
        expireAfterSeconds: 60 * 60 * 24 * 3
    }
)

const tokenBlackListModel =
    mongoose.model(
        "tokenBlackList",
        tokenBlacklistSchema
    )

module.exports = tokenBlackListModel