// REACH Lab: mobile menu and contact form. No animation, by design.
(() => {
  const head = document.querySelector(".site-head");
  const menuButton = document.querySelector(".menu-btn");

  if (head && menuButton) {
    const setMenu = (open) => {
      menuButton.setAttribute("aria-expanded", String(open));
      head.classList.toggle("is-open", open);
    };
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && head.classList.contains("is-open")) {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;

  // The form posts to the Cloudflare Pages Function at /api/contact, which
  // only runs on Cloudflare: the live domain and the branch previews such as
  // new-site.reachequitylab.pages.dev. Anywhere else (a local file, the
  // artifact preview) it says so instead of failing with a network error.
  const LIVE_HOSTS = ["reachequitylab.com", "www.reachequitylab.com", "reachequitylab.pages.dev"];
  const host = window.location.hostname;
  const isLive = LIVE_HOSTS.includes(host) || host.endsWith(".reachequitylab.pages.dev");
  const status = document.getElementById("form-status");
  const submit = form.querySelector('button[type="submit"]');
  const FIELDS = ["name", "email", "subject", "message"];

  const setStatus = (text, state) => {
    status.textContent = text;
    status.dataset.state = state;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const payload = Object.fromEntries(FIELDS.map((key) => [key, form.elements[key].value.trim()]));
    if (FIELDS.some((key) => payload[key] === "")) {
      setStatus("Please fill in every field before sending.", "error");
      return;
    }

    if (!isLive) {
      setStatus("This is a preview, so nothing was sent. On reachequitylab.com this form emails the lab.", "info");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending";
    setStatus("", "info");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Contact endpoint returned ${response.status}`);
      form.reset();
      setStatus("Thank you. Your message has been sent.", "ok");
    } catch (error) {
      console.error("Contact form submission failed", error);
      setStatus("Your message did not send. Please try again, or email reachequitylab@gmail.com.", "error");
    } finally {
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });
})();
