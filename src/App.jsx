import { Routes, Route } from "react-router-dom";

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Purchases from './pages/Purchases'
import Transactions from './pages/Transactions'
import Navbar from './components/Navbar'
import ProtectedRoute from "./components/ProtectedRoute";
import Upload from "./pages/Upload";
import MyUploads from "./pages/MyUploads";
import MediaDetails from "./pages/MediaDetails";

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={  <ProtectedRoute>
      <Home />
    </ProtectedRoute>} />
        <Route path="/profile" element={  <ProtectedRoute>
      <Profile/>
    </ProtectedRoute>} />
        <Route path="/purchases" element={  <ProtectedRoute>
      <Purchases/>
    </ProtectedRoute>} />
        <Route path="/transactions" element={  <ProtectedRoute>
      <Transactions/>
    </ProtectedRoute>} />
 <Route
  path="/upload"
  element={
    <ProtectedRoute>
      <Upload />
    </ProtectedRoute>
  }
/> 
<Route
  path="/media/:id"
  element={
    <ProtectedRoute>
      <MediaDetails />
    </ProtectedRoute>
  }
/>
         <Route path="/my-uploads" element={<ProtectedRoute><MyUploads/></ProtectedRoute>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App
