import React from 'react';
import logoImg from '../assets/logo.png'; 

export default function Sidebar({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'products', icon: '📦', label: 'Products' },
    { id: 'categories', icon: '🗂️', label: 'Categories' }
  ];

  const reportItems = [
    { id: 'analytics', icon: '📈', label: 'Analytics' },
    { id: 'auditlog', icon: '📋', label: 'Audit Log' }
  ];

  return (
    <aside className="sidebar" aria-label="Sidebar">
      {/* ════ LOGO WITH VISIBLE ROUNDED CORNERS ════ */}
      <header className="logo" style={{ display: 'flex', justifyContent: 'center', padding: '0px 4px 32px 4px' }}>
        <img 
          src={logoImg} 
          alt="MAS IMS Logo" 
          style={{ 
            width: '100%', 
            height: 'auto', 
            objectFit: 'contain', 
            borderRadius: '16px', 
            backgroundColor: '#ffffff', /* 👈 Adds a white background so the rounding is visible! */
            padding: '12px' /* 👈 Gives the logo breathing room inside its new white box */
          }} 
        />
      </header>
      
      <nav aria-label="Main Navigation">
        <h2 className="nl" style={{ marginTop: '10px' }}>Inventory</h2>
        <menu className="ng" style={{ padding: 0, margin: 0, listStyle: 'none' }}>
          {navItems.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                className={`ni ${currentPage === item.id ? 'active' : ''}`} 
                onClick={(e) => { e.preventDefault(); setCurrentPage(item.id); }}
              >
                <span className="nib">{item.icon}</span>{item.label}
              </a>
            </li>
          ))}
        </menu>
      </nav>

      <nav aria-label="Reports Navigation">
        <h2 className="nl">Insights & Security</h2>
        <menu className="ng" style={{ padding: 0, margin: 0, listStyle: 'none' }}>
          {reportItems.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                className={`ni ${currentPage === item.id ? 'active' : ''}`} 
                onClick={(e) => { e.preventDefault(); setCurrentPage(item.id); }}
              >
                <span className="nib">{item.icon}</span>{item.label}
              </a>
            </li>
          ))}
        </menu>
      </nav>
    </aside>
  );
}