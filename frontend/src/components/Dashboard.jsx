import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

// ════════════════════════════════════════════════════════════
// MODERN SUB-COMPONENTS
// ════════════════════════════════════════════════════════════
const StatCard = ({ title, value, icon, theme, iconTheme, trendText, trendClass }) => (
  <div className={`sc ${theme}`}>
    <div className="st">
      <span className="slbl">{title}</span>
      <div className={`sico ${iconTheme}`}>{icon}</div>
    </div>
    <div className="snum">{value}</div>
    {/* Simplified this line to prevent string-splitting crashes */}
    <div className="sft">
      <span className={trendClass}>{trendText}</span>
    </div>
  </div>
);

const ActivityItem = ({ log, formatTime }) => (
  <div className="al-item">
    <div className="al-dot-col">
      <div className="al-dot" style={{ color: log?.type === 'DELETE' ? 'var(--rose)' : log?.type === 'ADD' ? 'var(--emerald)' : 'var(--indigo)' }}></div>
      <div className="al-line"></div>
    </div>
    <div className="al-body">
      <div className="al-action">{log?.action || 'System Event'}</div>
      <div className="al-detail">{log?.detail}</div>
      <div className="al-meta">
        <span className="al-type" style={{ background: 'var(--slate-100)', color: 'var(--slate-600)' }}>{log?.type || 'INFO'}</span>
        <span>{formatTime && log?.timestamp ? formatTime(log.timestamp) : log?.timestamp ? new Date(log.timestamp).toLocaleTimeString() : ''}</span>
      </div>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════
// MAIN DASHBOARD COMPONENT
// ════════════════════════════════════════════════════════════
export default function Dashboard({ products = [], auditLogs = [], okCount = 0, lowCount = 0, emptyCount = 0, formatTime }) {
  
  // 0. ABSOLUTE SAFETY NETS (Prevents crashes if props are null)
  const safeProducts = Array.isArray(products) ? products : [];
  const safeLogs = Array.isArray(auditLogs) ? auditLogs : [];

  // 1. Calculate Live Data dynamically (Forcing Numbers to prevent NaN crashes in Charts)
  const totalValue = useMemo(() => {
    return safeProducts.reduce((sum, p) => {
      const price = Number(p?.price) || 0;
      const qty = Number(p?.qty) || 0;
      return sum + (price * qty);
    }, 0);
  }, [safeProducts]);

  const recentProducts = useMemo(() => [...safeProducts].reverse().slice(0, 5), [safeProducts]);
  const recentActivity = useMemo(() => [...safeLogs].slice(0, 5), [safeLogs]);
  
  // 2. Generate Category Distribution for the Pie Chart
  const categoryData = useMemo(() => {
    const counts = safeProducts.reduce((acc, p) => {
      const cat = p?.category || 'Uncategorized';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    
    const colors = ['#4f46e5', '#06b6d4', '#f59e0b', '#f43f5e', '#10b981', '#8b5cf6'];
    return Object.keys(counts).map((key, index) => ({
      name: key,
      value: counts[key],
      color: colors[index % colors.length]
    }));
  }, [safeProducts]);

  // 3. Mock Trend Data (Guaranteed to be valid numbers)
  const mockTrendData = [
    { name: 'Mon', value: Number((totalValue * 0.85).toFixed(0)) || 0 }, 
    { name: 'Tue', value: Number((totalValue * 0.9).toFixed(0)) || 0 },
    { name: 'Wed', value: Number((totalValue * 0.88).toFixed(0)) || 0 }, 
    { name: 'Thu', value: Number((totalValue * 0.95).toFixed(0)) || 0 },
    { name: 'Fri', value: Number((totalValue * 0.98).toFixed(0)) || 0 }, 
    { name: 'Sat', value: Number(totalValue) || 0 },
  ];

  return (
    <div className="page active" id="dashboard">
      
      {/* ════ STAT CARDS ROW ════ */}
      <div className="sg">
        <StatCard title="Total Products" value={safeProducts.length} icon="📦" theme="si" iconTheme="ii" trendText="Live inventory count" trendClass="cu" />
        <StatCard title="Total Value" value={`PKR ${totalValue.toLocaleString()}`} icon="💰" theme="se" iconTheme="ie" trendText="Current Asset Value" trendClass="cu" />
        <StatCard title="Low Stock" value={lowCount} icon="⚠️" theme="sa" iconTheme="ia" trendText={lowCount > 0 ? "Action Required" : "Healthy Stock"} trendClass={lowCount > 0 ? "cd" : "cu"} />
        <StatCard title="Out of Stock" value={emptyCount} icon="🚫" theme="sr" iconTheme="ir" trendText={emptyCount > 0 ? "Restock Needed" : "All clear"} trendClass={emptyCount > 0 ? "cd" : "cu"} />
      </div>

      {/* ════ CHARTS ROW ════ */}
      <div className="scol" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '24px' }}>
        
        {/* AREA CHART */}
        <div className="card">
          <div className="ch">
            <div>
              <h3 className="cht">Inventory Value Trend</h3>
              <div className="chs">Estimated asset value over the last 7 days</div>
            </div>
          </div>
          <div style={{ height: '280px', padding: '20px' }}>
            <ResponsiveContainer width="99%" height="100%">
              <AreaChart data={mockTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} tickFormatter={(val) => `${val >= 1000 ? (val/1000).toFixed(1) + 'k' : val}`} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} formatter={(value) => `PKR ${Math.round(value).toLocaleString()}`} />
                <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="card">
          <div className="ch">
            <div><h3 className="cht">By Category</h3><div className="chs">Live distribution</div></div>
          </div>
          <div style={{ height: '280px', padding: '10px' }}>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="99%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>No category data</div>
            )}
          </div>
        </div>
      </div>

      {/* ════ LISTS ROW ════ */}
      <div className="scol" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '24px', paddingBottom: '40px' }}>
        
        {/* RECENT INVENTORY TABLE */}
        <div className="card">
          <div className="ch">
            <div><h3 className="cht">Recently Added Products</h3><div className="chs">Latest items pushed to the database</div></div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '15px' }}>Product</th>
                  <th style={{ padding: '15px' }}>SKU</th>
                  <th style={{ padding: '15px' }}>Price</th>
                  <th style={{ padding: '15px' }}>Qty</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.length > 0 ? recentProducts.map((item, index) => (
                  <tr key={item?._id || index} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '15px' }}>
                      <div style={{ fontWeight: '600', color: 'var(--slate-800)' }}>{item?.name || 'Unknown'}</div>
                      <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item?.category || 'No Category'}</div>
                    </td>
                    <td style={{ padding: '15px', color: 'var(--slate-600)' }}>{item?.sku || '-'}</td>
                    <td style={{ padding: '15px', fontWeight: '500' }}>PKR {(Number(item?.price) || 0).toLocaleString()}</td>
                    <td style={{ padding: '15px' }}>
                      <span className={`badge ${item?.qty === 0 ? 'b-empty' : item?.qty < 10 ? 'b-low' : 'b-ok'}`}>
                        {item?.qty || 0} in stock
                      </span>
                    </td>
                  </tr>
                )) : <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: 'var(--muted)' }}>No products found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {/* ACTIVITY TIMELINE */}
        <div className="card">
          <div className="ch">
            <div><h3 className="cht">Recent Activity</h3><div className="chs">Latest system events</div></div>
          </div>
          <div className="audit-timeline" style={{ padding: '20px' }}>
            {recentActivity.length > 0 ? recentActivity.map((log, i) => (
              <ActivityItem key={log?._id || i} log={log} formatTime={formatTime} />
            )) : <div style={{ color: 'var(--muted)', textAlign: 'center' }}>No recent activity.</div>}
          </div>
        </div>

      </div>
    </div>
  );
}