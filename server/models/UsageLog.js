import mongoose from 'mongoose';

const usageLogSchema = new mongoose.Schema(
  {
    reportType: { type: String, default: 'Unknown' },
    abnormalCount: { type: Number, default: 0 },
    language: { type: String, default: 'English' },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export const UsageLog =
  mongoose.models.UsageLog || mongoose.model('UsageLog', usageLogSchema);

export default UsageLog;
