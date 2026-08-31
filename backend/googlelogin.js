const User = require("./usermodel");

const googleLogin = async (req, res) => {

    try {

        const { email, uid } = req.body;

        // ==============================
        // VALIDATION
        // ==============================

        if (!email || !uid) {

            return res.status(400).json({
                success: false,
                message: "Google email and UID are required"
            });

        }

        // ==============================
        // FIND USER
        // ==============================

        let user = await User.findOne({
            email: email.toLowerCase()
        });

        // ==============================
        // CREATE USER
        // ==============================

        if (!user) {

            user = await User.create({

                email: email.toLowerCase(),

                password: null,

                googleId: uid,

                authProvider: "google",

                isVerified: true

            });

        }

        // ==============================
        // EXISTING USER
        // ==============================

        else {

            // If existing local user logs in
            // with Google, save Google ID

            user.googleId = uid;

            user.isVerified = true;

            await user.save();

        }

        // ==============================
        // RESPONSE
        // ==============================

        return res.status(200).json({

            success: true,

            message: "Google login successful",

            user: {

                _id: user._id,

                email: user.email,

                googleId: user.googleId,

                authProvider: user.authProvider,

                isVerified: user.isVerified

            }

        });

    }

    catch (error) {

        console.log(
            "Google Login Error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = googleLogin;