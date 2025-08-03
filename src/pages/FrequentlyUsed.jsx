import React, { useState, useEffect } from 'react';

// Component for displaying resources (links or files)
const ResourceBox = ({ resource, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const isFile = resource.type === 'file';
  
  const handleClick = () => {
    if (isFile) {
      setExpanded(!expanded);
    } else if (resource.url) {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 ${
        isFile ? 'border-blue-500 cursor-pointer' : 'border-green-500'
      }`}
      onClick={handleClick}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{resource.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{resource.description}</p>
          
          {isFile && (
            <div className="mt-2 text-xs text-gray-400">
              Click to {expanded ? 'hide' : 'view'} file
            </div>
          )}
          
          {!isFile && resource.url && (
            <div className="mt-2 text-xs text-primary">
              {resource.url}
            </div>
          )}
        </div>
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onDelete(resource.id);
          }}
          className="text-gray-400 hover:text-red-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      {isFile && expanded && (
        <div className="mt-4 p-4 bg-gray-50 rounded">
          {resource.fileType === 'pdf' ? (
            <div className="text-center">
              <p className="text-gray-500">PDF Viewer would be embedded here</p>
              <a 
                href={resource.fileUrl || '#'} 
                download 
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                Download PDF
              </a>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-500">Preview not available for this file type</p>
              <a 
                href={resource.fileUrl || '#'} 
                download 
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                Download File
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Modal for adding a new link
const AddLinkModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      type: 'link',
      name,
      url,
      description,
      id: Date.now()
    });
    setName('');
    setUrl('');
    setDescription('');
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Add New Link</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              Name
            </label>
            <input 
              id="name"
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="url">
              URL
            </label>
            <input 
              id="url"
              type="url" 
              value={url} 
              onChange={(e) => setUrl(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
              Description
            </label>
            <textarea 
              id="description"
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              rows="3" 
            />
          </div>
          
          <div className="flex justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded"
            >
              Add Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Modal for uploading a new file
const UploadFileModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    
    // In a real app, you would upload the file to a server or storage
    // For now, we'll just create a mock file object
    onAdd({
      type: 'file',
      name: name || file.name,
      description,
      fileType: file.name.split('.').pop().toLowerCase(),
      fileUrl: URL.createObjectURL(file), // This creates a temporary URL
      id: Date.now()
    });
    
    setName('');
    setFile(null);
    setDescription('');
    onClose();
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Upload File</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="file">
              File
            </label>
            <input 
              id="file"
              type="file" 
              onChange={handleFileChange} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              accept=".pdf,.docx,.xlsx,.pptx,.txt" 
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="file-name">
              Name (Optional)
            </label>
            <input 
              id="file-name"
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              placeholder="Leave blank to use filename" 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="file-description">
              Description
            </label>
            <textarea 
              id="file-description"
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              className="border rounded w-full py-2 px-3 text-gray-700" 
              rows="3" 
            />
          </div>
          
          <div className="flex justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded"
              disabled={!file}
            >
              Upload
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FrequentlyUsed = () => {
  const [resources, setResources] = useState([]);
  const [showAddLinkModal, setShowAddLinkModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  // Load resources from localStorage when component mounts
  useEffect(() => {
    const savedResources = localStorage.getItem('frequentlyUsedResources');
    if (savedResources) {
      setResources(JSON.parse(savedResources));
    }
  }, []);
  
  // Save resources to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('frequentlyUsedResources', JSON.stringify(resources));
  }, [resources]);
  
  const handleAddLink = (newLink) => {
    setResources([...resources, newLink]);
  };
  
  const handleAddFile = (newFile) => {
    setResources([...resources, newFile]);
  };
  
  const handleDeleteResource = (id) => {
    setResources(resources.filter(resource => resource.id !== id));
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Frequently Used Resources</h1>
        <div className="space-x-2">
          <button
            onClick={() => setShowAddLinkModal(true)}
            className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded inline-flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
            </svg>
            Add Link
          </button>
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded inline-flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            Upload File
          </button>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        {resources.map(resource => (
          <ResourceBox 
            key={resource.id} 
            resource={resource} 
            onDelete={handleDeleteResource} 
          />
        ))}
      </div>
      
      {resources.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No resources yet</h3>
          <p className="mt-1 text-gray-500">Get started by adding a link or uploading a file</p>
        </div>
      )}
      
      <AddLinkModal 
        isOpen={showAddLinkModal} 
        onClose={() => setShowAddLinkModal(false)} 
        onAdd={handleAddLink} 
      />
      
      <UploadFileModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)} 
        onAdd={handleAddFile} 
      />
    </div>
  );
};

export default FrequentlyUsed;
