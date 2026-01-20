const trendingMovies = [
  { name: "Leo", image: "leo.jpg" },
  { name: "Vikram", image: "vikram.jpg" },
  { name: "Jailer", image: "jailer.jpg" },
  { name: "madharaasi",image:"madharaasi.jpg"},
  { name: "baison",image:"baison.jpg"},
  { name: "Tourist Family",image:"trst.fam.jpg"},
  { name: "dude",image:"dude.jpg"},
  { name: "jananayagan",image:"jananayagan.jpg"}
   
];
const classicMovies=[
  { name: "Parashakthi", image: "parashakthi.jpg" },
  { name: "bahubali",image:"bahubali.jpg"},
  { name: "3bhk",image:"3bhk.jpg"},
  { name: "kubera",image:"kubera.jpg"},
  { name: "Shakthi Thirumagan",image:"sakthi.thrmgn.jpg"},
  { name: "Thalaivan Thalaivi ",image:"thalaivan thalaivi.jpg"},
  { name: "idli kadai",image:"idlikadai.jpg"},
  { name: "Tharunam",image:"tharunam.jpg"}
];

function renderMovies(movies, rowId) {
  const row = document.getElementById(rowId);

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    const img = document.createElement("img");
    img.src = movie.image;
    img.alt = movie.name;

    const title=document.createElement("p");
    title.innerText=movie.name;
    title.classList.add("movie-title");

    card.appendChild(title);
    card.appendChild(img);
    row.appendChild(card);
    
    card.addEventListener("click",() =>  {
    document.getElementById("movieModal").style.display="block";
    document.getElementById("modalImg").src=movie.image;
    document.getElementById("modalTitle").innerText=movie.name;
    });
  });
}
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("movieModal").style.display = "none";
});

renderMovies(trendingMovies, "trendingRow");
renderMovies(classicMovies, "classicRow");

const bannerMovie = trendingMovies[0]; // Leo

const heroBanner = document.getElementById("heroBanner");
const bannerTitle = document.getElementById("bannerTitle");

heroBanner.style.backgroundImage =
  `url(${bannerMovie.image})`;

bannerTitle.innerText = bannerMovie.name;    

