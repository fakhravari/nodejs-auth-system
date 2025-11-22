const User = require("../models/User");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const toastHTML = require("../utils/toast");

exports.getSignup = (req, res) => {
  const errorMsg = req.flash("error");
  const toast = toastHTML("error", errorMsg);

  res.send(`
    <html dir="rtl">
    <head>
      <meta charset="UTF-8"/>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">

      ${toast}

      <div class="container mt-5">
        <div class="row justify-content-center">
          <div class="col-md-4">

            <div class="card shadow p-4">
              <h3 class="text-center mb-4">ثبت‌نام</h3>

              <form method="POST">
                <div class="mb-3">
                  <label class="form-label">نام کامل</label>
                  <input name="name" class="form-control">
                </div>

                <div class="mb-3">
                  <label class="form-label">ایمیل</label>
                  <input name="email" class="form-control">
                </div>

                <div class="mb-3">
                  <label class="form-label">رمز عبور</label>
                  <input type="password" name="password" class="form-control">
                </div>

                <button class="btn btn-primary w-100">ثبت‌نام</button>
              </form>

              <p class="text-center mt-3">
                حساب دارید؟ <a href="/auth/login">ورود</a>
              </p>
            </div>

          </div>
        </div>
      </div>

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
  `);
};

exports.postSignup = async (req, res) => {
  const { name, email, password } = req.body;

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/auth/signup");
  }

  const exists = await User.findOne({ email });
  if (exists) {
    req.flash("error", "این ایمیل قبلاً ثبت شده است");
    return res.redirect("/auth/signup");
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });

  req.flash("success", "ثبت‌نام با موفقیت انجام شد");
  res.redirect("/auth/login");
};
