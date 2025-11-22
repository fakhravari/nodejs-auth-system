const toastHTML = require("../utils/toast");

exports.getLogin = (req, res) => {
  const errorMsg = req.flash("error");
  const successMsg = req.flash("success");

  let toast = "";
  if (successMsg.length > 0) toast = toastHTML("success", successMsg);
  else if (errorMsg.length > 0) toast = toastHTML("error", errorMsg);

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
              <h3 class="text-center mb-4">ورود</h3>

              <form method="POST">
                <div class="mb-3">
                  <label class="form-label">ایمیل</label>
                  <input name="email" class="form-control">
                </div>

                <div class="mb-3">
                  <label class="form-label">رمز عبور</label>
                  <input type="password" name="password" class="form-control">
                </div>

                <button class="btn btn-success w-100">ورود</button>
              </form>

              <p class="text-center mt-3">
                حساب ندارید؟ <a href="/auth/signup">ثبت‌نام</a>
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
