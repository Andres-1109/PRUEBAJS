import { renderMovies } from "../components/renderMovies";
import { renderMoviesCollaborator } from "../components/renderMoviesCollaborator";
import { renderReservations } from "../components/renderReservations";
import { renderReservationsCollaborator } from "../components/renderReservationsCollaborator";
import { navigateTo } from "../router/router";
import { getItem } from "../services/api";
import { authStore } from "../store/authStore";
import { gId } from "../utils/helpers";


export async function collaboratorPage(){
    gId("main").innerHTML=`
        <div class="bg-slate-50 min-h-screen flex flex-col">
      
      <!-- Navbar -->
      <div class="flex items-center justify-between p-4 bg-gray-800 text-white">
        <h1 class="text-xl font-bold">MovieApp — Admin</h1>
        <button id="btn-logout"
          class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 cursor-pointer">
          Cerrar sesión
        </button>
      </div>
    
      <!-- Formulario -->
      <div class="flex gap-3 w-full mb-6 flex-col p-10 border-2">
        <input type="text" placeholder="🔍 Buscar movie..."
          class="p-3 rounded-lg border border-gray-300 outline-none"
          id="input-buscar-movie"/>
        <input type="text" placeholder="🔍 Buscar reserva..."
          class="p-3 rounded-lg border border-gray-300 outline-none"
          id="input-buscar-reservation"/>
     <div class="flex gap-5 items-center">
      <button id="btn-anadir-reservation"
        class="bg-green-500 text-white p-3 px-6 rounded-lg font-semibold hover:bg-green-600">
        + Añadir Reservation
      </button>
    </div>
      </div>
    
      <!-- Tabla Movies-->
      <div class="flex-1 overflow-auto px-10">
        <h2 class="text-xl font-bold text-left text-gray-800 my-1">Movies</h2>
        <table class="w-full border-collapse">
          <thead>
            <tr class="bg-gray-800 text-white">
              <th class="p-3 text-center">ID</th>
              <th class="p-3 text-center">Title</th>
              <th class="p-3 text-center">Workspace</th>
              <th class="p-3 text-center">Date</th>
              <th class="p-3 text-center">Start Hour</th>
              <th class="p-3 text-center">Total Capacity</th>
              <th class="p-3 text-center">Used Capacity</th>
              <th class="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody id="tbody-movies"></tbody>
        </table>
      </div>
    
        <!-- Tabla Reservations-->
      <div class="flex-1 overflow-auto px-10">
        <h2 class="text-xl font-bold text-left text-gray-800 my-1">Reservations</h2>
        <table class="w-full border-collapse">
          <thead>
            <tr class="bg-gray-800 text-white">
              <th class="p-3 text-center">ID</th>
              <th class="p-3 text-center">Title</th>
              <th class="p-3 text-center">User Id</th>
              <th class="p-3 text-center">Workspace</th>
              <th class="p-3 text-center">Date</th>
              <th class="p-3 text-center">Start Hour</th>
              <th class="p-3 text-center">Reason</th>
              <th class="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody id="tbody-reservations"></tbody>
        </table>
      </div>
    
    </div>
      `;
    
    
    gId("btn-logout").addEventListener("click",(e)=>{
        e.preventDefault()
        authStore.onLogout()
    })

    
    // =========== MOVIES ==============
    
      let globalMovies=[]
        async function uploadMovies() {
        globalMovies = await getItem("movies");
        renderMoviesCollaborator(globalMovies, uploadMovies);
      }
      await uploadMovies();
    
    
    
    
    // =========== RESERVATIONS ==============
    
      let globalReservations=[]
        async function uploadReservations() {
        globalReservations = await getItem("reservations");
        renderReservationsCollaborator(globalReservations, uploadReservations);
      }
      await uploadReservations();


// =========== CREATE - RESERVATIONS ==============
    gId("btn-anadir-reservation").addEventListener("click",(e)=>{
    e.preventDefault()
    navigateTo("/createReservation")
})
}




