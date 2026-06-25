import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './LandingPage';
import { ResearchConsole } from "./ResearchConsole"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/console" element={<ResearchConsole />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
