'use strict';
import { options } from './env.js';
import { BASE_URL } from './env.js';


const navList = document.querySelector('#nav_list');
const movieListSection = document.querySelector('#movie_list');

function fetchMovies(endpoint) {

    movieListSection.innerHTML = '';

    const url = `${BASE_URL}/movie/${endpoint}?language=en-US&page=1`;

    fetch(url, options)
    .then(res => res.json())
    .then(res => {
        // console.log(res)
        const movies = res;
        const movieList = document.createDocumentFragment();
        movies.results.forEach(movie => {
            const card = document.querySelector('#movie_card').content.cloneNode(true);

            card.querySelector('h2').innerText = movie.title;

            const image = card.querySelector('img');
            image.setAttribute('src', `https://image.tmdb.org/t/p/original${movie.poster_path}`);
            image.setAttribute('alt', `This is the movie poster of ${movie.title}`);

            card.querySelector('#description').innerText = movie.overview;
            
            card.querySelector('#originalTitle').innerText = movie.original_title;

            card.querySelector('#releaseDate').innerText = movie.release_date;

            movieList.append(card);
        })
        document.querySelector('#movie_list').append(movieList);
    })
    .catch(err => {
        console.error(err);
        movieListSection.innerHTML = '<p>Could not load movies.</p>';
      }); 
};

fetchMovies('now_playing');

navList.addEventListener('click', (event) => {
    const clickedItem = event.target.closest('li');

    if (clickedItem) {
        const endpoint = clickedItem.getAttribute('data-endpoint');

        navList.querySelectorAll('li').forEach(item => {
            item.classList.remove('active');
        });

        clickedItem.classList.add('active');

        // Fetch movies with the new endpoint
        fetchMovies(endpoint);
    }
});



