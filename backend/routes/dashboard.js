import express from 'express';
const router = express.Router();

// 1. Get Stats
router.get('/stats', async (req, res) => {
    try {
        // TODO: Replace with real MongoDB aggregations later
        res.json([
            { id: 1, title: 'Total Products', icon: '📦', value: 45, trend: '↑ 12%', trendDesc: 'vs last month', trendClass: 'cu', theme: 'si', iconTheme: 'ii' },
            { id: 2, title: 'In Stock', icon: '✅', value: 38, trend: 'Healthy', trendDesc: 'inventory', trendClass: 'cu', theme: 'se', iconTheme: 'ie' },
            { id: 3, title: 'Low Stock', icon: '⚠️', value: 5, trend: 'Requires attention', trendClass: 'cd', theme: 'sa', iconTheme: 'ia' },
            { id: 4, title: 'Out of Stock', icon: '🚫', value: 2, trend: 'Restock needed', trendClass: 'cd', theme: 'sr', iconTheme: 'ir' }
        ]);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// 2. Get Recent Inventory
router.get('/recent-inventory', async (req, res) => {
    try {
        // TODO: Replace with real MongoDB query: await Product.find().sort({createdAt: -1}).limit(5)
        res.json([
            { id: 1, name: 'ThinkPad T14 Gen 3', category: 'Electronics', sku: 'LAP-001', qty: 24, status: 'In Stock', badgeClass: 'b-ok', icon: '💻', colorTheme: 'indigo' }
        ]);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// 3. Get Categories for Pie Chart
router.get('/categories', async (req, res) => {
    try {
        // TODO: Replace with MongoDB aggregation based on category counts
        res.json([
            { name: 'Electronics', count: 145, color: '#4f46e5' },
            { name: 'Furniture', count: 82, color: '#06b6d4' }
        ]);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// 4. Get Recent Activity
router.get('/activity', async (req, res) => {
    try {
        res.json([
            { id: 1, action: 'System Online', detail: 'Dashboard successfully connected to backend.', type: 'SYSTEM', time: 'Just Now', colorTheme: 'emerald' }
        ]);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

export default router;