const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        name: { type: String, trim: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("AuthUser", authSchema);
