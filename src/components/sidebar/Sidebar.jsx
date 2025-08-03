import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDoubleLeftIcon, 
  ChevronDoubleRightIcon,
  HomeIcon,
  BookmarkIcon,
  GlobeAltIcon,
  PaperClipIcon,
  ClipboardDocumentCheckIcon,
  ChevronDownIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const [jiraExpanded, setJiraExpanded] = useState(false);
  const [jiraDashboards, setJiraDashboards] = useState([
    { id: 1, name: 'Development Dashboard', url: 'https://jira.example.com/dashboard/1' },
    { id: 2, name: 'Release Dashboard', url: 'https://jira.example.com/dashboard/2' },
    { id: 3, name: 'Support Dashboard', url: 'https://jira.example.com/dashboard/3' }
  ]);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const toggleJiraExpanded = () => {
    setJiraExpanded(!jiraExpanded);
  };

  return (
    <div 
      className={`bg-secondary-dark text-white h-full overflow-y-auto transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-600">
        {!collapsed && <h1 className="text-2xl font-bold text-primary-light">Primus Lite</h1>}
        <button
          onClick={toggleCollapse}
          className="p-1 rounded-full hover:bg-gray-100 focus:outline-none"
        >
          {collapsed ? (
            <ChevronDoubleRightIcon className="h-6 w-6 text-primary" />
          ) : (
            <ChevronDoubleLeftIcon className="h-6 w-6 text-primary" />
          )}
        </button>
      </div>

      <nav className="mt-6">
        <ul>
          <li className="px-4 py-3">
            <Link
              to="/"
              className="flex items-center text-white hover:text-primary-light hover:bg-secondary-dark transition-colors px-2 py-1 rounded"
            >
              <HomeIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">Dashboard</span>}
            </Link>
          </li>

          <li className="px-4 py-3">
            <div 
              onClick={collapsed ? null : toggleJiraExpanded}
              className={`flex items-center justify-between text-gray-700 hover:text-primary transition-colors ${collapsed ? '' : 'cursor-pointer'}`}
            >
              <div className="flex items-center">
                <BookmarkIcon className="h-6 w-6" />
                {!collapsed && <span className="ml-3">Jira Dashboards</span>}
              </div>
              {!collapsed && (
                jiraExpanded ? 
                <ChevronUpIcon className="h-4 w-4" /> : 
                <ChevronDownIcon className="h-4 w-4" />
              )}
            </div>
            
            {!collapsed && jiraExpanded && (
              <ul className="mt-2 ml-8 space-y-2">
                {jiraDashboards.map(dashboard => (
                  <li key={dashboard.id}>
                    <a
                      href={dashboard.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-600 hover:text-primary transition-colors"
                    >
                      {dashboard.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className="px-4 py-3">
            <a
              href="https://servicenow.example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-700 hover:text-primary transition-colors"
            >
              <PaperClipIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">ServiceNow</span>}
            </a>
          </li>

          <li className="px-4 py-3">
            <a
              href="https://sharepoint.example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-700 hover:text-primary transition-colors"
            >
              <GlobeAltIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">SharePoint</span>}
            </a>
          </li>

          <li className="px-4 py-3">
            <Link
              to="/frequently-used"
              className="flex items-center text-gray-700 hover:text-primary transition-colors"
            >
              <BookmarkIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">Frequently Used</span>}
            </Link>
          </li>

          <li className="px-4 py-3">
            <Link
              to="/uploads"
              className="flex items-center text-gray-700 hover:text-primary transition-colors"
            >
              <PaperClipIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">Uploads/Team Share</span>}
            </Link>
          </li>

          <li className="px-4 py-3">
            <Link
              to="/my-tasks"
              className="flex items-center text-gray-700 hover:text-primary transition-colors"
            >
              <ClipboardDocumentCheckIcon className="h-6 w-6" />
              {!collapsed && <span className="ml-3">My Tasks</span>}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
