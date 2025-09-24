// Simple Login Validation
function validateLogin() {
    let custId = document.getElementById("custId").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    // Example: only allow demo user
    if (custId === "sbiuser" && password === "12345") {
        return true; // allow form submit
    } else {
        errorMsg.innerHTML = "Invalid Customer ID or Password!";
        return false; // stop form submit
    }
}
