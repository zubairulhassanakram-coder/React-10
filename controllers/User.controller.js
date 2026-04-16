import User from "../models/User.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const registerUser = async (req, res) => {
    const { fullName, userEmail, userPassword, confirmPassword } = req.body;
    if (!fullName || !userEmail || !userPassword || !confirmPassword) {
        return res.status(400).json({ message: "All fields are required" })
    }

    try {

        const existingUser = await User.findOne({ userEmail })

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        if (userPassword !== confirmPassword) {
            return res.status(400).json({ message: "Password must be same" });
        }

        const hashPassword =  bcrypt.hashSync(userPassword, 10);

        const newUser = await User.create({
            fullName,
            userEmail,
            userPassword: hashPassword
        })

        if (!newUser) {
            return res.status(500).json({ message: "user is not created" })
        }

        return res.status(201).json({ message: "User created Successfully", newUser });



    } catch (error) {
        console.error("Error registering user:", error);
        return res.status(500).json({ message: "Something went wrong" })
    }
}

const loginUser = async (req, res) => {
    const { userEmail, userPassword } = req.body;
    if (!userEmail || !userPassword) {
        return res.status(400).json({ message: "All fields are required" })
    }

    try {

        const existingUser = await User.findOne({ userEmail });
        if (!existingUser) {
            return res.status(400).json({ message: "user not found" });
        }

        const isPasswordMatch =  bcrypt.compareSync(userPassword, existingUser.userPassword)
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid email or password"
             })
        }

        const token = jwt.sign({ userId: existingUser._id },
             process.env.JWT_SECRET,
             { expiresIn: "7d" }
            )

            res.cookie(`${existingUser.role}Token`, token, { 
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000})

        return res.status(200).json({ message: "Login successful", token })
    } catch (error) {
        console.error("Error logging in user:", error);
        return res.status(500).json({ message: "Something went wrong" })
    }
}

const getMe = async (req, res) => {
    const userId = req.user.userId;
    const checkUser = await User.findById(userId).select("-userPassword -__v")
    if (!checkUser) {
        return res.status(400).json({ message: "User not found" })
    }

    return res.status(200).json({ message: "User found", checkUser })
}

const logoutUser = async (req, res) => {
    try {
        const userRole = req.user.role || "user";
        
        res.clearCookie(`${userRole}Token`, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.error("Error logging out user:", error);
        return res.status(500).json({ message: "Something went wrong" })
    }
}

export { registerUser, loginUser, getMe, logoutUser }