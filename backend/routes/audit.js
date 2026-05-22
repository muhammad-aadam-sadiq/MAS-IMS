import express from 'express';
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        // Fetch real logs from MongoDB, sorted by newest first
        const realLogs = await AuditLog.find().sort({ timestamp: -1 });
        res.json(realLogs);
    } catch (error) {
        res.status(500).json({ message: "Server Error fetching audit logs" });
    }
});

export default router;