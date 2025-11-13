import React, { useState } from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const Templates = () => {
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: 'Assessment Form',
      category: 'forms',
      lastModified: '2025-10-01',
      status: 'active',
      usageCount: 156,
    },
    {
      id: 2,
      name: 'Certificate Template',
      category: 'certificates',
      lastModified: '2025-09-28',
      status: 'active',
      usageCount: 89,
    },
    {
      id: 3,
      name: 'Progress Report',
      category: 'reports',
      lastModified: '2025-09-25',
      status: 'draft',
      usageCount: 45,
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'forms', label: 'Forms' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'reports', label: 'Reports' },
    { id: 'letters', label: 'Letters' },
  ];

  const handleCreateTemplate = () => {
    // Add template creation logic
    console.log('Creating new template');
  };

  const handleEditTemplate = (id) => {
    // Add template editing logic
    console.log('Editing template:', id);
  };

  const handleDeleteTemplate = (id) => {
    setTemplates(templates.filter((template) => template.id !== id));
  };

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Templates</h1>
            <p className="mt-2 text-sm text-gray-600">Manage document templates and forms</p>
          </div>
          <button onClick={handleCreateTemplate} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Create Template
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input type="text" placeholder="Search templates..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">{template.name}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${template.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{template.status}</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500">
                    Category: <span className="capitalize">{template.category}</span>
                  </p>
                  <p className="text-sm text-gray-500">Last Modified: {template.lastModified}</p>
                  <p className="text-sm text-gray-500">Usage Count: {template.usageCount}</p>
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                  <button onClick={() => handleEditTemplate(template.id)} className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800">
                    Edit
                  </button>
                  <button onClick={() => handleDeleteTemplate(template.id)} className="px-3 py-1 text-sm text-red-600 hover:text-red-800">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Templates;