const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');

// Usuario demo (puedes moverlo luego a DB)
const users = [
  {
    id: 1,
    username: 'admin',
    password: bcrypt.hashSync('1234', 10)
  }
];

passport.use(new LocalStrategy(
  function(username, password, done) {
    const user = users.find(u => u.username === username);

    if (!user) return done(null, false);

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return done(null, false);

    return done(null, user);
  }
));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  const user = users.find(u => u.id === id);
  done(null, user);
});

module.exports = passport;
