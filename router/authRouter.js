const express = require('express')
const authRouter = express.Router()
const authController = require('../controllers/authController')

const {isLoggedIn , isAdmin} = require('../middleware/is-auth')

authRouter.get("/signup",authController.getSignup)
authRouter.post("/signup",authController.postSignup)
authRouter.get("/login",authController.getLogin)
authRouter.post("/login", authController.postLogin)
authRouter.get("/congratulation", isLoggedIn, (req,res,next) => {
    res.render("success/congratulation",{
        userName: req.session.user.name
    })
})
authRouter.get("/dashboard", isLoggedIn, isAdmin, (req,res,next) => {
    res.render("protected/dashboard")
})
authRouter.post("/logout", authController.postLogout)

exports.authRouter = authRouter