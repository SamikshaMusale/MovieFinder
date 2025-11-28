const apiKey = import.meta.env.VITE_OMDB_KEY;
console.log("API KEY:", apiKey);

const movieInput = document.getElementById("movieInput");
const searchBtn = document.querySelector("button");
const movieResults = document.getElementById("movieResults");

// Search on button click
searchBtn.addEventListener("click", () => {
  const query = movieInput.value.trim();
  if (query !== "") {
    fetchMovies(query);
  }
});

// Fetch movies from OMDB API
async function fetchMovies(searchTerm) {
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`;
  const res = await fetch(url);
  const data = await res.json();
  displayMovies(data);
}

// Display movie cards
function displayMovies(data) {
  movieResults.innerHTML = "";

  if (data.Response === "True") {
    data.Search.forEach((movie) => {
      const poster = movie.Poster !== "N/A"
        ? movie.Poster
        : "https://via.placeholder.com/300x445.png?text=No+Image";

      const card = document.createElement("div");
      card.className = "bg-gray-900 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer";
      card.innerHTML = `
        <img src="${poster}" alt="${movie.Title}" class="w-full h-72 object-cover">
        <div class="p-4">
          <h2 class="text-lg font-bold mb-1">${movie.Title}</h2>
          <p class="text-sm text-gray-400">${movie.Year} • ${movie.Type.toUpperCase()}</p>
        </div>
      `;

      // Click to open modal
      card.addEventListener("click", () => {
        openModal(movie);
      });

      movieResults.appendChild(card);
    });
  } else {
    movieResults.innerHTML = `<p class="text-red-400 text-center col-span-full text-lg">No results found.</p>`;
  }
}

// Open Modal
function openModal(movie) {
  const poster = movie.Poster !== "N/A"
    ? movie.Poster
    : "https://via.placeholder.com/400x600.png?text=No+Image";

  document.getElementById("modalPoster").src = poster;
  document.getElementById("modalTitle").textContent = movie.Title;
  document.getElementById("modalYear").textContent = `Year: ${movie.Year}`;
  document.getElementById("modalType").textContent = `Type: ${movie.Type.toUpperCase()}`;

  const modal = document.getElementById("modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

// Close Modal
document.getElementById("closeModal").addEventListener("click", () => {
  const modal = document.getElementById("modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

// Scroll to results section
document.getElementById("scrollToResultsBtn").addEventListener("click", () => {
  const resultsSection = document.getElementById("movieResults");
  resultsSection.scrollIntoView({ behavior: "smooth" });
});
