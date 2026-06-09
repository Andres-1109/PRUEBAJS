import { navigateTo } from "../router/router";
import { updateItem } from "../services/api";
import { gId } from "../utils/helpers"

export function editMovie(movie){
    gId("main").innerHTML= `
        <div class="min-h-screen flex justify-center items-center bg-slate-100">
    
        <div class="bg-white p-8 rounded-lg shadow w-96">
    
            <h1 class="text-3xl font-bold mb-5">
              Edit movie
            </h1>
    
            <form id="createMovieForm">
    
              <input
                required
                id='movieId'
                type="number"
                name="movieId"
                value="${movie.movieId}"
                placeholder="Movie Id"
                class="border w-full p-2 rounded mb-3"
              >

              <input
                required
                id='title'
                type="text"
                name="title"
                placeholder="Title"
                value="${movie.title}"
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
                placeholder="date"
                value="${movie.date}"
                class="border w-full p-2 rounded mb-3"
              >
              <input
                required
                id='startHour'
                type="time"
                name="startHour"
                placeholder="Start hour "
                value="${movie.startHour}"
                class="border w-full p-2 rounded mb-3"
              >
              <input
                required
                id='totalCapacity'
                type="number"
                name="totalCapacity"
                placeholder="Total capacity"
                value="${movie.totalCapacity}"
                class="border w-full p-2 rounded mb-3"
              >
              <input
                required
                id='usedCapacity'
                type="number"
                name="usedCapacity"
                placeholder="Used capacity"
                value="${movie.usedCapacity}"
                class="border w-full p-2 rounded mb-3"
              >
              <select id="status"
            class="border w-full p-2 rounded mb-3">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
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
        const movieId = document.getElementById('movieId').value.trim();
        const title = document.getElementById('title').value.trim();
        const workspace = document.getElementById('workspace').value.trim();
        const date = document.getElementById('date').value.trim();
        const startHour = document.getElementById('startHour').value.trim();
        const totalCapacity = document.getElementById('totalCapacity').value.trim();
        const usedCapacity = document.getElementById('usedCapacity').value.trim();
        const status = document.getElementById('status').value.trim();

        await updateItem("movies",movie.id,{movieId,title,workspace,date,startHour,totalCapacity,usedCapacity,status})
        alert("Movie Edited")
        navigateTo("/admin")
    })
}