import React from 'react';
import * as XLSX from 'xlsx';

export default function AuditLog({ auditLogs = [], auditFilter = '', setAuditFilter }) {
  
  const displayedLogs = auditFilter 
    ? auditLogs.filter(log => (log.action || '').toLowerCase().includes(auditFilter.toLowerCase()) || (log.type || '').toLowerCase().includes(auditFilter.toLowerCase()))
    : auditLogs;

  const generateReport = () => {
    if (!auditLogs || auditLogs.length === 0) return alert("No logs to export.");

    const reportData = displayedLogs.map(log => ({
      "Date": new Date(log.timestamp).toLocaleDateString(),
      "Time": new Date(log.timestamp).toLocaleTimeString(),
      "Type": log.type || 'SYSTEM',
      "Action": log.action || 'Unknown',
      "User": log.user || "System",
      "Details": log.detail || ''
    }));

    const worksheet = XLSX.utils.json_to_sheet(reportData);
    worksheet['!cols'] = [ {wch: 15}, {wch: 12}, {wch: 15}, {wch: 25}, {wch: 15}, {wch: 50} ];
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "System Audit Log");

    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `MAS_IMS_Audit_Report_${today}.xlsx`);
  };

  return (
    <div className="card active">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>System Audit Log</h3>
        <div>
          <input type="text" placeholder="Filter logs..." value={auditFilter} onChange={(e) => setAuditFilter(e.target.value)} style={{marginRight: '10px'}}/>
          <button onClick={generateReport}>📥 Download Excel Report</button>
        </div>
      </div>

      <table style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr><th>Timestamp</th><th>User</th><th>Type</th><th>Action</th><th>Details</th></tr>
        </thead>
        <tbody>
          {displayedLogs.map((log) => (
            <tr key={log._id}>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.user}</td>
              <td><b>{log.type}</b></td>
              <td>{log.action}</td>
              <td>{log.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}