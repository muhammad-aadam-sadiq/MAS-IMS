import React, { useState } from 'react';
import { useInventory } from './hooks/useInventory';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Categories from './components/Categories';
import Analytics from './components/Analytics';
import AuditLog from './components/AuditLog';

export default function App() {
  const { products, categories, auditLogs, loading, refreshData, logSystemEvent } = useInventory();
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [auditFilter, setAuditFilter] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', sku: '', category: '', qty: 0, price: 0 });
  const [formErrors, setFormErrors] = useState({}); 

  const lowCount = products.filter(p => p.qty > 0 && p.qty < 10).length;
  const emptyCount = products.filter(p => p.qty === 0).length;

  const openModal = (product = null) => {
    setFormErrors({}); 
    if (product) {
      setEditingId(product._id);
      setFormData(product);
    } else {
      setEditingId(null);
      setFormData({ name: '', sku: '', category: categories[0]?.name || '', qty: 0, price: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name || String(formData.name).trim() === '') errors.name = "Required";
    if (!formData.sku || String(formData.sku).trim() === '') errors.sku = "Required";
    if (!formData.category || String(formData.category).trim() === '') errors.category = "Required";
    if (formData.qty === '' || formData.qty === null || Number(formData.qty) < 0) errors.qty = "Invalid";
    if (formData.price === '' || formData.price === null || Number(formData.price) < 0) errors.price = "Invalid";

    if (Object.keys(errors).length > 0) return setFormErrors(errors);
    setFormErrors({});
    
    const url = editingId ? `http://localhost:5000/api/products/${editingId}` : 'http://localhost:5000/api/products';            
    const method = editingId ? 'PUT' : 'POST';
    
    try {
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (res.ok) { 
        setIsModalOpen(false);
        logSystemEvent(editingId ? 'Product Edited' : 'Product Added', `${formData.name} was saved`, editingId ? 'EDIT' : 'ADD');
        refreshData(); 
      }
    } catch (err) { console.error("Error:", err); }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
      logSystemEvent('Product Deleted', `${name} was removed`, 'DELETE');
      refreshData();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Database...</div>;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f7fe', fontFamily: "'Inter', sans-serif" }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', background: '#0b1437', color: '#a3aed1', padding: '24px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', textAlign: 'center', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <h2 style={{ margin: 0, color: '#1b2559', fontSize: '20px', fontWeight: '800' }}>MAS IMS</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '1.5px', color: '#818cf8', marginBottom: '8px', paddingLeft: '16px' }}>INVENTORY</div>
          
          <button onClick={() => setCurrentPage('dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '600', transition: '0.2s', background: currentPage === 'dashboard' ? 'linear-gradient(135deg, #4318ff 0%, #3b82f6 100%)' : 'transparent', color: currentPage === 'dashboard' ? 'white' : '#a3aed1' }}>
            📊 Dashboard
          </button>
          
          <button onClick={() => setCurrentPage('products')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '600', transition: '0.2s', background: currentPage === 'products' ? 'linear-gradient(135deg, #4318ff 0%, #3b82f6 100%)' : 'transparent', color: currentPage === 'products' ? 'white' : '#a3aed1' }}>
            📦 Products
          </button>

          <button onClick={() => setCurrentPage('categories')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '600', transition: '0.2s', background: currentPage === 'categories' ? 'linear-gradient(135deg, #4318ff 0%, #3b82f6 100%)' : 'transparent', color: currentPage === 'categories' ? 'white' : '#a3aed1' }}>
            🗂️ Categories
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '1.5px', color: '#818cf8', marginBottom: '8px', paddingLeft: '16px' }}>INSIGHTS & SECURITY</div>
          
          <button onClick={() => setCurrentPage('analytics')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '600', transition: '0.2s', background: currentPage === 'analytics' ? 'linear-gradient(135deg, #4318ff 0%, #3b82f6 100%)' : 'transparent', color: currentPage === 'analytics' ? 'white' : '#a3aed1' }}>
            📈 Analytics
          </button>

          <button onClick={() => setCurrentPage('audit')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '15px', fontWeight: '600', transition: '0.2s', background: currentPage === 'audit' ? 'linear-gradient(135deg, #4318ff 0%, #3b82f6 100%)' : 'transparent', color: currentPage === 'audit' ? 'white' : '#a3aed1' }}>
            📋 Audit Log
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        
        {/* HEADER AREA */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ margin: 0, fontSize: '28px', color: '#1b2559', fontWeight: '700', textTransform: 'capitalize' }}>
            {currentPage}
          </h1>
          
          {currentPage === 'products' && (
            <button onClick={() => openModal()} style={{ background: '#4318ff', color: 'white', padding: '10px 20px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 10px rgba(67, 24, 255, 0.2)' }}>
              + Add Product
            </button>
          )}
        </div>

        {/* PAGE CONTENT */}
        {currentPage === 'dashboard' && <Dashboard products={products} auditLogs={auditLogs} lowCount={lowCount} emptyCount={emptyCount} />}
        {currentPage === 'products' && <Products products={products} categories={categories} onEdit={openModal} onDelete={handleDeleteProduct} />}
        {currentPage === 'categories' && <Categories categories={categories} products={products} />}
        {currentPage === 'analytics' && <Analytics />}
        {currentPage === 'audit' && <AuditLog auditLogs={auditLogs} auditFilter={auditFilter} setAuditFilter={setAuditFilter} />}
      </main>

      {/* RESTORED AND UPGRADED MODAL */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(11, 20, 55, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', padding: '32px', borderRadius: '24px', width: '100%', maxWidth: '450px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            
            <h3 style={{ margin: '0 0 24px 0', color: '#1b2559', fontSize: '22px', fontWeight: '700' }}>
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h3>
            
            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {formErrors.server && (
                <div style={{ background: '#fef2f2', color: '#ef4444', padding: '12px', borderRadius: '8px', fontSize: '14px', border: '1px solid #fecaca' }}>
                  ⚠️ {formErrors.server}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#8f9bba' }}>Product Name</label>
                <input type="text" value={formData.name} onChange={e => { setFormData({...formData, name: e.target.value}); if (formErrors.name) setFormErrors({...formErrors, name: null}); }} style={{ borderColor: formErrors.name ? '#ef4444' : '#e9edf7', padding: '12px', borderRadius: '12px', borderStyle: 'solid', borderWidth: '1px', outline: 'none', fontSize: '14px', color: '#1b2559', fontWeight: '500' }} />
                {formErrors.name && <span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '500' }}>{formErrors.name}</span>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#8f9bba' }}>SKU</label>
                <input type="text" value={formData.sku} onChange={e => { setFormData({...formData, sku: e.target.value}); if (formErrors.sku) setFormErrors({...formErrors, sku: null}); }} disabled={editingId !== null} style={{ borderColor: formErrors.sku ? '#ef4444' : '#e9edf7', padding: '12px', borderRadius: '12px', borderStyle: 'solid', borderWidth: '1px', background: editingId ? '#f4f7fe' : 'white', outline: 'none', fontSize: '14px', color: '#1b2559', fontWeight: '500' }} />
                {formErrors.sku && <span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '500' }}>{formErrors.sku}</span>}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#8f9bba' }}>Category</label>
                <select value={formData.category} onChange={e => { setFormData({...formData, category: e.target.value}); if (formErrors.category) setFormErrors({...formErrors, category: null}); }} style={{ borderColor: formErrors.category ? '#ef4444' : '#e9edf7', padding: '12px', borderRadius: '12px', borderStyle: 'solid', borderWidth: '1px', backgroundColor: 'white', outline: 'none', fontSize: '14px', color: '#1b2559', fontWeight: '500' }}>
                  <option value="" disabled>Select a Category...</option>
                  {categories.map(cat => <option key={cat._id} value={cat.name}>{cat.name}</option>)}
                </select>
                {formErrors.category && <span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '500' }}>{formErrors.category}</span>}
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: '#8f9bba' }}>Quantity</label>
                  <input type="number" value={formData.qty} onChange={e => { setFormData({...formData, qty: e.target.value}); if (formErrors.qty) setFormErrors({...formErrors, qty: null}); }} style={{ borderColor: formErrors.qty ? '#ef4444' : '#e9edf7', padding: '12px', borderRadius: '12px', borderStyle: 'solid', borderWidth: '1px', outline: 'none', fontSize: '14px', color: '#1b2559', fontWeight: '500' }} />
                  {formErrors.qty && <span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '500' }}>{formErrors.qty}</span>}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: '#8f9bba' }}>Price (PKR)</label>
                  <input type="number" value={formData.price} onChange={e => { setFormData({...formData, price: e.target.value}); if (formErrors.price) setFormErrors({...formErrors, price: null}); }} style={{ borderColor: formErrors.price ? '#ef4444' : '#e9edf7', padding: '12px', borderRadius: '12px', borderStyle: 'solid', borderWidth: '1px', outline: 'none', fontSize: '14px', color: '#1b2559', fontWeight: '500' }} />
                  {formErrors.price && <span style={{ color: '#ef4444', fontSize: '12px', fontWeight: '500' }}>{formErrors.price}</span>}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="submit" style={{ flex: 1, background: '#4318ff', color: 'white', padding: '14px', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '700', fontSize: '15px', boxShadow: '0 4px 10px rgba(67, 24, 255, 0.2)' }}>
                  Save Product
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '14px', background: '#f4f7fe', color: '#475569', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '700', fontSize: '15px' }}>
                  Cancel
                </button>
              </div>
              
            </form>
          </div>
        </div>
      )}
    </div>
  );
}