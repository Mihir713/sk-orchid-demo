/* Admin login — simple auth */
(function() {
  const CREDS = { email: "admin@ambreens.com", password: "admin123" }
  if (sessionStorage.getItem("aa_logged_in") === "true") { window.location.replace("dashboard.html"); return }

  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault()
    const email = document.getElementById("email").value.trim()
    const password = document.getElementById("password").value.trim()
    if (!email || !password) { document.getElementById("loginError").style.display = "block"; return }
    if (email === CREDS.email && password === CREDS.password) {
      sessionStorage.setItem("aa_logged_in", "true")
      sessionStorage.setItem("aa_user", email)
      window.location.replace("dashboard.html")
    } else {
      document.getElementById("loginError").style.display = "block"
    }
  })
})()