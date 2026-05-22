import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
    action: { type: String, required: true },
    user: { type: String, default: 'System' },
    detail: { type: String, required: true },
    type: { type: String, required: true }, // 'ADD', 'EDIT', 'DELETE'
    timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('AuditLog', auditLogSchema);