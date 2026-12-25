document.addEventListener("DOMContentLoaded", () => {
    showBakeryStatus();
    setupProductFilter();
    setupContactForm();
});

function showBakeryStatus() {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const isOpen = day !== 1 && hour >= 7 && hour < 16;

    const status = document.createElement("p");
    status.setAttribute("aria-live", "polite");
    status.style.marginTop = "0.5rem";
    status.style.fontWeight = "600";

    if (isOpen) {
        status.textContent = "Status: Open now until 4:00 PM today.";
    } else if (day === 1) {
        status.textContent = "Status: Closed today (Mondays). Opens Tuesday at 7:00 AM.";
    } else if (hour < 7) {
        status.textContent = "Status: Closed right now. Opens today at 7:00 AM.";
    } else {
        const nextDay = day === 0 ? "Tuesday" : "tomorrow";
        status.textContent = `Status: Closed for the day. Opens ${nextDay} at 7:00 AM.`;
    }

    footer.appendChild(status);
}

function setupProductFilter() {
    if (!document.title.includes("Products")) return;

    const main = document.querySelector("main");
    const articles = document.querySelectorAll("main article");
    if (!main || articles.length === 0) return;

    const wrapper = document.createElement("section");
    const label = document.createElement("label");
    label.setAttribute("for", "menu-search");
    label.textContent = "Search our menu:";

    const input = document.createElement("input");
    input.type = "search";
    input.id = "menu-search";
    input.placeholder = "Try cardamom, sourdough, or rye...";

    const resultNote = document.createElement("p");
    resultNote.setAttribute("aria-live", "polite");
    resultNote.style.marginTop = "0.5rem";
    resultNote.style.fontSize = "0.95rem";

    wrapper.appendChild(label);
    wrapper.appendChild(input);
    wrapper.appendChild(resultNote);
    main.prepend(wrapper);

    input.addEventListener("input", () => {
        const query = input.value.trim().toLowerCase();
        let visibleCount = 0;

        articles.forEach((article) => {
            const text = article.textContent.toLowerCase();
            const matches = text.includes(query);
            article.style.display = matches ? "" : "none";
            if (matches) visibleCount++;
        });

        if (query === "") {
            resultNote.textContent = "";
        } else {
            resultNote.textContent = `${visibleCount} item${visibleCount === 1 ? "" : "s"} found.`;
        }
    });
}

function setupContactForm() {
    const form = document.querySelector("form");
    if (!form) return;

    const messageField = document.querySelector("#message");
    if (messageField) {
        const counter = document.createElement("p");
        counter.style.fontSize = "0.9rem";
        counter.style.marginTop = "0.25rem";
        counter.textContent = `0 / ${messageField.maxLength} characters`;
        messageField.insertAdjacentElement("afterend", counter);

        messageField.addEventListener("input", () => {
            counter.textContent = `${messageField.value.length} / ${messageField.maxLength} characters`;
        });
    }

    const confirmation = document.createElement("p");
    confirmation.setAttribute("role", "status");
    confirmation.setAttribute("aria-live", "polite");
    confirmation.style.fontWeight = "600";
    confirmation.style.marginTop = "1rem";
    form.insertAdjacentElement("afterend", confirmation);

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#full-name").value.trim();
        const topicSelect = document.querySelector("#topic");
        const topicText = topicSelect.options[topicSelect.selectedIndex].text;
        const quantity = document.querySelector("#quantity").value;

        confirmation.textContent = `Thank you, ${name}! Your "${topicText}" request for ${quantity} has been received. North Star Bakery will follow up shortly.`;
        form.reset();

        if (messageField) {
            const counter = messageField.nextElementSibling;
            if (counter) {
                counter.textContent = `0 / ${messageField.maxLength} characters`;
            }
        }
    });
}
