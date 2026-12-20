import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './pages/home'
import Parcels from './pages/parcels'
import CreateParcel from './pages/createparcel'
import './App.css'
import Layout from './components/layout/layout'
import Login from './pages/login'
import { useState } from 'react'
import facade from './apifacade'
import RequireAuth from './components/requireauth/requireauth'
import Register from './pages/register'


function App() {
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn())

const login = (email, password) => {
  facade.login(email, password)
    .then(() => setLoggedIn(true))
    .catch(() => alert('Login mislykkedes'))
    
}
const logout = () => {
  facade.logout()
  setLoggedIn(false)
}


let loginPage = <Login login={login} />

if (loggedIn) {
  loginPage = (
    <div>
      <p>Du er logget ind</p>

      {facade.hasUserAccess('USER', loggedIn) && (
        <p>Du er bruger.</p>
      )}

      {facade.hasUserAccess('EMPLOYEE', loggedIn) && (
        <p>Du er medarbejder.</p>
      )}

      {facade.hasUserAccess('ADMIN', loggedIn) && (
        <p>Du er administrator.</p>
      )}
      
      <button onClick={logout}>Log ud</button>
    </div>
  )
}
  return (

    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home loggedIn={loggedIn} logout={logout} />} />

          <Route path="/login" element={loginPage} />    
          <Route path="/register" element={<Register />} /> 

          <Route element={<RequireAuth loggedIn={loggedIn}/>}>
          <Route path="/parcels" element={<Parcels loggedIn={loggedIn} />} />
          <Route path="/create" element={<CreateParcel/>} />
          </Route>



      </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App