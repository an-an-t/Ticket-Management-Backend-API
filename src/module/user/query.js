import { pool } from "../../db/db.js"

const updateInfo = "UPDATE users SET name = ?, email = ? WHERE id = ?"
const updatePass = "UPDATE users SET password = ? WHERE id = ?"
const deltUser = "DELETE FROM users WHERE id = ?"
const allUser = "SELECT * FROM users limit ? offset ?"
const findUserByEmail = "SELECT * FROM users WHERE email = ?"



export const updateUserInfo = async (uDetail) => {
    const [data] = await pool.query(updateInfo,uDetail)
    return data
}

export const updatePassword = async (uPass) => {
    const [data] = await pool.query(updatePass,uPass)
    return data
}

export const deleteUser = async (del) => {
    const [data] = await pool.query(deltUser,del)
    return data
}

export const getAllUser = async (limit, offset) => {
    const [data] = await pool.query(allUser,[limit,offset])
    return data
}


export const emailExists = async (email) => {
    const [info] = await pool.query(findUserByEmail, [email])
    return info
}