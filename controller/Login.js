exports.login = async (req, res) => {

    try {

        const { email, password, role } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        if (user.role !== role) {

            return res.status(401).json({
                message: "Invalid role selected"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            success: true,
            token,
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};