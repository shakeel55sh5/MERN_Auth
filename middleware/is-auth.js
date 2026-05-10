// Middleware to check if user is authenticated 
exports.isLoggedIn = (req,res,next) => {
    if(!req.session.isAuthenticated){
        return res.redirect("/login")
    }
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate")
    res.setHeader("Pragma", "no-cache")
    res.setHeader("Expires", "0")
    next()
}

// Middleware to check if user is admin
exports.isAdmin = (req,res,next) => {
    if(!req.session.user || req.session.user.userType !== "admin"){
        return res.send("Only admin can access this page")
    }
    next()
}