import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    icon: { type: String, default: '📦' },
    color: { type: String, default: 'indigo' },
    desc: { type: String },
    minStock: { type: Number, default: 10 }
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);