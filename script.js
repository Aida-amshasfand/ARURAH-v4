document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const menuOverlay = document.getElementById("menuOverlay");
    const enterBtn = document.getElementById("enterBtn");
    const disclaimer = document.getElementById("disclaimer");

    // ENTER
    enterBtn.addEventListener("click", () => {
        disclaimer.style.opacity = "0";
        setTimeout(() => disclaimer.style.display = "none", 800);
    });

    // MENU
    menuToggle.addEventListener("click", () => {
        menuOverlay.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    });

    // CLOSE ON ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuOverlay.classList.contains("active")) {
            menuOverlay.classList.remove("active");
            document.body.classList.remove("menu-open");
        }
    });
});
// ======================================================
// ARCHIVE ACCESS
// ======================================================

const archiveAccessText =
    document.getElementById("archiveAccessText");

// شبیه‌سازی وضعیت لاگین
const loggedIn =
    localStorage.getItem("aururah-logged-in");

if (loggedIn === "true") {

    archiveAccessText.textContent =
        "ENTER THE ARCHIVE →";

} else {

    archiveAccessText.textContent =
        "ARCHIVE ACCESS →";

}

// نمونه تست
document
.getElementById("archiveAccess")
?.addEventListener("click", () => {

    if (localStorage.getItem("aururah-logged-in") === "true") {

        window.location.href = "/archive.html";

    } else {

        // فعلاً برای تست
        localStorage.setItem(
            "aururah-logged-in",
            "true"
        );

        archiveAccessText.textContent =
            "ENTER THE ARCHIVE →";

    }

});