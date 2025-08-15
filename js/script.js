document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("username").value.trim();

    if (name) {
        // Show custom alert
        let alertContainer = document.getElementById("alert-container");
        alertContainer.innerHTML = `<div class="custom-alert show">Welcome ${name} to my portfolio!</div>`;

        // Change hero title
        document.getElementById("heroTitle").textContent = `Hi ${name}, Welcome to My Portfolio`;

        // Remove alert after 3 seconds with fade-out
        setTimeout(() => {
            const alert = alertContainer.querySelector(".custom-alert");
            if (alert) {
                alert.classList.remove("show"); // fade out
                setTimeout(() => {
                    alertContainer.innerHTML = "";
                }, 400); // sesuai transition di CSS
            }
        }, 3000);

        // Reset the form
        document.getElementById("contactForm").reset();
    }
});
