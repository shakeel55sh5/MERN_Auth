const bcrypt = require('bcryptjs')
const User = require('../model/user')

exports.getSignup = (req,res,next) => {
    res.render("auth/signup")
}

// check two things one async function and second is before saving check 
exports.postSignup = async (req,res,next) => {
    console.log(req.body)
    const { name, email, password , userType} = req.body
    
    bcrypt.hash(password, 12).then((hashedPassword) => {
        console.log('hashed password', hashedPassword)
        const user = new User({
            name,
            email,
            userType,
            password: hashedPassword
        })
        return user.save()
    }).catch((err) =>{
        console.log('error hashing password', err)
    })
    res.render("auth/login")
}