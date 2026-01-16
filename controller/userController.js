import User from "../models/user.js";


export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const newUser = await new User({ name, email, password })
        await newUser.save()
        res.status(200).json({ message: "user has been saved" })
    } catch (error) {
        console.error(error)
    }
}


export const getUser = async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json({ message: "here are your user", users })
    } catch (error) {
        console.error(error)
    }
}


export const updateUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const updatedUser = await User.findByIdAndUpdate(req.params.id,
            { name, email, age }, { new: true }
        )
        res.status(200).json({ message: "user has been updated", updateUser })
    } catch (error) {
        console.error(error)
    }
}

export const deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id)
        if (!deletedUser) {
            return res.status(500).json({ message: "user could not be deleted sorry" })
        }
        res.status(200).json({ message: "user deleted succesfully" })
    } catch (error) {
        console.error(error)
    }
}




export const validateUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ message: "parameter missing" })
        }
        if (!email.includes('@')) {
            return res.status(400).json({ message: "your email is invalid" })
        }
        next()
    } catch (error) {

        console.error(error)
    }
}