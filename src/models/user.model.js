const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

// Blueprint for User documents
const userSchema = new mongoose.Schema(
{
    // User email
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        unique: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please enter a valid email"
        ]
    },

    // User full name
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters"],
        maxlength: [50, "Name cannot exceed 50 characters"]
    },

    // Hashed password
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must be at least 8 characters"],

        // Hidden from normal queries
        select: false
    },

    // Internal system account flag
    systemUser: {
        type: Boolean,
        default: false,

        // Cannot be changed after creation
        immutable: true,

        // Hidden from normal queries
        select: false
    }
},
{
    // Adds createdAt and updatedAt automatically
    timestamps: true
}
)

// Runs automatically before save()
userSchema.pre("save", async function () {

    // Skip hashing if password wasn't modified
    if (!this.isModified("password")) {
        return
    }

    // Convert plain password into hash
    const hash = await bcrypt.hash(this.password, 10)

    // Store hash instead of original password
    this.password = hash
})

// Custom method used during login
userSchema.methods.comparePassword = async function(password) {

    return await bcrypt.compare(password, this.password)
}

// Create model from schema
const userModel = mongoose.model("User", userSchema)

module.exports = userModel