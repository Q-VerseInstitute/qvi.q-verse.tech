import adventData from "../data/advent-2026.json";

const eventButtons = document.querySelectorAll<HTMLButtonElement>(".event-day");

const details = {
  date: document.querySelector<HTMLElement>("[data-date]"),
  title: document.querySelector<HTMLElement>("[data-title]"),
  subtitle: document.querySelector<HTMLElement>("[data-subtitle]"),
  description: document.querySelector<HTMLElement>("[data-description]"),
  tag: document.querySelector<HTMLElement>("[data-tag]"),
};

eventButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const day = Number(button.dataset.eventDay);
    const event = adventData.events.find((item) => item.day === day);

    if (!event) return;

    eventButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    details.date!.textContent = String(event.day);
    details.title!.textContent = event.title;
    details.subtitle!.textContent = event.subtitle;
    details.description!.textContent = event.description;
    details.tag!.textContent = event.tag;
  });
});