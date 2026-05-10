const bcrypt = require('bcryptjs')
const User = require('../model/user')

exports.getSignup = (req,res,next) => {
    res.render("auth/signup")
}

// check two things one async function and second is before saving check 
exports.postSignup = async (req,res,next) => {
    console.log(req.body)
    const { name, email, password , userType} = req.body
    // 1 check if user already existes
    try {
        const existingUser = await User.findOne({email: email})
        if(existingUser){
            return res.render("auth/signup", {errorMessage: "User already existes"})
    }

    // 2 hash the password

    const hashedPassword = await bcrypt.hash(password,12)
    const user = new User({
        name,
        email,
        userType,
        password: hashedPassword,
    })
    await user.save()
    // 3 only after saving the user we will render the login page
    return res.render("auth/login")
}catch(err) {
    console.log('error in signup', err)
    res.redirect("/signup")
}
}

exports.getLogin = (req,res,next) => {
    res.render("auth/login")
}

exports.postLogin = async (req,res,next) => {
    console.log(req.body)
    const {email,password} = req.body
    try {
        const user = await User.findOne({email: email})
        if(!user){
            return res.render("auth/login", {errorMessage: "Invalid email or password"})
        }else {
            const isMatch = await bcrypt.compare(password, user.password)
            if(!isMatch){
                    return res.render("auth/login", {errorMessage: "Invalid email or password"})
                }else {
                    req.session.user = user
                    req.session.isAuthenticated = true
                    return res.redirect("/congratulation")
                }
            }}
    catch(err)  {
        console.log('error in login', err)
        res.redirect("/login")
    }
};

exports.postLogout = (req,res,next) => {
    req.session.destroy((err) => {
        if(err){
            console.log('error in logout', err)
            res.redirect("/")
        }
        res.clearCookie("connect.sid")
        res.redirect("/login")
    })
}