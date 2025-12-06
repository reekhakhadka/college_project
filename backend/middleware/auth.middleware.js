const jwt = require("jsonwebtoken");
const authModel = require("../model/auth.model");

class authMiddleware {
    authorization = async (req, res, next) => {
        try {
            let token = "";

            // Get token from Authorization header
            if (
                req.headers.authorization &&
                req.headers.authorization.startsWith("Bearer")
            ) {
                token = req.headers.authorization.split(" ")[1];
            }

            // If no token — return immediately
            if (!token) {
                return res.status(401).json({
                    status: false,
                    message: "You are not logged in",
                });
            }

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Check user exists
            const user = await authModel
                .findById(decoded.id)
                .select("-password");

            if (!user) {
                return res.status(404).json({
                    status: false,
                    message: "User does not exist",
                });
            }

            req.user = user;
            next();
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    status: false,
                    message: "Token has expired. Please login again.",
                });
            }

            if (error.name === "JsonWebTokenError") {
                return res.status(401).json({
                    status: false,
                    message: "Invalid token signature",
                });
            }

            return res.status(500).json({
                status: false,
                message: "Server error during authentication",
            });
        }
    };
}

module.exports = authMiddleware;
