const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const roleText = document.querySelector(".role-text");
const roles = ["Full Stack Developer", "Java Developer", "Software Engineer", "Web Developer"];
const skillsSection = document.querySelector("#skills");
const skillCards = document.querySelectorAll(".skill-card[data-percent]");
const contactForm = document.querySelector(".contact-form");

let roleIndex = 0;
let letterIndex = 0;
let isDeleting = false;

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuBtn.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuBtn.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
    }
});

function typeRole() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    roleText.textContent = currentRole.substring(0, letterIndex);

    if (!isDeleting && letterIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeRole, 1200);
        return;
    }

    if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, isDeleting ? 55 : 95);
}

typeRole();

function animateSkillCard(card) {
    const target = Number(card.dataset.percent);
    const percentText = card.querySelector(".skill-percent");

    card.classList.remove("skills-animate");
    card.style.setProperty("--skill-value", "0%");
    percentText.textContent = "0%";

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            card.style.setProperty("--skill-value", `${target}%`);
            card.classList.add("skills-animate");
        });
    });

    const duration = 1150;
    const startTime = performance.now();

    function count(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        percentText.textContent = `${Math.round(target * eased)}%`;

        if (progress < 1) {
            requestAnimationFrame(count);
        }
    }

    requestAnimationFrame(count);
}

function resetSkillCard(card) {
    const percentText = card.querySelector(".skill-percent");

    card.classList.remove("skills-animate");
    card.style.setProperty("--skill-value", "0%");
    percentText.textContent = "0%";
}

if (skillsSection && skillCards.length) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                skillCards.forEach((card, index) => {
                    setTimeout(() => animateSkillCard(card), index * 55);
                });
            } else {
                skillCards.forEach(resetSkillCard);
            }
        });
    }, {
        threshold: 0.35
    });

    skillObserver.observe(skillsSection);
}

if (contactForm) {
    const formMessage = contactForm.querySelector(".form-message");
    const submitButton = contactForm.querySelector("button[type='submit']");

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);

        formMessage.textContent = "Sending your message...";
        formMessage.className = "form-message";
        submitButton.disabled = true;

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            contactForm.reset();
            formMessage.textContent = "Thank you! Your message has been sent successfully.";
            formMessage.classList.add("success");
        } catch (error) {
            formMessage.textContent = "Sorry, the message could not be sent. Please try again.";
            formMessage.classList.add("error");
        } finally {
            submitButton.disabled = false;
        }
    });
}
