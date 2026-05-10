// core modules
const express = require('express')
const session = require('express-session')

// db modules
const mongoose = require('mongoose')
const MongoStore = require('connect-mongo').default;

// local modules
const User = require('./model/user')
const { authRouter } = require('./router/authRouter')

// app 
const app = express()

// db url
const dbURL = 'mongodb://localhost:27017/myAuthDB'

// db connection 
mongoose.connect(dbURL).then(()=>{
    console.log('connected to database')
    app.listen(3000,()=> console.log(`your server is running on http://localhost:3000`))

}).catch((err) => {
    console.log('error connecting to database', err)
})
// view engine
app.set('view engine','ejs')
app.set('views' ,'views')
app.use(express.urlencoded())

// session middleware
app.use(session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: dbURL,
        collectionName: 'sessions'
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}))


// routes
app.use((req,res,next) => {
    res.locals.isAuthenticated = req.session.isAuthenticated;
    res.locals.user = req.session.user || null ;
    next()
})
app.use(authRouter)

app.get("/", (req,res,next) => {
    res.render("public/index")
})

