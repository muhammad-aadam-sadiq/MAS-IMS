import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Analytics({ totalValue = 0, healthRate = 0, barChartData, doughnutData, formatPKR }) {

  // ════ 1. DATA TRANSFORMATION (Bridging App.jsx data to Recharts) ════
  const barData = useMemo(() => {
    if (!barChartData || !barChartData.labels) return [];
    return barChartData.labels.map((label, index) => ({
      name: label,
      "Units": barChartData.datasets[0].data[index] || 0
    }));
  }, [barChartData]);

  const pieData = useMemo(() => {
    if (!doughnutData || !doughnutData.labels) return [];
    return doughnutData.labels.map((label, index) => ({
      name: label,
      value: doughnutData.datasets[0].data[index] || 0
    }));
  }, [doughnutData]);

  const pieColors = ['#10b981', '#f59e0b', '#f43f5e']; // Emerald (Ok), Amber (Low), Rose (Empty)

  // ════ 2. CALCULATED METRICS ════
  const totalCategories = barData.length;
  const itemsAtRisk = pieData.length > 0 ? (pieData[1]?.value || 0) + (pieData[2]?.value || 0) : 0;

  return (
    <div className="page active" id="analytics" style={{ paddingBottom: '40px' }}>
      
      {/* ════ HEADER ════ */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--slate-800)' }}>Analytics & Reports</h2>
        <p style={{ color: 'var(--muted)', marginTop: '4px' }}>Deep dive into your inventory performance and financial metrics.</p>
      </div>

      {/* ════ KPI SUMMARY CARDS ════ */}
      <div className="sg" style={{ marginBottom: '24px' }}>
        <div className="sc si">
          <div className="st"><span className="slbl">Total Asset Value</span><div className="sico ii">💰</div></div>
          <div className="snum" style={{ fontSize: '22px' }}>{formatPKR ? formatPKR(totalValue) : totalValue}</div>
          <div className="sft"><span className="cu">Capital tied in inventory</span></div>
        </div>

        <div className="sc" style={{ borderLeft: '4px solid var(--emerald)' }}>
          <div className="st"><span className="slbl">Stock Health Rate</span><div className="sico" style={{ background: '#ecfdf5', color: '#10b981' }}>❤️</div></div>
          <div className="snum">{healthRate}%</div>
          <div className="sft"><span className={healthRate > 80 ? "cu" : "cd"}>{healthRate > 80 ? 'Optimal' : 'Needs Improvement'}</span></div>
        </div>

        <div className="sc se">
          <div className="st"><span className="slbl">Active Categories</span><div className="sico ie">📁</div></div>
          <div className="snum">{totalCategories}</div>
          <div className="sft"><span>Distribution sectors</span></div>
        </div>

        <div className="sc sr">
          <div className="st"><span className="slbl">Items at Risk</span><div className="sico ir">⚠️</div></div>
          <div className="snum">{itemsAtRisk}</div>
          <div className="sft"><span className="cd">Low or out of stock</span></div>
        </div>
      </div>

      {/* ════ CHARTS ROW ════ */}
      <div className="scol" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        
        {/* BAR CHART: Units by Category */}
        <div className="card">
          <div className="ch">
            <div><h3 className="cht">Stock Distribution</h3><div className="chs">Total units currently held per category</div></div>
          </div>
          <div style={{ height: '320px', padding: '20px' }}>
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="Units" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>Not enough data to generate chart.</div>
            )}
          </div>
        </div>

        {/* DOUGHNUT CHART: Stock Health */}
        <div className="card">
          <div className="ch">
            <div><h3 className="cht">Inventory Status</h3><div className="chs">Health breakdown</div></div>
          </div>
          <div style={{ height: '320px', padding: '10px' }}>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />)}
                  </Pie>
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>No status data</div>
            )}
          </div>
        </div>
      </div>

      {/* ════ AUTOMATED INSIGHTS SECTION ════ */}
      <div className="card">
        <div className="ch">
          <div><h3 className="cht">System Insights</h3><div className="chs">Automated analysis of your current inventory</div></div>
        </div>
        <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          <div style={{ background: 'var(--slate-50)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--slate-800)' }}>
              <span>🩺</span> Health Assessment
            </h4>
            <p style={{ color: 'var(--slate-600)', fontSize: '14px', lineHeight: '1.6' }}>
              Your system health is currently at <strong>{healthRate}%</strong>. 
              {healthRate > 80 
                ? " This is an excellent rating, indicating the vast majority of your products are well-stocked and ready for distribution." 
                : healthRate > 50 
                ? " This is an average rating. You have a moderate amount of stock running low that requires your attention soon." 
                : " This is a critical rating. Immediate restocking is required to prevent major supply chain disruptions."}
            </p>
          </div>

          <div style={{ background: 'var(--slate-50)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--slate-800)' }}>
              <span>🎯</span> Action Items
            </h4>
            <ul style={{ color: 'var(--slate-600)', fontSize: '14px', lineHeight: '1.6', paddingLeft: '20px', margin: 0 }}>
              {itemsAtRisk > 0 ? (
                <>
                  <li>Prioritize restocking the <strong>{itemsAtRisk} items</strong> currently flagged as Low or Out of Stock.</li>
                  <li>Review the <strong>{pieData[2]?.value || 0} Out of Stock</strong> items to determine if they should be discontinued or reordered immediately.</li>
                </>
              ) : (
                <li>No immediate restock actions required. All tracked items are currently above minimum threshold levels.</li>
              )}
              <li>Total capital tied up in current active inventory is <strong>{formatPKR ? formatPKR(totalValue) : totalValue}</strong>.</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}