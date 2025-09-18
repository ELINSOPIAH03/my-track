import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css'

import Index from './pages/Index'
import InputData from './pages/InputData';
import InputValidasi from './pages/InputValidasi';
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/InputData" element={<InputData />} />
          <Route path='/InputValidasi' element={<InputValidasi />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
