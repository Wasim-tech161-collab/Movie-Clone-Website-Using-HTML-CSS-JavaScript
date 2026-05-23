const movies = [
  {
    id: 533535,
    title: "Deadpool & Wolverine",
    release_date: "2024-07-24",
    poster_path:
      "https://image.tmdb.org/t/p/original/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    category: "Action",
  },

  {
    id: 718821,
    title: "Twisters",
    release_date: "2024-07-10",
    poster_path:
      "https://image.tmdb.org/t/p/original/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
    category: "Thriller",
  },

  {
    id: 1022789,
    title: "Inside Out 2",
    release_date: "2024-06-11",
    poster_path:
      "https://image.tmdb.org/t/p/original/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    category: "Animation",
  },

  {
    id: 519182,
    title: "Despicable Me 4",
    release_date: "2024-06-20",
    poster_path:
      "https://image.tmdb.org/t/p/original/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
    category: "Animation",
  },

  {
    id: 573435,
    title: "Bad Boys: Ride or Die",
    release_date: "2024-06-05",
    poster_path:
      "https://image.tmdb.org/t/p/original/oGythE98MYleE6mZlGs5oBGkux1.jpg",
    category: "Action",
  },

  {
    id: 762441,
    title: "A Quiet Place: Day One",
    release_date: "2024-06-26",
    poster_path:
      "https://image.tmdb.org/t/p/original/hU42CRk14JuPEdqZG3AWmagiPAP.jpg",
    category: "Horror",
  },

  {
    id: 1079091,
    title: "It Ends with Us",
    release_date: "2024-08-07",
    poster_path:
      "https://image.tmdb.org/t/p/original/AjV6jFJ2YFIluYo4GQf13AA1tqu.jpg",
    category: "Drama",
  },

  {
    id: 945961,
    title: "Alien: Romulus",
    release_date: "2024-08-13",
    poster_path:
      "https://image.tmdb.org/t/p/original/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
    category: "Sci-Fi",
  },
];

/* Container */

let dom_container = document.querySelector(".dom_container");

/* Buttons */

let all = document.querySelector("#all");
let action = document.querySelector("#action");
let triller = document.querySelector("#triller");
let animation = document.querySelector("#animation");
let horror = document.querySelector("#horror");
let drama = document.querySelector("#drama");
let sci_fi = document.querySelector("#sci-fi");

/* Show Movies */

function showData(data) {
  dom_container.innerHTML = data
    .map(
      (movie) => `
      <div class="main">
        <div class="hover_effect">
          <img src="${movie.poster_path}" alt="${movie.title}">
        </div>

        <h5>${movie.title}</h5>
        <p>${movie.release_date}</p>
      </div>
    `
    )
    .join("");
}

/* Default */

showData(movies);

/* Filter Buttons */

all.addEventListener("click", () => {
  showData(movies);
});

action.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Action"
  );

  showData(filterData);
});

triller.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Thriller"
  );

  showData(filterData);
});

animation.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Animation"
  );

  showData(filterData);
});

horror.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Horror"
  );

  showData(filterData);
});

drama.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Drama"
  );

  showData(filterData);
});

sci_fi.addEventListener("click", () => {
  let filterData = movies.filter(
    (movie) => movie.category === "Sci-Fi"
  );

  showData(filterData);
});