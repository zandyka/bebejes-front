import React from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

function AdminBatchManagement() {
  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div>
        <h1>Batch Management</h1>
        <p>Halaman untuk mengelola batch akan muncul di sini.</p>
      </div>
    </Layout>
  );
}

export default AdminBatchManagement;