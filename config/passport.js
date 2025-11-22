const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

module.exports = function (passport) {
  // LOGIN STRATEGY
  passport.use(
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: "ایمیل پیدا نشد" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
          return done(null, false, { message: "رمز عبور اشتباه است" });

        return done(null, user);
      }
    )
  );

  // ذخیره در سشن
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  // بازیابی از سشن
  passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
  });
};
