import React, { useState, useEffect } from 'react';

const IncidentsPanel = () => {
  const [incidents, setIncidents] = useState([]);
  
  // Mock data - in a real implementation, this would come from the ServiceNow API
  useEffect(() => {
    const mockIncidents = [
      {
        id: 1,
        incidentNumber: 'INC123456789',
        description: 'Production server outage',
        priority: 1,
        status: 'In Progress'
      },
      {
        id: 2,
        incidentNumber: 'INC123456790',
        description: 'Payment processing errors',
        priority: 2,
        status: 'New'
      },
      {
        id: 3,
        incidentNumber: 'INC123456791',
        description: 'Customer unable to login',
        priority: 3,
        status: 'On Hold'
      },
      {
        id: 4,
        incidentNumber: 'INC123456792',
        description: 'Product images not loading',
        priority: 4,
        status: 'In Progress'
      },
      {
        id: 5,
        incidentNumber: 'INC123456793',
        description: 'Minor UI issues in checkout',
        priority: 5,
        status: 'Resolved'
      }
    ];
    
    // Sort incidents by priority (ascending, where 1 is highest)
    const sortedIncidents = [...mockIncidents].sort((a, b) => a.priority - b.priority);
    setIncidents(sortedIncidents);
  }, []);
  
  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      // In a real implementation, this would fetch fresh data from the ServiceNow API
      console.log('Refreshing incident data...');
    }, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Get appropriate color for priority level
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 1: return 'bg-red-100 text-red-800'; // Critical
      case 2: return 'bg-orange-100 text-orange-800'; // High
      case 3: return 'bg-yellow-100 text-yellow-800'; // Medium
      case 4: return 'bg-blue-100 text-blue-800'; // Low
      case 5: return 'bg-green-100 text-green-800'; // Planning
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get appropriate color for status
  const getStatusColor = (status) => {
    switch(status) {
      case 'New': return 'bg-purple-100 text-purple-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'On Hold': return 'bg-yellow-100 text-yellow-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Get priority text
  const getPriorityText = (priority) => {
    return `P${priority}`;
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Incidents</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Incident Number
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-primary font-medium">
                    {incident.incidentNumber}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {incident.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(incident.priority)}`}>
                    {getPriorityText(incident.priority)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(incident.status)}`}>
                    {incident.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {incidents.length === 0 && (
        <div className="text-center py-4 text-gray-500">
          No incidents found.
        </div>
      )}
    </div>
  );
};

export default IncidentsPanel;
