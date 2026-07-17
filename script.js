const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navLinks = navigation.querySelectorAll("a");

const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 24);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.classList.toggle("active", !isOpen);
  navigation.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.classList.remove("active");
  navigation.classList.remove("open");
  document.body.classList.remove("menu-open");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -42px" });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
  revealObserver.observe(element);
});

document.querySelectorAll(".accordion details").forEach(detail => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;
    document.querySelectorAll(".accordion details[open]").forEach(other => {
      if (other !== detail) other.removeAttribute("open");
    });
  });
});

const form = document.getElementById("booking-form");
const status = form.querySelector(".form-status");

form.addEventListener("submit", event => {
  event.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = "Please complete the required fields.";
    form.reportValidity();
    return;
  }

  const name = form.elements.name.value.trim();
  status.textContent = `Thank you${name ? `, ${name}` : ""}. Your session inquiry has been received.`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();