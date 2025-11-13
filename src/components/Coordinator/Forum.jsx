import React, { useState } from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const Forum = () => {
  const [topics, setTopics] = useState([
    {
      id: 1,
      title: 'Program Guidelines Discussion',
      author: 'John Smith',
      replies: 23,
      views: 156,
      lastActivity: '2 hours ago',
      isSticky: true,
    },
    {
      id: 2,
      title: 'Assessment Clarifications',
      author: 'Sarah Johnson',
      replies: 15,
      views: 89,
      lastActivity: '4 hours ago',
      isSticky: false,
    },
    {
      id: 3,
      title: 'Monthly Progress Updates',
      author: 'Mike Wilson',
      replies: 45,
      views: 230,
      lastActivity: '1 day ago',
      isSticky: false,
    },
  ]);

  const [newTopic, setNewTopic] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreateTopic = (e) => {
    e.preventDefault();
    // Add new topic logic here
    console.log('Creating new topic:', newTopic);
    setNewTopic('');
  };

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Discussion Forum</h1>
          <p className="mt-2 text-sm text-gray-600">Participate in discussions and share insights</p>
        </div>

        {/* Search and Create Topic */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <form onSubmit={handleCreateTopic} className="flex gap-2">
            <input
              type="text"
              placeholder="New topic title..."
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Create Topic
            </button>
          </form>
        </div>

        {/* Topics List */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="min-w-full">
            {topics
              .filter((topic) => topic.title.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((topic) => (
                <div key={topic.id} className={`p-4 border-b border-gray-200 hover:bg-gray-50 ${topic.isSticky ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        {topic.isSticky && <span className="px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full">Sticky</span>}
                        <h3 className="text-lg font-medium text-gray-900">{topic.title}</h3>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">Started by {topic.author}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">
                        {topic.replies} replies · {topic.views} views
                      </div>
                      <div className="text-sm text-gray-500">Last activity {topic.lastActivity}</div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Forum;