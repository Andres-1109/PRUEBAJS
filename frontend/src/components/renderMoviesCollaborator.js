import { editMovie } from '../pages/editMovie.js';
import { navigateTo } from '../router/router.js';
import { deleteItem } from '../services/api.js';


export function renderMoviesCollaborator(movies, onDelete) {
  const tbody = document.getElementById("tbody-movies");
  tbody.innerHTML = "";

  movies.forEach(movie => {
    const tr = document.createElement("tr");
    tr.className = 'border-b border-gray-400 hover:bg-gray-100';
    tr.innerHTML = `
      <td class="p-3 text-center">${movie.movieId}</td>
      <td class="p-3 text-center">${movie.title}</td>
      <td class="p-3 text-center">${movie.workspace}</td>
      <td class="p-3 text-center">${movie.date}</td>
      <td class="p-3 text-center">${movie.startHour}</td>
      <td class="p-3 text-center">${movie.totalCapacity}</td>
      <td class="p-3 text-center">${movie.usedCapacity}</td>
      <td class="p-3 text-center">${movie.status}</td>
    `;
    tbody.appendChild(tr);

  });
}