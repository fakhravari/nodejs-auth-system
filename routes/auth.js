const express = require("express");
const router = express.Router();
const passport = require("passport");
const { body } = require("express-validator");

// Controllers
const signupCtrl = require("../controllers/signupController");
const loginCtrl = require("../controllers/loginController");
const logoutCtrl = require("../controllers/logoutController");

/* === Signup === */
router.get("/signup", signupCtrl.getSignup);
router.post(
  "/signup",
  [
    body("email").isEmail().withMessage("ایمیل معتبر نیست"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("رمز باید حداقل ۶ کاراکتر باشد"),
  ],
  signupCtrl.postSignup
);

/* === Login === */
router.get("/login", loginCtrl.getLogin);
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/auth/login",
    failureFlash: true,
  }),
  (req, res) => res.redirect("/dashboard")
);

/* === Logout === */
router.get("/logout", logoutCtrl.logout);

module.exports = router;
