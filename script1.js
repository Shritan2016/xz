// Project button clicks
document.getElementById("projects").onclick = function (e) {
    if (e.target.dataset.proj) {
        let box = document.getElementById("projectAlert");
        box.textContent = "You clicked: " + e.target.dataset.proj + " ✅";
        box.classList.remove("d-none");
        setTimeout(() => box.classList.add("d-none"), 3000);
    }
};

// Contact form submission
document.getElementById("contactForm").onsubmit = function (e) {
    e.preventDefault();
    let form = this;

    fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
    })
        .then(res => {
            if (res.ok) {
                document.getElementById("sentOk").classList.remove("d-none");
                form.reset();
            } else {
                document.getElementById("sentFail").classList.remove("d-none");
            }
        });
};
