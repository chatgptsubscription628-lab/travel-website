// ===== Booking Function =====
function bookTrip() {
    alert("Your trip has been booked successfully");
    return false;
}

// ===== Login Function (With Username Display) =====
function loginUser() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    // Hard-coded credentials
    if (username === "admin" && password === "12345") {
        alert("Login successful");

        // Store username in localStorage
        localStorage.setItem("loggedInUser", username);

        // Show username and logout button
        displayUser();

        // Hide login form
        document.getElementById("loginForm").style.display = "none";

    } else {
        alert("Invalid username or password");
    }
    return false;
}

// ===== Display Logged-in User =====
function displayUser() {
    let user = localStorage.getItem("loggedInUser");
    if (user) {
        document.getElementById("userDisplay").textContent = "Hello, " + user;
        document.getElementById("logoutBtn").style.display = "inline-block";
    }
}

// ===== Logout Function =====
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out");

    // Reload page to show login form
    location.reload();
}

// ===== Auto Display User if already logged in =====
window.onload = function() {
    displayUser();
};