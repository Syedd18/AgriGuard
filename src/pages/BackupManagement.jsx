import { useState } from 'react';
import { HardDrive, Download, RotateCcw, Trash2, Clock, CheckCircle, Clock as ClockIcon } from 'lucide-react';
import { useAlerts } from '../context/AlertContext';

export default function BackupManagement() {
  const { addAlert } = useAlerts();
  const [backups, setBackups] = useState([
    { id: 1, name: 'Full Backup - 2024-01-15', size: '2.4 GB', status: 'completed', date: '2024-01-15 14:30', type: 'Full' },
    { id: 2, name: 'Incremental - 2024-01-14', size: '320 MB', status: 'completed', date: '2024-01-14 03:00', type: 'Incremental' },
    { id: 3, name: 'Full Backup - 2024-01-08', size: '2.1 GB', status: 'completed', date: '2024-01-08 14:15', type: 'Full' },
  ]);

  const [backupInProgress, setBackupInProgress] = useState(false);

  const [schedule] = useState({
    frequency: 'Daily',
    time: '03:00 AM',
    type: 'Incremental',
    retention: '30 days',
  });

  const handleFullBackup = () => {
    setBackupInProgress(true);
    addAlert({
      type: 'Full Backup Started',
      title: '🔄 Full Backup Initiated',
      message: 'Full backup process started. This may take a few minutes...',
      severity: 'info',
      persistent: false
    });
    
    setTimeout(() => {
      const newBackup = {
        id: backups.length + 1,
        name: `Full Backup - ${new Date().toISOString().split('T')[0]}`,
        size: '2.3 GB',
        status: 'completed',
        date: new Date().toLocaleString(),
        type: 'Full',
      };
      setBackups([newBackup, ...backups]);
      setBackupInProgress(false);
      addAlert({
        type: 'Full Backup Complete',
        title: '✅ Backup Completed',
        message: 'Full backup completed successfully!',
        severity: 'success',
        persistent: false
      });
    }, 3000);
  };

  const handleIncrementalBackup = () => {
    setBackupInProgress(true);
    addAlert({
      type: 'Incremental Backup Started',
      title: '🔄 Incremental Backup Initiated',
      message: 'Incremental backup process started...',
      severity: 'info',
      persistent: false
    });
    
    setTimeout(() => {
      const newBackup = {
        id: backups.length + 1,
        name: `Incremental - ${new Date().toISOString().split('T')[0]}`,
        size: '145 MB',
        status: 'completed',
        date: new Date().toLocaleString(),
        type: 'Incremental',
      };
      setBackups([newBackup, ...backups]);
      setBackupInProgress(false);
      addAlert({
        type: 'Incremental Backup Complete',
        title: '✅ Backup Completed',
        message: 'Incremental backup completed successfully!',
        severity: 'success',
        persistent: false
      });
    }, 2000);
  };

  const handleRestore = (backupId, backupName) => {
    addAlert({
      type: 'Restore Started',
      title: '🔁 Restoring Backup',
      message: `Restoring from ${backupName}... System will reload.`,
      severity: 'warning',
      persistent: false
    });
    setTimeout(() => {
      addAlert({
        type: 'Restore Complete',
        title: '✅ Restore Completed',
        message: 'System restore completed and reloaded!',
        severity: 'success',
        persistent: false
      });
    }, 2000);
  };

  const handleDelete = (backupId, backupName) => {
    setBackups(backups.filter(b => b.id !== backupId));
    addAlert({
      type: 'Backup Deleted',
      title: '🗑️ Backup Removed',
      message: `Backup "${backupName}" has been deleted.`,
      severity: 'info',
      persistent: false
    });
  };

  const handleDownload = (backupName) => {
    addAlert({
      type: 'Backup Download',
      title: '⬇️ Download Started',
      message: `Downloading ${backupName}... Check your downloads folder.`,
      severity: 'info',
      persistent: false
    });
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">💾 Backup Management</h1>
        <p className="text-gray-600">Manage system backups and recovery</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-600 font-medium">Total Backups</div>
          <div className="text-3xl font-bold text-blue-600 mt-2">{backups.length}</div>
          <p className="text-xs text-gray-500 mt-2">Available backups</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-600 font-medium">Backup Size</div>
          <div className="text-3xl font-bold text-green-600 mt-2">8.9 GB</div>
          <p className="text-xs text-gray-500 mt-2">Stored on cloud</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-600 font-medium">Last Backup</div>
          <div className="text-3xl font-bold text-purple-600 mt-2">2h ago</div>
          <p className="text-xs text-gray-500 mt-2">Incremental</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-sm text-gray-600 font-medium">Recovery</div>
          <div className="text-3xl font-bold text-orange-600 mt-2">100%</div>
          <p className="text-xs text-gray-500 mt-2">Available</p>
        </div>
      </div>

      {/* Backup Schedule */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Backup Schedule</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Frequency</p>
            <p className="font-medium text-gray-900">{schedule.frequency}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Time</p>
            <p className="font-medium text-gray-900">{schedule.time}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Backup Type</p>
            <p className="font-medium text-gray-900">{schedule.type}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Retention Period</p>
            <p className="font-medium text-gray-900">{schedule.retention}</p>
          </div>
        </div>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
          Edit Schedule
        </button>
      </div>

      {/* Backup History */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <HardDrive className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">Backup History</h2>
        </div>
        <div className="space-y-2">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Backup Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Size</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {backups.map((backup) => (
                  <tr key={backup.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900">{backup.name}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        backup.type === 'Full' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {backup.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{backup.size}</td>
                    <td className="py-3 px-4 text-gray-600">{backup.date}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800 flex items-center gap-1 w-fit">
                        <CheckCircle className="w-3 h-3" /> {backup.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleRestore(backup.id, backup.name)}
                          className="p-1 hover:bg-blue-100 rounded transition" 
                          title="Restore"
                        >
                          <RotateCcw className="w-4 h-4 text-blue-600" />
                        </button>
                        <button 
                          onClick={() => handleDownload(backup.name)}
                          className="p-1 hover:bg-green-100 rounded transition" 
                          title="Download"
                        >
                          <Download className="w-4 h-4 text-green-600" />
                        </button>
                        <button 
                          onClick={() => handleDelete(backup.id, backup.name)}
                          className="p-1 hover:bg-red-100 rounded transition" 
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button 
            onClick={handleFullBackup}
            disabled={backupInProgress}
            className="p-4 border border-gray-300 rounded-lg hover:bg-blue-50 transition font-medium text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {backupInProgress ? (
              <>
                <ClockIcon className="w-4 h-4 animate-spin" />
                Backing up...
              </>
            ) : (
              'Create Full Backup Now'
            )}
          </button>
          <button 
            onClick={handleIncrementalBackup}
            disabled={backupInProgress}
            className="p-4 border border-gray-300 rounded-lg hover:bg-green-50 transition font-medium text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {backupInProgress ? (
              <>
                <ClockIcon className="w-4 h-4 animate-spin" />
                Backing up...
              </>
            ) : (
              'Create Incremental Backup'
            )}
          </button>
          <button 
            className="p-4 border border-gray-300 rounded-lg hover:bg-purple-50 transition font-medium text-gray-900"
          >
            Restore from Backup
          </button>
        </div>
      </div>
    </div>
  );
}
