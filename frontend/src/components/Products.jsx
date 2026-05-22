import React, { useState } from 'react';

export default function Products({ products = [], categories = [], onEdit, onDelete }) {
  const safeProducts = Array.isArray(products) ? products : [];
  
  return (
    <div style={{ background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
      
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#1b2559', fontSize: '18px', fontWeight: '700' }}>Inventory Management</h3>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e9edf7' }}>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Product</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SKU</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Stock</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price</th>
              <th style={{ padding: '16px 12px', fontSize: '12px', color: '#a3aed1', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {safeProducts.map((p) => {
              const price = Number(p?.price) || 0;
              const qty = Number(p?.qty) || 0;
              const isLow = qty > 0 && qty < 10;
              const isEmpty = qty === 0;

              return (
                <tr key={p._id} style={{ borderBottom: '1px solid #f4f7fe' }}>
                  <td style={{ padding: '16px 12px', fontWeight: '700', color: '#1b2559', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>{p?.category?.includes('Electronic') ? '📱' : '📦'}</span> 
                    {p?.name}
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ background: '#f4f7fe', color: '#4318ff', padding: '4px 8px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', fontFamily: 'monospace' }}>
                      {p?.sku}
                    </span>
                  </td>
                  <td style={{ padding: '16px 12px', color: '#475569', fontWeight: '500' }}>{p?.category}</td>
                  <td style={{ padding: '16px 12px', fontWeight: '700', color: '#1b2559' }}>{qty}</td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ 
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: isEmpty ? '#fee2e2' : isLow ? '#fef3c7' : '#dcfce3', 
                      color: isEmpty ? '#ef4444' : isLow ? '#d97706' : '#16a34a',
                      padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700'
                    }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></span>
                      {isEmpty ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td style={{ padding: '16px 12px', color: '#475569', fontWeight: '500' }}>PKR {price.toLocaleString()}</td>
                  <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                    <button onClick={() => onEdit(p)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#a3aed1', marginRight: '10px' }}>✏️</button>
                    <button onClick={() => onDelete(p._id, p.name)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#a3aed1' }}>🗑️</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}