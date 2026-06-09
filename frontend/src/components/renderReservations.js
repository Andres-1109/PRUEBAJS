import { editReservation } from '../pages/editReservation.js';
import { navigateTo } from '../router/router.js';
import { deleteItem } from '../services/api.js';
import { authStore } from '../store/authStore.js';


export function renderReservations(reservations, onDelete) {
  const tbody = document.getElementById("tbody-reservations");
  tbody.innerHTML = "";

  reservations.forEach(reservation => {
    const tr = document.createElement("tr");
    tr.className = 'border-b border-gray-400 hover:bg-gray-100';
    tr.innerHTML = `
      <td class="p-3 text-center">${reservation.reservationId}</td>
      <td class="p-3 text-center">${reservation.title}</td>
      <td class="p-3 text-center">${reservation.userId}</td>
      <td class="p-3 text-center">${reservation.workspace}</td>
      <td class="p-3 text-center">${reservation.date}</td>
      <td class="p-3 text-center">${reservation.startHour}</td>
      <td class="p-3 text-center">${reservation.reason}</td>
      <td class="p-3 text-center">${reservation.status}</td>
      ${authStore.user.role==="admin" ?`<td class="p-3 text-center align-middle">
        <button id="${reservation.id}-btn-edit-reservation" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">✏️</button>
        <button id="${reservation.id}-btn-delete-reservation" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">🗑️</button>
      </td> ` : ""}
    `;
    tbody.appendChild(tr);

    if(authStore.user.role ==="admin"){
      document.getElementById(`${reservation.id}-btn-delete-reservation`).addEventListener('click', async () => {
      await deleteItem("reservations",reservation.id);
      onDelete();
    });

    document.getElementById(`${reservation.id}-btn-edit-reservation`).addEventListener('click', async () => {
       await editReservation(reservation);
    });
   }
  });
}