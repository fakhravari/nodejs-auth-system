const express = require("express");
const router = express.Router();

// صفحه اصلی
router.get("/", (req, res) => {
  const user = req.user;

  res.send(`
    <html dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>

    <body class="bg-light">

      <!-- Navbar -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
          <a class="navbar-brand" href="/">NodeAuth</a>

          <div>
            ${
              user
                ? `<a href="/dashboard" class="btn btn-light me-2">داشبورد</a>
                   <a href="/auth/logout" class="btn btn-danger">خروج</a>`
                : `<a href="/auth/login" class="btn btn-light me-2">ورود</a>
                   <a href="/auth/signup" class="btn btn-warning">ثبت‌نام</a>`
            }
          </div>
        </div>
      </nav>


      <!-- Main Content -->
      <div class="container mt-5">
        <div class="row justify-content-center">
          <div class="col-md-6">

            <div class="card shadow p-5 text-center">

              <h2 class="mb-4">به سیستم احراز هویت خوش آمدید</h2>
              
              <p class="text-muted mb-4">
                این یک سیستم ورود/ثبت‌نام کامل با ExpressJS، Passport و MongoDB است.
              </p>

              ${
                user
                  ? `
                    <h5 class="mb-3">سلام ${user.name} 👋</h5>
                    <a href="/dashboard" class="btn btn-primary w-100 mb-2">ورود به داشبورد</a>
                    <a href="/auth/logout" class="btn btn-danger w-100">خروج</a>
                    `
                  : `
                    <a href="/auth/login" class="btn btn-success w-100 mb-2">ورود</a>
                    <a href="/auth/signup" class="btn btn-warning w-100">ثبت‌نام</a>
                    `
              }

            </div>

          </div>
        </div>
      </div>

    </body>
    </html>
  `);
});

// صفحه داشبورد (محافظت‌شده)
router.get("/dashboard", isLoggedIn, (req, res) => {
  res.send(`
    <html dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">

      <div class="container mt-5">
        <div class="row justify-content-center">
          <div class="col-md-5">

            <div class="card shadow p-4 text-center">
              <h3>سلام ${req.user.name} 👋</h3>
              <p class="mt-3">به داشبورد خوش آمدید.</p>

              <a href="/auth/logout" class="btn btn-danger w-100 mt-3">خروج</a>
            </div>

          </div>
        </div>
      </div>

    </body>
    </html>
  `);
});

// Middleware محافظت مسیر
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/auth/login");
}

module.exports = router;
