const bcrypt = require("bcryptjs");
const User = require("./usermodel");

const register = async (req, res) => {

    try {

        // ==========================================
        // GET DATA
        // ==========================================

        const {
            email,
            password
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message:
                    "Email and password are required"

            });

        }


        // ==========================================
        // CHECK EXISTING USER
        // ==========================================

        const existingUser =
            await User.findOne({ email });


        if (existingUser) {

            return res.status(400).json({

                success: false,

                message:
                    "User already exists"

            });

        }


        // ==========================================
        // HASH PASSWORD
        // ==========================================

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        // ==========================================
        // CREATE USER
        // ==========================================

        const user = await User.create({

            email,

            password:
                hashedPassword,

            authProvider:
                "local",

            isVerified:
                true

        });


        // ==========================================
        // SUCCESS RESPONSE
        // ==========================================

        res.status(201).json({

            success: true,

            message:
                "Registration successful",

            user: {

                _id:
                    user._id,

                email:
                    user.email,

                authProvider:
                    user.authProvider,

                isVerified:
                    user.isVerified

            }

        });

    }

    catch (err) {

        console.log(
            "Register Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};


module.exports = register;