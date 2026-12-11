document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", e => {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Menu filter
  const filters = document.querySelectorAll(".filter");
  const groups = document.querySelectorAll(".menu-group");
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      groups.forEach(g => { g.hidden = !(f === "all" || g.dataset.category === f); });
    });
  });

  // Reservation form
  const form = document.getElementById("reserveForm");
  if (form) {
    const msg = document.getElementById("formMsg");
    const dateInput = document.getElementById("date");
    dateInput.min = new Date().toISOString().split("T")[0];
    form.addEventListener("submit", e => {
      e.preventDefault();
      msg.className = "form-msg";
      if (!form.checkValidity()) {
        msg.classList.add("error");
        msg.textContent = "Please fill in all required fields with valid details.";
        form.reportValidity();
        return;
      }
      const d = new FormData(form);
      msg.classList.add("ok");
      msg.textContent = `Thank you, ${d.get("name")}! We received your request for ${d.get("guests")} guest(s) on ${d.get("date")} at ${d.get("time")}.`;
      form.reset();
    });
  }
});
