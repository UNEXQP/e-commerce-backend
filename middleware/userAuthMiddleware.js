import User from "../models/user.js";
import bcrypt, { hash } from "bcrypt"
import jwt from "jsonwebtoken"



export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" })
    }

    const userExist = await User.findOne({ email })
    if (userExist) {
      return res.status(409).json({ message: "User already exists" })
    }

    const newUser = new User({ name, email, password })
    await newUser.save()

    const token = jwt.sign(
      { id: newUser._id },
      process.env.JWT_SECRET_TOKEN,
      { expiresIn: "1h" }
    )

    return res.status(201).json({
      message: "User registered successfully",
      token
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "Server error" })
  }
}


export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: "parameter missing" })
        }

        const checkUserExist = await User.findOne({ email }).select("+password")
        if (!checkUserExist) {
            return res.status(500).json({ message: "user not found sorry" })
        }

        const isMatch = bcrypt.compare(password, checkUserExist.password)

        if (!isMatch) {
            return res.status(500).json({ message: "password incorrect" })
        }

        const token = jwt.sign(
            { id: checkUserExist._id, },
            process.env.MONGO_URI,
            { expiresIn: "1hr" }
        )

        return res.status(200).json({ message: "logged in successfully", token })
    } catch (error) {
        console.error(error);
    }
}