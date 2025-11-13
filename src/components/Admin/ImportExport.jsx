import React, { useState } from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const ImportExport = () => {
  const [importFile, setImportFile] = useState(null);
  const [exportType, setExportType] = useState('all');
  const [loading, setLoading] = useState(false);

  const handleImport = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Add import logic here
      console.log('Importing file:', importFile);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
    } catch (error) {
      console.error('Import failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      // Add export logic here
      console.log('Exporting data type:', exportType);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Import & Export Data</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Import Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Import Data</h2>
            <form onSubmit={handleImport} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select File</label>
                <input
                  type="file"
                  onChange={(e) => setImportFile(e.target.files[0])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  accept=".csv,.xlsx,.xls"
                />
              </div>
              <button
                type="submit"
                disabled={!importFile || loading}
                className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
                  ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} 
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out`}
              >
                {loading ? 'Importing...' : 'Import'}
              </button>
            </form>
          </div>

          {/* Export Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Export Data</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Data Type</label>
                <select value={exportType} onChange={(e) => setExportType(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="all">All Data</option>
                  <option value="users">Users</option>
                  <option value="participants">Participants</option>
                  <option value="scores">Scores</option>
                  <option value="attendance">Attendance</option>
                </select>
              </div>
              <button
                onClick={handleExport}
                disabled={loading}
                className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
                  ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} 
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out`}
              >
                {loading ? 'Exporting...' : 'Export'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ImportExport;