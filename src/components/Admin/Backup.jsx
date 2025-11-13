import React, { useState } from 'react';
import Layout from '../Layout/Layout';

const Backup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [backupStatus, setBackupStatus] = useState(null);

  const handleCreateBackup = async () => {
    setIsLoading(true);
    try {
      // TODO: Implement backup API call
      // const response = await backupService.createBackup();
      
      // Simulasi untuk sementara
      setTimeout(() => {
        setBackupStatus({
          type: 'success',
          message: 'Backup berhasil dibuat!'
        });
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      setBackupStatus({
        type: 'error',
        message: 'Gagal membuat backup: ' + error.message
      });
      setIsLoading(false);
    }
  };

  const handleRestoreBackup = async () => {
    if (!window.confirm('Apakah Anda yakin ingin melakukan restore? Ini akan menimpa data yang ada.')) {
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement restore API call
      // const response = await backupService.restoreBackup();
      
      setTimeout(() => {
        setBackupStatus({
          type: 'success',
          message: 'Restore berhasil dilakukan!'
        });
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      setBackupStatus({
        type: 'error',
        message: 'Gagal melakukan restore: ' + error.message
      });
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="backup-container">
        <div className="page-header">
          <h1>Backup & Restore</h1>
          <p>Kelola backup database dan file sistem</p>
        </div>

        {backupStatus && (
          <div className={`alert alert-${backupStatus.type}`}>
            {backupStatus.message}
          </div>
        )}

        <div className="backup-actions">
          <div className="backup-card">
            <h3>🔒 Buat Backup</h3>
            <p>Buat backup lengkap dari database dan file sistem</p>
            <button 
              onClick={handleCreateBackup}
              disabled={isLoading}
              className="btn btn-primary"
            >
              {isLoading ? 'Memproses...' : 'Buat Backup Sekarang'}
            </button>
          </div>

          <div className="backup-card">
            <h3>♻️ Restore Backup</h3>
            <p>Kembalikan data dari backup yang tersedia</p>
            <button 
              onClick={handleRestoreBackup}
              disabled={isLoading}
              className="btn btn-warning"
            >
              {isLoading ? 'Memproses...' : 'Restore dari Backup'}
            </button>
          </div>
        </div>

        <div className="backup-history">
          <h3>Riwayat Backup</h3>
          <table className="backup-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Ukuran</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  Belum ada riwayat backup
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <style jsx>{`
          .backup-container {
            padding: 20px;
          }

          .page-header {
            margin-bottom: 30px;
          }

          .page-header h1 {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 8px;
          }

          .page-header p {
            color: #666;
          }

          .alert {
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 20px;
          }

          .alert-success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
          }

          .alert-error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
          }

          .backup-actions {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
          }

          .backup-card {
            background: white;
            border: 1px solid #e0e0e0;
            border-radius: 12px;
            padding: 24px;
          }

          .backup-card h3 {
            font-size: 18px;
            margin-bottom: 12px;
          }

          .backup-card p {
            color: #666;
            margin-bottom: 20px;
          }

          .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s;
          }

          .btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .btn-primary {
            background-color: #007bff;
            color: white;
          }

          .btn-primary:hover:not(:disabled) {
            background-color: #0056b3;
          }

          .btn-warning {
            background-color: #ffc107;
            color: #000;
          }

          .btn-warning:hover:not(:disabled) {
            background-color: #e0a800;
          }

          .backup-history {
            background: white;
            border: 1px solid #e0e0e0;
            border-radius: 12px;
            padding: 24px;
          }

          .backup-history h3 {
            font-size: 18px;
            margin-bottom: 20px;
          }

          .backup-table {
            width: 100%;
            border-collapse: collapse;
          }

          .backup-table th,
          .backup-table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e0e0e0;
          }

          .backup-table th {
            background-color: #f8f9fa;
            font-weight: 600;
            color: #333;
          }
        `}</style>
      </div>
    </Layout>
  );
};

export default Backup;