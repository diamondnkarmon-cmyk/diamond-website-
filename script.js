/* ==== PHOTO MODAL (Home Page) ==== */

// Get elements
const myPhoto = document.getElementById("myPhoto");
const photoModal = document.getElementById("photoModal");
const closePhotoModal = document.getElementById("closePhotoModal");

// Open modal when clicking photo
if (myPhoto) {
    myPhoto.addEventListener("click", () => {
        photoModal.style.display = "flex";
    });
}

// Close modal when clicking X
if (closePhotoModal) {
    closePhotoModal.addEventListener("click", () => {
        photoModal.style.display = "none";
    });
}



/* ==== CONTACT FORM CONFIRMATION MODAL ==== */

const contactForm = document.getElementById("contactForm");
const confirmModal = document.getElementById("confirmModal");
const confirmBtn = document.getElementById("confirmBtn");
const cancelBtn = document.getElementById("cancelBtn");

// When the form is submitted, show the modal instead of sending
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); 
        confirmModal.style.display = "flex";
    });
}

// When user confirms submission
if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
        confirmModal.style.display = "none";
        alert("Form submitted successfully! ✅");

        // If you want the form to really submit:
        // contactForm.submit();
    });
}

// If user cancels
if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
        confirmModal.style.display = "none";
    });
}



/* ==== CLOSE MODALS WHEN CLICKING OUTSIDE ==== */

window.addEventListener("click", (event) => {
    if (event.target === photoModal) {
        photoModal.style.display = "none";
    }
    if (event.target === confirmModal) {
        confirmModal.style.display = "none";
    }
});
