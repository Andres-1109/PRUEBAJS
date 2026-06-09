import { navigateTo } from "../router/router";
import { loginUser } from "../services/authService";
import { authStore } from "../store/authStore";
import { gId } from "../utils/helpers";

export function loginPage(){
    gId("main").innerHTML=`
     <div class="min-h-screen flex justify-center items-center bg-slate-100">

      <div class="bg-white p-8 rounded-lg shadow w-96">

        <h1 class="text-3xl font-bold mb-5">
          Login
        </h1>

        <form id="loginForm">

          <input
            id='input-email'
            type="email"
            name="email"
            placeholder="Correo"
            class="border w-full p-2 rounded mb-3"
          >

          <input
            id='input-password'
            type="password"
            name="password"
            placeholder="Contraseña"
            class="border w-full p-2 rounded mb-4"
          >

          <button
            class="bg-blue-600 text-white w-full py-2 rounded"
          >
            Ingresar
          </button>

        </form>

      </div>

    </div>
    `
    gId("loginForm").addEventListener("submit", async(e)=>{
        e.preventDefault()
        const email = document.getElementById('input-email').value.trim();
        const password = document.getElementById('input-password').value.trim();

        const user = await loginUser(email, password);

        if (!user) {
            alert("Usuario o clave incorrectos")
            return;
        }

        authStore.onLogin(user);

        if(user.role ==='admin'){
            navigateTo('/admin')
        } else {
            navigateTo('/collaborator')
        }
        
    })
}
