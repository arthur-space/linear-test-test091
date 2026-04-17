import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './components/Home'
import Diagrams from './components/Diagrams'
import Performance from "./components/Performance";

const container = document.getElementById('home')

if (container) {
  createRoot(container).render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my_diagrams" element={<Diagrams />} />
        <Route path="/performance_check" element={<Performance />} />
      </Routes>
    </BrowserRouter>
  )
}
