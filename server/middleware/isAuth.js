import jwt from "jsonwebtoken"


const isAuth = (req, res, next) => {
    try {
        const { token } = req.cookies
        if (!token) {
            return res.status(401).json({ message: "Token is not found" })
        }
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
        if (!verifyToken) {
            return res.status(401).json({ message: "user doesn't have valid token" })
        }
        req.userId = verifyToken.userID
        next()
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Invalid or expired token" })
        }
        return res.status(500).json({ message: `is auth error ${error}` })
    }
}
export default isAuth