import React from 'react';

export default function Topbar({ currentPage, onAddProduct, onAddCategory }) {
  return (
    <header className="topbar">
      <hgroup className="tl">
        <h2 className="pt" style={{ textTransform: 'capitalize' }}>
          {currentPage}
        </h2>
      </hgroup>
      
      <menu className="tr" style={{ padding: 0, margin: 0, listStyle: 'none' }}>
        <li>
          {/* ════ STRICT PAGE CHECKS ════ */}
          {currentPage === 'products' && (
            <button className="btn btn-p" onClick={onAddProduct} aria-label="Add Product">
              ＋ Add Product
            </button>
          )}
          
          {currentPage === 'categories' && (
            <button className="btn btn-p" onClick={onAddCategory} aria-label="Add Category">
              ＋ Add Category
            </button>
          )}
        </li>
      </menu>
    </header>
  );
}