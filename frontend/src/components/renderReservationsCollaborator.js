import { editReservation } from '../pages/editReservation.js';
import { navigateTo } from '../router/router.js';
import { deleteItem } from '../services/api.js';


export function renderReservationsCollaborator(reservations, onDelete) {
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

    `;
    tbody.appendChild(tr);


  });
}