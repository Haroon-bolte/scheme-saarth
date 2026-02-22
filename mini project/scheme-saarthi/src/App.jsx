import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Chat from './pages/Chat';
import Eligibility from './pages/Eligibility';
import Profile from './pages/Profile';
import Documents from './pages/Documents';
import About from './pages/About';
import DiagnosisModal from './components/DiagnosisModal';

function App() {
  console.log("App Component Rendering");
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <DiagnosisModal />
      </Layout>
    </BrowserRouter>
  );
}

export default App;
