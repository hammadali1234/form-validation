var fields = [
  "firstName",
  "lastName",
  "phone",
  "age",
  "nationality",
  "gender",
  "email",
  "password",
  "address",
];

// ===== REAL-TIME ERROR REMOVE ON INPUT =====
fields.forEach(function (id) {
  var el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", function () {
      removeError(id);
    });
    el.addEventListener("change", function () {
      removeError(id);
    });
  }
});

// ===== SHOW ERROR =====
function showError(id) {
  var input = document.getElementById(id);
  var msg = document.getElementById("err-" + id);
  if (input) input.classList.add("input-error");
  if (msg) msg.classList.add("visible");
}

// ===== REMOVE ERROR =====
function removeError(id) {
  var input = document.getElementById(id);
  var msg = document.getElementById("err-" + id);
  if (input) input.classList.remove("input-error");
  if (msg) msg.classList.remove("visible");
}

// ===== MAIN SIGNUP FUNCTION =====
function handleSignup() {
  var isValid = true;

  // Validate every field
  fields.forEach(function (id) {
    var el = document.getElementById(id);
    var value = el ? el.value.trim() : "";

    if (value === "" || value === null || value === undefined) {
      showError(id);
      isValid = false;
    } else {
      removeError(id);
    }
  });

  // Agar koi field empty hai to rok do
  if (!isValid) {
    return;
  }

  // ===== DATA OBJECT BANANA =====
  var userData = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    age: document.getElementById("age").value.trim(),
    nationality: document.getElementById("nationality").value.trim(),
    gender: document.getElementById("gender").value,
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
    address: document.getElementById("address").value.trim(),
  };

  // Console mein data dikhana
  console.log("User Data Object:", userData);

  // ===== DASHBOARD PAGE KHOLO =====
  openDashboard(userData);
}

// ===== DASHBOARD OPEN KARNA =====
function openDashboard(data) {
  // Naya page HTML
  var dashboardHTML =
    "<!DOCTYPE html>" +
    "<html lang='en'>" +
    "<head>" +
    "<meta charset='UTF-8'/>" +
    "<meta name='viewport' content='width=device-width, initial-scale=1.0'/>" +
    "<title>Dashboard</title>" +
    "<link href='https://fonts.googleapis.com/css2?family=Rajdhani:wght@700&display=swap' rel='stylesheet'/>" +
    "<style>" +
    "* { box-sizing: border-box; margin: 0; padding: 0; }" +
    "body {" +
    "  background-color: #0d0d0d;" +
    "  min-height: 100vh;" +
    "  display: flex;" +
    "  align-items: center;" +
    "  justify-content: center;" +
    "  font-family: 'Rajdhani', sans-serif;" +
    "}" +
    ".box {" +
    "  background: #161616;" +
    "  border: 1px solid #2a2a2a;" +
    "  border-radius: 16px;" +
    "  padding: 60px 80px;" +
    "  text-align: center;" +
    "  box-shadow: 0 8px 40px rgba(0,0,0,0.7), 0 2px 8px rgba(0,0,0,0.5);" +
    "}" +
    "h1 {" +
    "  font-size: 48px;" +
    "  font-weight: 700;" +
    "  color: #e8e8e8;" +
    "  letter-spacing: 8px;" +
    "  text-transform: uppercase;" +
    "}" +
    "</style>" +
    "</head>" +
    "<body>" +
    "<div class='box'>" +
    "<h1>Dashboard</h1>" +
    "</div>" +
    "</body>" +
    "</html>";

  // Naya window/tab mein kholo
  var newTab = window.open("", "_blank");
  if (newTab) {
    newTab.document.open();
    newTab.document.write(dashboardHTML);
    newTab.document.close();
  } else {
    // Agar popup block ho tab current page replace karo
    document.open();
    document.write(dashboardHTML);
    document.close();
  }
}
