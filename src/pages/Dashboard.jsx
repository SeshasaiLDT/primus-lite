import React from 'react';
import TicketsPanel from '../components/tickets/TicketsPanel';
import IncidentsPanel from '../components/incidents/IncidentsPanel';

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <TicketsPanel />
      <IncidentsPanel />
    </div>
  );
};

export default Dashboard;
