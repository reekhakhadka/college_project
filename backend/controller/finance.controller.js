exports.getAllFinanceDetails = async (req, res) => {
    try {
        if (req.body == null) {
            return res.status(400).json({
                status: false,
                statusCode: 400,
                message: "Request body is missing",
            });
        }
        res.status(200).json({
            status: true,
            statusCode: 200,
            message: "Finance details fetched successfully",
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
