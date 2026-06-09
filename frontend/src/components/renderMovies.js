import { editMovie } from '../pages/editMovie.js';
import { navigateTo } from '../router/router.js';
import { deleteItem } from '../services/api.js';
import { authStore } from '../store/authStore.js';


export function renderMovies(movies, onDelete) {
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
      ${authStore.user.role==="admin" ? `<td class="p-3 text-center align-middle">
        <button id="${movie.id}-btn-edit-movie" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">✏️</button>
        <button id="${movie.id}-btn-delete-movie" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">🗑️</button>
      </td>`:""}
    `;
    tbody.appendChild(tr);

    if (authStore.user.role === "admin") {
      document.getElementById(`${movie.id}-btn-delete-movie`).addEventListener('click', async () => {
      await deleteItem("movies",movie.id);
      onDelete();
    });

    document.getElementById(`${movie.id}-btn-edit-movie`).addEventListener('click', async () => {
       await editMovie(movie);
    });
   }
  });
}