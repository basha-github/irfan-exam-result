import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import ExamResults from './components/ExamResults'

export default function App() {
  return (
    <div>

<BrowserRouter>
<Routes>

<Route path="/" element={<Login />} />
<Route path="/results" element={<ExamResults />} />


</Routes>


</BrowserRouter>




    </div>
  )
}
