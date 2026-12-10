import { useState } from 'react'
import { Routes, Route } from 'react-router'

import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import Sidebar from './components/Sidebar/Sidebar'
import Footer from './components/Footer/Footer'

import Home from './pages/Home'
import BabyProfile from './pages/BabyProfile'
import AddMemory from './pages/AddMemory'
import Gallery from './pages/Gallery'
import About from './pages/About'
import './App.css'

function App() {
  const [babyProfile, setBabyProfile] = useState(null)
  return (
    <div className="app-layout">

      <Header />

      <div className="app-body">

        <Sidebar />

        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<BabyProfile  onProfileSave={setBabyProfile}/>} />
            <Route path="/add-memory" element={<AddMemory />} />
            <Route path="/gallery" element={<Gallery babyProfile={babyProfile} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

      </div>

      <Footer />

    </div>
  )}
