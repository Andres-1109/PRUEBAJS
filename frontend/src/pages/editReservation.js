import { navigateTo } from "../router/router";
import { createItem, updateItem } from "../services/api";
import { gId } from "../utils/helpers"

export function editReservation(reservation){
    gId("main").innerHTML= `
        <div class="min-h-screen flex justify-center items-center bg-slate-100">
    
        <div class="bg-white p-8 rounded-lg shadow w-96">
    
            <h1 class="text-3xl font-bold mb-5">
              Edit reservation
            </h1>
    
            <form id="createMovieForm">
    
              <input
                required
                id='reservationId'
                type="number"
                name="movieId"
                value="${reservation.reservationId}"
                placeholder="Reservation Id"
                class="border w-full p-2 rounded mb-3"
              >

              <input
                required
                id='title'
                type="text"
                name="title"
                placeholder="Title"
                value="${reservation.title}"
                class="border w-full p-2 rounded mb-3"
              >

              <input
                required
                id='userId'
                type="number"
                name="userId"
                placeholder="User Id"
                value="${reservation.userId}"
                class="border w-full p-2 rounded mb-3"
              >

              <select id="workspace"
            class="border w-full p-2 rounded mb-3">
                <option value="Sala A">Sala A</option>
                <option value="Sala B">sala B</option>
            </select>

              <input
                required
                id='date'
                type="date"
                name="date"
                placeholder="Date"
                value="${reservation.date}"
                class="border w-full p-2 rounded mb-3"
              >
              <input
                required
                id='startHour'
                type="time"
                name="startHour"
                placeholder="Start Hour"
                value="${reservation.startHour}"
                class="border w-full p-2 rounded mb-3"
              >
              <input
                required
                id='reason'
                type="text"
                name="reason"
                placeholder="Reason"
                value="${reservation.reason}"
                class="border w-full p-2 rounded mb-3"
              >
              <select id="status"
            class="border w-full p-2 rounded mb-3">
                <option value="pendiente">Pendiente</option>
                <option value="confirmada">Confirmada</option>
                <option value="cancelada">Cancelada</option>
            </select>
    
              <button id="btn-post-movie"
                class="bg-blue-600 text-white w-full py-2 rounded"
              >
                Editar
              </button>
    
            </form>
    
          </div>
    
        </div>
        `

    gId("btn-post-movie").addEventListener("click", async(e)=>{
        e.preventDefault()
        const reservationId = document.getElementById('reservationId').value.trim();
        const title = document.getElementById('title').value.trim();
        const userId = document.getElementById('userId').value.trim();
        const workspace = document.getElementById('workspace').value.trim();
        const date = document.getElementById('date').value.trim();
        const startHour = document.getElementById('startHour').value.trim();
        const reason = document.getElementById('reason').value.trim();
        const status = document.getElementById('status').value.trim();

        await updateItem("reservations",reservation.id,{reservationId,title,userId,workspace,date,startHour,reason,status})
        alert("Reservation edited")
        navigateTo("/admin")
    })
}