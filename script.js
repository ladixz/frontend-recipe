const recipes = [
    { title: 'BOOZY BROWN LENTIL SOUP', category: 'vegetarian', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s" },
    { title: 'CRAP TACULAR', category: 'seafood', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s" },
    { title: 'CHICK TASTIC', category: 'chicken', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s" },
    { title: 'SPICY MEAT A BOWL', category: 'beefpork', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s" },
    { title: 'DESSERTACULOUS', category: 'dessert', description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s" }
];

function openSearch() {
    document.getElementById('searchOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('fullSearchInput').focus();
}

function closeSearch() {
    const searchOverlay = document.getElementById('searchOverlay');
    searchOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function clearFilters() {
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.checked = false;
    });
    performSearch();
}

function performSearch() {
    const searchTerm = document.getElementById('fullSearchInput').value.toLowerCase();
    const selectedCategory = document.querySelector('input[name="category"]:checked');
    const resultsContainer = document.getElementById('searchResults');

    let filteredRecipes = recipes;

    if (selectedCategory) {
        filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.category === selectedCategory.value
        );
    }

    if (searchTerm) {
        filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.title.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm)
        );
    }

    if (filteredRecipes.length === 0) {
        resultsContainer.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">No results found. Try a different search or filter.</p>';
    } else {
        resultsContainer.innerHTML = filteredRecipes.map(recipe => `
            <div class="search-result-item">
                <div class="result-category">Category : <span>${recipe.category.toUpperCase()}</span></div>
                <h3 class="result-title">${recipe.title}</h3>
                <p class="result-description">${recipe.description}</p>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const heroSearch = document.getElementById('heroSearch');
    if (heroSearch) {
        heroSearch.addEventListener('click', openSearch);
        heroSearch.addEventListener('focus', openSearch);
    }

    const fullSearchInput = document.getElementById('fullSearchInput');
    if (fullSearchInput) {
        fullSearchInput.addEventListener('input', performSearch);
    }

    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.addEventListener('change', performSearch);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeSearch();
        }
    });

    const searchOverlay = document.getElementById('searchOverlay');
    if (searchOverlay) {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});