
/* =========================================
   SHOPZONE - HOMEPAGE SEARCH & CART
========================================= */

// 1. GET HTML ELEMENTS

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const cartLink = document.getElementById("cartLink");

const productCards = document.querySelectorAll(".product-card");

const voiceSearchButton =
    document.getElementById("voiceSearchButton");

const searchHistoryDropdown =
    document.getElementById("searchHistoryDropdown");

const SEARCH_HISTORY_KEY = "shopzoneSearchHistory";


// =========================================
// 2. SEARCH HISTORY FUNCTIONS
// =========================================

// Get saved history safely

function getSearchHistory() {

    try {

        const history = JSON.parse(
            localStorage.getItem(SEARCH_HISTORY_KEY) || "[]"
        );

        return Array.isArray(history) ? history : [];

    } catch (error) {

        return [];

    }

}


// Save search history

function saveSearchHistory(searchValue) {

    let history = getSearchHistory();

    // Remove duplicate searches

    history = history.filter(item =>
        item.toLowerCase() !== searchValue.toLowerCase()
    );

    // Add latest search first

    history.unshift(searchValue);

    // Keep latest 10 searches

    history = history.slice(0, 10);

    localStorage.setItem(
        SEARCH_HISTORY_KEY,
        JSON.stringify(history)
    );

}


// Safe HTML text

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// Display search history

function showSearchHistory() {

    if (!searchHistoryDropdown) return;

    const history = getSearchHistory();

    if (history.length === 0) {

        searchHistoryDropdown.classList.remove("show");
        return;

    }

    searchHistoryDropdown.innerHTML = `

        <div class="search-history-title">
            Recent Searches
        </div>

        ${history.map((item, index) => `

            <div class="search-history-item">

                <span
                    class="search-history-text"
                    data-index="${index}">

                    ${escapeHTML(item)}

                </span>

                <button
                    type="button"
                    class="remove-history"
                    data-remove="${index}"
                    aria-label="Remove search">

                    ×

                </button>

            </div>

        `).join("")}

        <button
            type="button"
            class="clear-search-history">

            Clear History

        </button>

    `;

    searchHistoryDropdown.classList.add("show");

}


// =========================================
// 3. SEARCH HISTORY CLICK EVENTS
// =========================================

if (searchHistoryDropdown) {

    searchHistoryDropdown.addEventListener("click", function(event) {

        // Remove individual search

        const removeButton =
            event.target.closest(".remove-history");

        if (removeButton) {

            const index = Number(removeButton.dataset.remove);

            let history = getSearchHistory();

            history.splice(index, 1);

            localStorage.setItem(
                SEARCH_HISTORY_KEY,
                JSON.stringify(history)
            );

            showSearchHistory();

            return;

        }


        // Clear complete history

        if (event.target.closest(".clear-search-history")) {

            localStorage.removeItem(SEARCH_HISTORY_KEY);

            searchHistoryDropdown.classList.remove("show");

            return;

        }


        // Search again from history

        const historyItem =
            event.target.closest(".search-history-text");

        if (historyItem) {

            const index = Number(historyItem.dataset.index);

            const history = getSearchHistory();

            const selectedSearch = history[index];

            if (selectedSearch && searchInput) {

                searchInput.value = selectedSearch;

                searchProducts();

            }

        }

    });

}


// Show history when search box is focused

if (searchInput) {

    searchInput.addEventListener("focus", showSearchHistory);

}


// Hide history when clicking outside

document.addEventListener("click", function(event) {

    if (
        searchHistoryDropdown &&
        !event.target.closest(".search-box")
    ) {

        searchHistoryDropdown.classList.remove("show");

    }

});


// =========================================
// 4. VOICE SEARCH
// =========================================

if (voiceSearchButton) {

    voiceSearchButton.addEventListener("click", () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            alert(
                "Voice search is not supported in this browser. Please use Chrome."
            );

            return;

        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;


        recognition.onstart = function() {

            voiceSearchButton.classList.add("listening");

            voiceSearchButton.title = "Listening...";

        };


        recognition.onend = function() {

            voiceSearchButton.classList.remove("listening");

            voiceSearchButton.title = "Voice Search";

        };


        recognition.onresult = function(event) {

            const spokenText =
                event.results[0][0].transcript.trim();

            searchInput.value = spokenText;

            searchProducts();

        };


        recognition.onerror = function() {

            alert(
                "Voice search could not start. Please allow microphone permission."
            );

        };

        recognition.start();

    });

}


// =========================================
// 5. LOAD CART DATA SAFELY
// =========================================

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("shopzoneCart") || "[]"
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {

    cart = [];

}


// =========================================
// 6. UPDATE CART COUNT
// =========================================

function updateCartCount() {

    if (!cartLink) return;

    const totalItems = cart.reduce((total, item) => {

        return total +
            Math.max(0, Number(item.quantity) || 0);

    }, 0);

    cartLink.textContent = `Cart (${totalItems})`;

}


// =========================================
// 7. SEARCH PRODUCTS
// =========================================

function searchProducts() {

    if (!searchInput) return;

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {

        window.location.href = "products.html";

        return;

    }

    // Save search before redirecting

    saveSearchHistory(searchValue);

    window.location.href =
        "products.html?search=" +
        encodeURIComponent(searchValue);

}


// =========================================
// 8. SEARCH BUTTON EVENT
// =========================================

if (searchButton) {

    searchButton.addEventListener("click", searchProducts);

}


// =========================================
// 9. SEARCH USING ENTER KEY
// =========================================

if (searchInput) {

    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchProducts();

        }

    });

}


// =========================================
// 10. ADD PRODUCTS TO CART
// =========================================

productCards.forEach(card => {

    const button = card.querySelector("button");

    if (!button) return;

    button.addEventListener("click", function() {

        const nameElement = card.querySelector("h3");

        const priceElement = card.querySelector(".price");

        if (!nameElement || !priceElement) return;

        const productName =
            nameElement.textContent.trim();

        const priceText = priceElement.textContent;

        const price = Number(
            priceText.replace(/[₹,]/g, "").trim()
        );

        if (!productName || !Number.isFinite(price)) {

            alert("Product information is invalid.");

            return;

        }

        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;

        } else {

            cart.push({

                name: productName,

                price: price,

                quantity: 1

            });

        }


        // Save cart data

        try {

            localStorage.setItem(
                "shopzoneCart",
                JSON.stringify(cart)
            );

        } catch (error) {

            alert("Unable to save cart. Please try again.");

            return;

        }


        // Update cart count

        updateCartCount();

        alert(productName + " added to cart!");

    });

});


// =========================================
// 11. INITIALIZE HOMEPAGE
// =========================================

updateCartCount();
