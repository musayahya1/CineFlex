// Mock Data for Movies (Using free placeholder images)
const moviesData = [
    { id: 1, title: "Interstellar Voyage", year: "2024", rating: "8.6", category: "trending", thumbnail: "https://unsplash.com" },
    { id: 2, title: "Cyber City 2077", year: "2025", rating: "7.9", category: "trending", thumbnail: "https://unsplash.com" },
    { id: 3, title: "The Last Frontier", year: "2023", rating: "8.2", category: "trending", thumbnail: "https://unsplash.com" },
    { id: 4, title: "Deep Ocean", year: "2024", rating: "7.4", category: "trending", thumbnail: "https://unsplash.com" },
    { id: 5, title: "Shadow Rogue", year: "2025", rating: "8.9", category: "action", thumbnail: "https://unsplash.com" },
    { id: 6, title: "Velocity Chase", year: "2024", rating: "8.1", category: "action", thumbnail: "https://unsplash.com" },
    { id: 7, title: "Desert Storm", year: "2023", rating: "7.2", category: "action", thumbnail: "https://unsplash.com" },
    { id: 8, title: "Neon Samurai", year: "2026", rating: "9.0", category: "action", thumbnail: "https://unsplash.com" }
];

// DOM Elements
const trendingGrid = document.getElementById('trending-grid');
const actionGrid = document.getElementById('action-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// Function to generate Movie Card HTML
function createMovieCard(movie) {
    return `
        <div class="movie-card" onclick="playMovie('${movie.title}')">
            <img src="${movie.thumbnail}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span style="color: #46d369;">★ ${movie.rating}</span>
                </div>
            </div>
        </div>
    `;
}

// Display Movies by Categories
function displayMovies(movies) {
    trendingGrid.innerHTML = "";
    actionGrid.innerHTML = "";

    movies.forEach(movie => {
        const cardHtml = createMovieCard(movie);
        if (movie.category === "trending") {
            trendingGrid.innerHTML += cardHtml;
        } else if (movie.category === "action") {
            actionGrid.innerHTML += cardHtml;
        }
    });
}

// Search Functionality
function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredMovies = moviesData.filter(movie => 
        movie.title.toLowerCase().includes(query)
    );
    displayMovies(filteredMovies);
}

// Action triggered when movie card or play button is clicked
function playMovie(title) {
    alert(`Now playing: ${title}`);
}

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Initialize App
displayMovies(moviesData);
