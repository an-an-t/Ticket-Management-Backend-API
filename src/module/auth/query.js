import { pool } from "../../db/db.js"

const newUser = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)"
const findUserByEmail = "SELECT * FROM users WHERE email = ?"



export const userRegister = async (uinfo) => {
    const [info] = await pool.query(newUser, uinfo)
    return info
}

export const emailExists = async (email) => {
    const [info] = await pool.query(findUserByEmail, [email])
    return info
}
