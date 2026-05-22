import { useState, useEffect, useCallback } from 'react';

export function useInventory() {
  const [data, setData] = useState({ products: [], categories: [], auditLogs: [] });
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [prodRes, catRes, auditRes] = await Promise.all([
        fetch('http://localhost:5000/api/products'),
        fetch('http://localhost:5000/api/categories'),
        fetch('http://localhost:5000/api/audit')
      ]);

      setData({
        products: await prodRes.json(),
        categories: await catRes.json(),
        auditLogs: await auditRes.json()
      });
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const logSystemEvent = async (action, detail, type, color) => {
    try {
      await fetch('http://localhost:5000/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, detail, type, color, user: 'M. Aadam' })
      });
      fetchData(); // Refresh logs
    } catch (err) { console.error("Audit Error:", err); }
  };

  useEffect(() => { fetchData(); }, [fetchData]);

  return { ...data, loading, refreshData: fetchData, logSystemEvent };
}