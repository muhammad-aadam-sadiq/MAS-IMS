import React from 'react';

export default function Categories({ categories = [], products = [] }) {
  
  const safeCategories = Array.isArray(categories) ? categories : [];
  const safeProducts = Array.isArray(products) ? products : [];

  // Reusable Stat Card to match your design
  const StatCard = ({ title, value }) => (
    <div style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', flex: 1 }}>
      <div style={{ color: '#a3aed1', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>{title}</div>
      <div style={{ color: '#06b6d4', fontSize: '32px', fontWeight: '800' }}>{value}</div>
    </div>
  );

  return (
    <div>
      {/* TOP STATS ROW */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
        <StatCard title="Total Categories" value={safeCategories.length} />
        <StatCard title="Total Products" value={safeProducts.length} />
        <StatCard title="Avg per Category" value={safeCategories.length ? Math.round(safeProducts.length / safeCategories.length) : 0} />
      </div>

      {/* CATEGORY GRID (Replaces the old ugly table!) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        
        {safeCategories.map((cat) => {
          // Calculate stats for this specific category
          const categoryProducts = safeProducts.filter(p => p.category === cat.name);
          const lowStockCount = categoryProducts.filter(p => Number(p?.qty) < 10).length;

          return (
            <div key={cat._id} style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column' }}>
              
              {/* Icon Box */}
              <div style={{ background: '#f4f7fe', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '16px' }}>
                {cat.icon || '🗂️'}
              </div>
              
              {/* Text Info */}
              <h3 style={{ margin: '0 0 8px 0', color: '#4318ff', fontSize: '18px', fontWeight: '700' }}>
                {cat.name}
              </h3>
              <p style={{ margin: '0 0 24px 0', color: '#a3aed1', fontSize: '13px', lineHeight: '1.5' }}>
                {cat.desc || 'No description provided for this category.'}
              </p>
              
              <div style={{ flex: 1 }}></div> {/* Pushes footer to bottom */}
              
              {/* Footer Stats */}
              <div style={{ display: 'flex', gap: '24px', borderTop: '1px solid #f4f7fe', paddingTop: '16px' }}>
                <div>
                  <div style={{ color: '#1b2559', fontSize: '18px', fontWeight: '800' }}>{categoryProducts.length}</div>
                  <div style={{ color: '#a3aed1', fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px' }}>PRODUCTS</div>
                </div>
                <div>
                  <div style={{ color: '#1b2559', fontSize: '18px', fontWeight: '800' }}>{lowStockCount}</div>
                  <div style={{ color: '#a3aed1', fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px' }}>LOW / OOS</div>
                </div>
              </div>
              
            </div>
          );
        })}

      </div>
    </div>
  );
}