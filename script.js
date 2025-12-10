// Toggle About Info
function toggleAbout() {
    const el = document.getElementById("aboutText");
    el.style.display = (el.style.display === "block") ? "none" : "block";
}

// Display Logged Username
const visitor = sessionStorage.getItem("visitorName") || "User";
document.getElementById("headerTitle").innerText = "WELCOME " + visitor.toUpperCase();

// Logout Button Action
document.getElementById("logoutBtn").addEventListener("click", function () {
    const confirmLogout = confirm("Are you sure you want to logout?");
    
    if (confirmLogout) {
        sessionStorage.removeItem("visitorName");
        window.location.href = "index.html";
    }
});
