const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const resetPassword = async (req, res) => {

    try {

        const hashedToken = crypto
            .createHash("sha256")
            .update(req.params.token)
            .digest("hex");

        const user = await User.findOne({

            resetPasswordToken: hashedToken,

            resetPasswordExpire: {
                $gt: Date.now()
            }
        });

        if (!user) {

            return res.status(400).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        const hashedPassword =
            await bcrypt.hash(req.body.password, 10);

        user.password = hashedPassword;

        user.resetPasswordToken = undefined;

        user.resetPasswordExpire = undefined;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = resetPassword;