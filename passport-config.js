const passport = require('passport')
const localStrategy = require('passport-local').Strategy
const bcrypt = require('bcrypt')

function initializePassport(passport, getUserByEmail, getUserById) {
    const authenticateUser = async (email, password, done) => {
        const user = await getUserByEmail(email)
        if(user === null){
            return done(null,false, {message: 'no user found with that email'}) //parameters are error, user(true or false), message for error
        }
        try {
            if(await bcrypt.compare(password, user.password)) {
                return done(null, user, {message: 'success!!!'})
            } else {
                return done(null, false, {message: 'wrong password'})
            }
        }catch(e) {
            return done(e)
        }
    }
    passport.use(new localStrategy({ usernameField: 'email'}, authenticateUser))
    // serializes user as a single id
    passport.serializeUser((user, done) => done(null, user.id))
    passport.deserializeUser((id,done) => {
        done(null, getUserById(id))
    })
}

module.exports = initializePassport;