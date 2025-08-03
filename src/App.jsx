import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/sidebar/Sidebar';
import Dashboard from './pages/Dashboard';
import FrequentlyUsed from './pages/FrequentlyUsed';
import UploadsPage from './pages/UploadsPage';
import MyTasks from './pages/MyTasks';

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-secondary-light">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`flex-1 overflow-x-hidden overflow-y-auto transition-all duration-300 ${collapsed ? 'ml-20' : 'ml-64'}`}>
        <div className="container mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/frequently-used" element={<FrequentlyUsed />} />
            <Route path="/uploads" element={<UploadsPage />} />
            <Route path="/my-tasks" element={<MyTasks />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
