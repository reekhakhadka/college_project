const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/auth.model");

exports.register = async (req, res) => {
    try {
        if (req.body == null) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "Request body is missing",
            });
        }
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "All fields required",
            });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "Email already exists",
            });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashed,
        });

        res.status(201).json({
            status: true,
            statusCode: 201,
            message: "User registered successfully",
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.findMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                status: false,
                statusCode: 404,
                message: "User not found",
            });
        }
        res.status(200).json({
            status: true,
            statusCode: 200,
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.login = async (req, res) => {
    try {
        if (req.body == null) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "Request body is missing",
            });
        }
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                status: false,
                statusCode: 404,
                message: "User not found",
            });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                status: false,
                statusCode: 401,
                message: "Invalid password",
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.status(200).json({
            status: true,
            statusCode: 200,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (err) {
        console.log("Login Error:", err);
        res.status(500).json({
            status: false,
            statusCode: 500,
            message: "Server error",
        });
    }
};
