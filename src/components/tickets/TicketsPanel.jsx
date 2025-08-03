import React, { useState, useEffect } from 'react';
import SearchBar from '../common/SearchBar';
import ToggleSwitch from '../common/ToggleSwitch';

const TicketsPanel = () => {
  const [showAllTickets, setShowAllTickets] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  
  // Mock data - in a real implementation, this would come from the Jira API
  useEffect(() => {
    const mockTickets = [
      {
        id: 1,
        taskName: 'Update user authentication',
        jiraTicket: 'OPOS-2501',
        dueDate: '2025-08-05',
        sprint: 'Sprint 45',
        status: 'In Progress',
        developer: 'Jane Smith',
        isCompleted: false,
        assignedToMe: true
      },
      {
        id: 2,
        taskName: 'Fix checkout bug',
        jiraTicket: 'OPOS-2498',
        dueDate: '2025-08-02', // Today
        sprint: 'Sprint 45',
        status: 'Code Review',
        developer: 'Jane Smith',
        isCompleted: false,
        assignedToMe: true
      },
      {
        id: 3,
        taskName: 'Implement new payment gateway',
        jiraTicket: 'OPOS-2490',
        dueDate: '2025-08-10',
        sprint: 'Sprint 45',
        status: 'To Do',
        developer: 'John Doe',
        isCompleted: false,
        assignedToMe: false
      },
      {
        id: 4,
        taskName: 'Update API documentation',
        jiraTicket: 'OPOS-2485',
        dueDate: '2025-08-15',
        sprint: 'Sprint 45',
        status: 'To Do',
        developer: 'Sarah Johnson',
        isCompleted: false,
        assignedToMe: false
      },
      {
        id: 5,
        taskName: 'Refactor legacy code',
        jiraTicket: 'OPOS-2470',
        dueDate: '2025-07-28',
        sprint: 'Sprint 44',
        status: 'Done',
        developer: 'Jane Smith',
        isCompleted: true,
        assignedToMe: true
      }
    ];
    
    setTickets(mockTickets);
  }, []);
  
  // Filter tickets based on search and toggle
  useEffect(() => {
    let filtered = tickets;
    
    if (!showAllTickets) {
      filtered = filtered.filter(ticket => ticket.assignedToMe);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        ticket => 
          ticket.taskName.toLowerCase().includes(query) ||
          ticket.jiraTicket.toLowerCase().includes(query) ||
          ticket.sprint.toLowerCase().includes(query) ||
          ticket.status.toLowerCase().includes(query) ||
          ticket.developer.toLowerCase().includes(query)
      );
    }
    
    setFilteredTickets(filtered);
  }, [tickets, showAllTickets, searchQuery]);
  
  // Format date to show "Due Today" if the date is today
  const formatDate = (dateString) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);
    
    if (dueDate.getTime() === today.getTime()) {
      return 'Due Today';
    }
    
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  
  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      // In a real implementation, this would fetch fresh data from the Jira API
      console.log('Refreshing ticket data...');
    }, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const handleToggleChange = () => {
    setShowAllTickets(!showAllTickets);
  };
  
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const handleTicketComplete = (id) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, isCompleted: !ticket.isCompleted } : ticket
    ));
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Tickets</h2>
        <div className="flex items-center space-x-4">
          <SearchBar 
            placeholder="Search tickets..." 
            value={searchQuery} 
            onChange={handleSearchChange} 
          />
          <ToggleSwitch 
            isOn={showAllTickets} 
            handleToggle={handleToggleChange} 
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Task
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Jira Ticket
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Due Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sprint
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Developer
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id} className={ticket.isCompleted ? 'bg-gray-50' : ''}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input 
                    type="checkbox" 
                    checked={ticket.isCompleted} 
                    onChange={() => handleTicketComplete(ticket.id)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm ${ticket.isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                    {ticket.taskName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-primary">
                    {ticket.jiraTicket}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm ${
                    formatDate(ticket.dueDate) === 'Due Today' 
                      ? 'text-red-600 font-medium' 
                      : 'text-gray-500'
                  }`}>
                    {formatDate(ticket.dueDate)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {ticket.sprint}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${ticket.status === 'Done' ? 'bg-green-100 text-green-800' : 
                      ticket.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      ticket.status === 'Code Review' ? 'bg-purple-100 text-purple-800' :
                      'bg-yellow-100 text-yellow-800'}`}>
                    {ticket.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {ticket.developer}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredTickets.length === 0 && (
        <div className="text-center py-4 text-gray-500">
          No tickets found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default TicketsPanel;
