import { body , validationResult } from "express-validator"

const userRegisterValidation = [
    body("name").notEmpty().withMessage("Name is required").isLength({min:3}).withMessage("Name must be at least 3 characters long"),
    body("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    body("password").notEmpty().withMessage("Password is required").isLength({min:6}).withMessage("Password must be at least 6 characters long")
    .isStrongPassword().withMessage("Password must contain at least one uppercase letter, one lowercase letter, and one number")
]

export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}


export { userRegisterValidation };