import express from "express"
import { createUser, getUser, updateUser, deleteUser, validateUser } from "../controller/userController.js"

const router = express.Router()

router.post("/", validateUser, createUser)
router.get("/", getUser)
router.patch("/:id", updateUser)
router.delete("/:id", deleteUser)


export default router