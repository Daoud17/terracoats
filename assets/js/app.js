const menuBtn = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    mobileMenu.classList.toggle("active");
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 991) {
        menuBtn.classList.remove("active");
        mobileMenu.classList.remove("active");
    }
});



/* =========================
   Animated Counters
========================= */

const counters = document.querySelectorAll(".counter");
const numbersSection = document.querySelector(".numbers-section");

let countersStarted = false;

function startCounters() {
    counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(target * easedProgress);

            counter.textContent = `${currentValue}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = `${target}${suffix}`;
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

if (numbersSection) {
    const numbersObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.3
        }
    );

    numbersObserver.observe(numbersSection);
}

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    if (!form || !successMessage) {
        return;
    }

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    function showError(input, text) {
        const errorElement = input
            .closest(".form-group")
            .querySelector(".error");

        errorElement.textContent = text;
        input.classList.add("input-error");
    }

    function clearError(input) {
        const errorElement = input
            .closest(".form-group")
            .querySelector(".error");

        errorElement.textContent = "";
        input.classList.remove("input-error");
    }

    function clearAllErrors() {
        [firstName, lastName, phone, email, message].forEach(clearError);
    }

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        clearAllErrors();
        successMessage.style.display = "none";

        let isValid = true;

        if (firstName.value.trim().length < 2) {
            showError(firstName, "Please enter your first name.");
            isValid = false;
        }

        if (lastName.value.trim().length < 2) {
            showError(lastName, "Please enter your last name.");
            isValid = false;
        }

        const cleanedPhone = phone.value.replace(/[\s\-()]/g, "");

        const lebanesePhoneRegex =
            /^(?:\+961|961|0)?(?:3\d{6}|7[0168]\d{6}|81\d{6})$/;

        if (!lebanesePhoneRegex.test(cleanedPhone)) {
            showError(phone, "Please enter a valid Lebanese phone number.");
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value.trim())) {
            showError(email, "Please enter a valid email address.");
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            showError(message, "Your message must contain at least 10 characters.");
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        form.reset();

        successMessage.textContent =
            "Your message has been submitted successfully.";

        successMessage.style.display = "inline-block";
    });

});