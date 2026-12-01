import './style.css';
import { products } from "./products.js";
import { go_to_results, search_product, matches_search } from "./main.js";

const params = new URLSearchParams(window.location.search);
const search_query = params.get("query") || "";

document.getElementById("results-heading").textContent =
    `Results for "${search_query}"`;

const results = products.filter(product =>
    matches_search(product, search_query)
);

document.getElementById("results-desc").textContent =
    `${results.length} fragrances found. Check the concentration and year to pick the right edition.`;

const top_result = document.getElementById("top-result");
const other_results = document.getElementById("other-results");

if (results.length > 0) {
    display_product(results[0], top_result);

    results.slice(1).forEach(product => {
        display_product(product, other_results);
    });
}
else {
    top_result.textContent = "No matching fragrances found.";
    other_results.innerHTML = "";
}

function display_product(product, container) {
    const product_element = document.createElement("div");
    product_element.classList.add("product");

    product_element.innerHTML = `
        <h3>${product.name}</h3>
        <div class="product-details">
            <span class="brand">${product.brand}</span>
            <span class="concentration">${product.concentration}</span>
            <span class="year">${product.year}</span>
        </div>
    `;

    product_element.addEventListener("click", function() {
        window.location.href = `/product.html?id=${product.id}`;
    });

    container.appendChild(product_element);
}

document.getElementById("search-button").addEventListener("click", go_to_results);

document.getElementById("searchbar").addEventListener("input", search_product);

document.getElementById("searchbar").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        go_to_results();
    }
});

document.getElementById("revise-search").addEventListener("click", function() {
    document.getElementById("no-results-popup").style.display = "none";
});