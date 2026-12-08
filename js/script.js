// ===== MEDIA DRAWER (Screens, Games, Music only) =====
const dialog = document.querySelector(".media-dialog");

if (dialog) {
    let films = {};

    const source = document.querySelector("main").dataset.source;

    fetch(source)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            films = data;
        });

    for (const button of document.querySelectorAll(".open-dialog")) {
        button.addEventListener("click", function () {
            const li = button.closest("li");
            const id = li.dataset.id;
            const film = films[id];

            dialog.querySelector(".dialog-stage").textContent = film.stage;
            dialog.querySelector("#dialog-title").textContent = film.title;
            dialog.querySelector(".dialog-by").textContent = film.by;
            dialog.querySelector(".dialog-year").textContent = film.year;
            dialog.querySelector(".dialog-watched").textContent = film.watched;
            dialog.querySelector(".dialog-rating").textContent = film.rating;
            dialog.querySelector(".dialog-note").textContent = film.note;

            const link = dialog.querySelector(".dialog-link");
            if (film.link === "") {
                link.hidden = true;
            } else {
                link.href = film.link;
                link.hidden = false;
            }

            dialog.showModal();
        });
    }

    document.querySelector(".dialog-close").addEventListener("click", function () {
        dialog.close();
    });

    // Based on "Light-Dismiss a Dialog", Chrome for Developers:
    // https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/light-dismiss-a-dialog
    dialog.addEventListener("click", function (event) {
        // Clicking the backdrop reports the dialog itself as the target.
        // Clicking anything inside the dialog reports that child instead.
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

// ===== RECOMMEND FORM (all pages) =====
const form = document.querySelector(".recommend-form");
const form_status = document.querySelector(".form-status");

if (form) {
    const thanks_dialog = document.querySelector(".thanks-dialog");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        })
            .then(function (response) {
                if (response.ok) {
                    form.reset();
                    form_status.textContent = "";
                    thanks_dialog.showModal();
                } else {
                    form_status.textContent = "Something went wrong. Try again.";
                }
            })
            .catch(function () {
                form_status.textContent = "Couldn't send. Check your connection and try again.";
            });
    });

    document.querySelector(".thanks-close").addEventListener("click", function () {
        thanks_dialog.close();
    });
}