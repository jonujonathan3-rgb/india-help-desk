
const searchInput = document.getElementById("searchInput");

const cards = document.querySelectorAll(".service-card");

const filterButtons = document.querySelectorAll(".filter-btn");

const resultCount = document.getElementById("resultCount");

const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "All";

// Main filtering function

function filterServices() {

    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    cards.forEach(card => {

        const cardText = card.textContent.toLowerCase();

        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    resultCount.textContent =
        `Showing ${visibleCount} services`;

    emptyMessage.hidden = visibleCount !== 0;
}

// Search event

searchInput.addEventListener("input", filterServices);

// Category button events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterServices();

    });

});

// Initial display

filterServices();

const resetButton = document.getElementById("resetSearch");

resetButton.addEventListener("click", () => {
    searchInput.value = "";
    selectedCategory = "All";

    filterButtons.forEach(button => {
        button.classList.remove("active");
    });

    document.querySelector('[data-category="All"]')
        .classList.add("active");

    filterServices();
});
