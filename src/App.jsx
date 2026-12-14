import { Routes, Route, NavLink } from 'react-router-dom'

import Home from './pages/Home'
import Medicines from './pages/Medicines'
import AddMedicine from './pages/AddMedicine'
import EditMedicine from './pages/EditMedicine'

import './App.css'

function App() {
  return (
    <div className="app">
      <header>
        <h1>MediCare Pharmacy</h1>
        <p>Your Trusted Online Pharmacy</p>
      </header>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/medicines">Medicines</NavLink>
        <NavLink to="/add-medicine">Add Medicine</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/medicines"
          element={<Medicines />}
        />

        <Route
          path="/add-medicine"
          element={<AddMedicine />}
        />

        <Route
          path="/edit-medicine/:id"
          element={<EditMedicine />}
        />
      </Routes>

      <footer>
        <p>
          © 2026 MediCare Pharmacy | React Learning Project
        </p>
      </footer>
    </div>
  )
}

export default App