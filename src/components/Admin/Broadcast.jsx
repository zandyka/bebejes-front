import React, { useState } from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const Broadcast = () => {
  const [message, setMessage] = useState('');
  const [recipients, setRecipients] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add broadcast logic here
    console.log('Broadcasting message:', message);
    console.log('To recipients:', recipients);
  };

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Broadcast Messages</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your broadcast message"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="recipients" className="block text-sm font-medium text-gray-700">
              Recipients
            </label>
            <select
              id="recipients"
              multiple
              value={recipients}
              onChange={(e) => setRecipients(Array.from(e.target.selectedOptions, (option) => option.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32"
            >
              <option value="all" className="py-1">
                All Users
              </option>
              <option value="participants" className="py-1">
                Participants
              </option>
              <option value="coordinators" className="py-1">
                Coordinators
              </option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
          >
            Send Broadcast
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default Broadcast;