import React, { useState, useEffect, useContext } from 'react';
import Layout from '../Layout/Layout';
import { AuthContext } from '../../context/AuthContext';
import { 
  MessageSquare, Search, Plus, Pin, Users, Eye, 
  ThumbsUp, Clock, Filter, BookOpen, Award,
  TrendingUp, Star, Hash
} from 'lucide-react';

const Forum = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [topics, setTopics] = useState([]);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'general'
  });
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFilter, setSelectedFilter] = useState('all'); // all, my-posts, unanswered

  // Data dummy untuk forum
  const topicsData = [
    {
      id: 1,
      title: 'Panduan Memulai Pemrograman Web Dasar',
      author: 'Ahmad Wijaya',
      authorRole: 'Koordinator',
      content: 'Halo semua! Di thread ini kita akan diskusi tentang dasar-dasar pemrograman web. Silakan tanyakan hal-hal yang belum jelas dari modul pertama.',
      date: '2024-03-15',
      lastActivity: '2024-03-16',
      replies: 12,
      views: 145,
      likes: 8,
      isSticky: true,
      isLocked: false,
      category: 'web-development',
      tags: ['pemrograman-web', 'html-css', 'javascript']
    },
    {
      id: 2,
      title: 'Kesulitan memahami Normalisasi Database',
      author: 'Siti Rahma',
      authorRole: 'Peserta',
      content: 'Saya mengalami kesulitan dalam memahami konsep normalisasi database, khususnya dari 1NF ke 3NF. Ada yang bisa bantu jelaskan dengan contoh sederhana?',
      date: '2024-03-14',
      lastActivity: '2024-03-15',
      replies: 7,
      views: 89,
      likes: 3,
      isSticky: false,
      isLocked: false,
      category: 'database',
      tags: ['database', 'normalisasi', 'sql']
    },
    {
      id: 3,
      title: 'Best Practices untuk UI/UX Design Project',
      author: 'Budi Santoso',
      authorRole: 'Koordinator',
      content: 'Berbagi tips dan best practices dalam mendesain interface yang user-friendly untuk project akhir. Diskusi terbuka untuk semua peserta!',
      date: '2024-03-13',
      lastActivity: '2024-03-14',
      replies: 15,
      views: 203,
      likes: 12,
      isSticky: true,
      isLocked: false,
      category: 'design',
      tags: ['ui-ux', 'design-thinking', 'figma']
    },
    {
      id: 4,
      title: 'Error saat Setup React Native Environment',
      author: 'Dewi Lestari',
      authorRole: 'Peserta',
      content: 'Saya mengalami error "SDK location not found" saat mencoba setup React Native. Sudah coba beberapa solusi dari dokumentasi tapi masih belum berhasil. Ada yang pernah mengalami?',
      date: '2024-03-12',
      lastActivity: '2024-03-12',
      replies: 0,
      views: 34,
      likes: 1,
      isSticky: false,
      isLocked: false,
      category: 'mobile-dev',
      tags: ['react-native', 'setup', 'troubleshooting']
    },
    {
      id: 5,
      title: 'Sharing Pengalaman Interview Kerja',
      author: 'Mike Wilson',
      authorRole: 'Alumni',
      content: 'Mau sharing pengalaman interview kerja di perusahaan tech. Apa saja yang perlu dipersiapkan dan tips-tips untuk sukses dalam technical interview.',
      date: '2024-03-11',
      lastActivity: '2024-03-13',
      replies: 23,
      views: 312,
      likes: 18,
      isSticky: false,
      isLocked: false,
      category: 'career',
      tags: ['interview', 'karir', 'tips']
    },
    {
      id: 6,
      title: 'Pengumuman: Jadwal Ujian Tengah Semester',
      author: 'Administrator',
      authorRole: 'Administrator',
      content: 'Diinformasikan kepada seluruh peserta bahwa Ujian Tengah Semester akan dilaksanakan pada tanggal 25 Maret 2024. Silakan persiapkan diri dengan baik.',
      date: '2024-03-10',
      lastActivity: '2024-03-10',
      replies: 5,
      views: 178,
      likes: 4,
      isSticky: true,
      isLocked: true,
      category: 'announcement',
      tags: ['pengumuman', 'uts', 'jadwal']
    }
  ];

  const categories = [
    { id: 'all', label: 'Semua Kategori', icon: Hash, count: topicsData.length },
    { id: 'web-development', label: 'Web Development', icon: BookOpen, count: topicsData.filter(t => t.category === 'web-development').length },
    { id: 'database', label: 'Database', icon: Award, count: topicsData.filter(t => t.category === 'database').length },
    { id: 'design', label: 'UI/UX Design', icon: Star, count: topicsData.filter(t => t.category === 'design').length },
    { id: 'mobile-dev', label: 'Mobile Dev', icon: TrendingUp, count: topicsData.filter(t => t.category === 'mobile-dev').length },
    { id: 'career', label: 'Karir', icon: Users, count: topicsData.filter(t => t.category === 'career').length },
    { id: 'announcement', label: 'Pengumuman', icon: Pin, count: topicsData.filter(t => t.category === 'announcement').length }
  ];

  const forumStats = {
    totalTopics: topicsData.length,
    totalReplies: topicsData.reduce((acc, topic) => acc + topic.replies, 0),
    activeUsers: 45,
    newToday: topicsData.filter(t => t.date === new Date().toISOString().split('T')[0]).length
  };

  useEffect(() => {
    // Simulasi loading data
    const timer = setTimeout(() => {
      setTopics(topicsData);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmitPost = (e) => {
    e.preventDefault();
    const post = {
      id: topics.length + 1,
      ...newPost,
      author: user?.full_name || 'Peserta',
      authorRole: 'Peserta',
      date: new Date().toISOString().split('T')[0],
      lastActivity: new Date().toISOString().split('T')[0],
      replies: 0,
      views: 0,
      likes: 0,
      isSticky: false,
      isLocked: false,
      tags: []
    };
    
    setTopics([post, ...topics]);
    setNewPost({ title: '', content: '', category: 'general' });
    setShowNewPostForm(false);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'web-development': 'bg-blue-100 text-blue-800',
      'database': 'bg-green-100 text-green-800',
      'design': 'bg-purple-100 text-purple-800',
      'mobile-dev': 'bg-orange-100 text-orange-800',
      'career': 'bg-red-100 text-red-800',
      'announcement': 'bg-yellow-100 text-yellow-800',
      'general': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.general;
  };

  const getRoleColor = (role) => {
    const colors = {
      'Administrator': 'bg-red-100 text-red-800',
      'Koordinator': 'bg-blue-100 text-blue-800',
      'Peserta': 'bg-green-100 text-green-800',
      'Alumni': 'bg-purple-100 text-purple-800'
    };
    return colors[role] || colors.Peserta;
  };

  const filteredTopics = topics.filter((topic) => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         topic.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    
    let matchesFilter = true;
    if (selectedFilter === 'my-posts') {
      matchesFilter = topic.author === (user?.full_name || 'Peserta');
    } else if (selectedFilter === 'unanswered') {
      matchesFilter = topic.replies === 0;
    }
    
    return matchesSearch && matchesCategory && matchesFilter;
  });

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Forum Diskusi 💬
              </h1>
              <p className="text-blue-100">
                Berbagi pengetahuan, bertanya, dan berdiskusi dengan peserta lainnya
              </p>
            </div>
            <MessageSquare className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        {/* Forum Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600">{forumStats.totalTopics}</div>
            <div className="text-sm text-gray-600">Total Topik</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600">{forumStats.totalReplies}</div>
            <div className="text-sm text-gray-600">Total Balasan</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-purple-600">{forumStats.activeUsers}</div>
            <div className="text-sm text-gray-600">Pengguna Aktif</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className="text-2xl font-bold text-orange-600">{forumStats.newToday}</div>
            <div className="text-sm text-gray-600">Baru Hari Ini</div>
          </div>
        </div>

        {/* Search and Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari topik diskusi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="flex gap-2">
              <select 
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">Semua Topik</option>
                <option value="my-posts">Postingan Saya</option>
                <option value="unanswered">Belum Dijawab</option>
              </select>
              
              <button 
                onClick={() => setShowNewPostForm(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Buat Topik</span>
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Kategori Diskusi</h2>
            <Filter className="w-5 h-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{category.label}</div>
                      <div className="text-sm text-gray-500">{category.count} topik</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topics List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">
              {selectedCategory === 'all' ? 'Semua Topik' : categories.find(c => c.id === selectedCategory)?.label}
              <span className="text-sm font-normal text-gray-500 ml-2">
                ({filteredTopics.length} topik)
              </span>
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredTopics.length > 0 ? (
              filteredTopics.map((topic) => (
                <div 
                  key={topic.id} 
                  className={`p-6 hover:bg-gray-50 transition-colors cursor-pointer ${
                    topic.isSticky ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-semibold">
                          {topic.author.charAt(0)}
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          {topic.isSticky && (
                            <span className="flex items-center space-x-1 px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full">
                              <Pin className="w-3 h-3" />
                              <span>Sticky</span>
                            </span>
                          )}
                          {topic.isLocked && (
                            <span className="px-2 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full">
                              🔒 Terkunci
                            </span>
                          )}
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                            {topic.title}
                          </h3>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{topic.content}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className={`px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(topic.category)}`}>
                            {categories.find(c => c.id === topic.category)?.label}
                          </span>
                          {topic.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-1 text-xs text-gray-500 bg-gray-100 rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <span className={`px-2 py-1 text-xs rounded-full ${getRoleColor(topic.authorRole)}`}>
                              {topic.authorRole}
                            </span>
                            <span>Oleh: {topic.author}</span>
                          </span>
                          <span>📅 {new Date(topic.date).toLocaleDateString('id-ID')}</span>
                          <span className="flex items-center space-x-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{topic.replies} balasan</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{topic.views} dilihat</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{topic.likes} suka</span>
                          </span>
                          {topic.lastActivity !== topic.date && (
                            <span className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>Aktif: {new Date(topic.lastActivity).toLocaleDateString('id-ID')}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="hidden md:flex flex-col items-center space-y-2 ml-4">
                      <div className="text-center p-2 bg-gray-50 rounded-lg min-w-16">
                        <div className="text-lg font-bold text-gray-900">{topic.replies}</div>
                        <div className="text-xs text-gray-500">Balasan</div>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg min-w-16">
                        <div className="text-lg font-bold text-gray-900">{topic.views}</div>
                        <div className="text-xs text-gray-500">Dilihat</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Tidak ada topik yang ditemukan</p>
                <p className="text-sm text-gray-400 mt-1">Coba ubah pencarian atau filter</p>
              </div>
            )}
          </div>
        </div>

        {/* New Post Form Modal */}
        {showNewPostForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Buat Topik Baru</h2>
                <button 
                  onClick={() => setShowNewPostForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleSubmitPost} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Judul Topik
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan judul topik diskusi..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kategori
                  </label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="general">Umum</option>
                    <option value="web-development">Web Development</option>
                    <option value="database">Database</option>
                    <option value="design">UI/UX Design</option>
                    <option value="mobile-dev">Mobile Development</option>
                    <option value="career">Karir</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Konten
                  </label>
                  <textarea
                    placeholder="Tulis isi topik diskusi Anda..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    rows="8"
                    required
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setShowNewPostForm(false)}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800 font-medium"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                  >
                    Posting Topik
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Forum;