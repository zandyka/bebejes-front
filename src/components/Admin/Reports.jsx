import React, { useState } from 'react';
import { Chart } from '../Common/Chart';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('monthly');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: '',
  });

  const reportTypes = [
    { id: 'monthly', label: 'Monthly Summary' },
    { id: 'performance', label: 'Performance Report' },
    { id: 'attendance', label: 'Attendance Report' },
    { id: 'scores', label: 'Scoring Analysis' },
  ];

  const generateReport = () => {
    console.log('Generating report:', selectedReport, dateRange);
    // Add report generation logic here
  };

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Reports</h1>

        {/* Report Controls */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <button
            onClick={generateReport}
            className="mt-4 w-full md:w-auto px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Generate Report
          </button>
        </div>

        {/* Report Preview */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-medium text-gray-900 mb-6">Report Preview</h2>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500">Total Participants</h3>
              <p className="mt-2 text-2xl font-semibold text-gray-900">1,234</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500">Average Score</h3>
              <p className="mt-2 text-2xl font-semibold text-gray-900">85.7%</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500">Completion Rate</h3>
              <p className="mt-2 text-2xl font-semibold text-gray-900">92.3%</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500">Total Hours</h3>
              <p className="mt-2 text-2xl font-semibold text-gray-900">2,456</p>
            </div>
          </div>

          {/* Chart */}
          <div className="h-96">
            <Chart />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;