// ================= TRIP TYPE =================

const tripTabs = document.querySelectorAll(".trip-tab");

tripTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tripTabs.forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

    });

});


// ================= SWAP FROM / TO =================

const swapButton = document.querySelector(".swap-btn");

swapButton.addEventListener("click", () => {

    const inputs =
        document.querySelectorAll(
            '.search-field input[type="text"]'
        );

    const from = inputs[0].value;

    inputs[0].value = inputs[1].value;

    inputs[1].value = from;

});


// ================= FAVORITES =================

const hearts =
    document.querySelectorAll(".heart-btn");

hearts.forEach(heart => {

    heart.addEventListener("click", () => {

        const icon =
            heart.querySelector("i");

        icon.classList.toggle("fa-regular");

        icon.classList.toggle("fa-solid");

    });

});