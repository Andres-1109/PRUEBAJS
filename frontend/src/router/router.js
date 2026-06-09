import { mainPage } from "../pages/mainPage"
// import { collaboratorPage } from "../pages/collaboratorPage"
import { createMovie } from "../pages/createMovie"
import { createReservation } from "../pages/createReservation"
import { editMovie } from "../pages/editMovie"
import { loginPage } from "../pages/loginPage"
import { authStore } from "../store/authStore"
import { gId } from "../utils/helpers"

authStore.loadData()

if (!authStore.isLoged) {
  window.history.pushState({}, '', '/login')
}

export const routes = [
  { path: '/login',   component: loginPage,   protected: false },
  { path: '/mainPage',   component: mainPage,   protected: true  },
  { path: '/createMovie',    component: createMovie,    protected: true  },
  { path: '/createReservation',    component: createReservation,    protected: true  },
  // { path: '/collaborator', component: collaboratorPage, protected: true  }
]

export function navigate() {
  const path = window.location.pathname
  const route = routes.find(r => r.path === path)
  const app = gId('app')

  if (!route) {
    app.innerHTML = '<h1>404 - Page not found</h1>'
    return
  }

  if (route.protected && !authStore.isLoged) {
    window.history.pushState({}, '', '/login')
    loginPage()
    return
  }

  route.component()
}

window.addEventListener('popstate', navigate)
navigate()  

export function navigateTo(path) {
  window.history.pushState({}, '', path)
  navigate()
}