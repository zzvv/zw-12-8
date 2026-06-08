const mongoose = require('mongoose');

const actionItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  responsible: { type: String, required: true },
  targetDate: { type: Date, required: true },
  completedDate: { type: Date },
  status: { type: String, enum: ['待执行', '进行中', '已完成', '已延期'], default: '待执行' },
  evidence: { type: String }
});

const capaSchema = new mongoose.Schema({
  capaNo: { type: String, required: true, unique: true },
  ncrId: { type: mongoose.Schema.Types.ObjectId, ref: 'NCR' },
  sourceType: { type: String, enum: ['NCR', '客户投诉', '内审', '管理评审', '其他'], required: true },
  problemStatement: { type: String, required: true },
  rootCauseAnalysis: { type: String, required: true },
  actions: [actionItemSchema],
  verificationMethod: { type: String },
  verificationResult: { type: String, enum: ['有效', '无效', '待验证', ''], default: '' },
  verifiedBy: { type: String },
  verifiedAt: { type: Date },
  status: { type: String, enum: ['待启动', '进行中', '待验证', '已关闭'], default: '待启动' }
}, { timestamps: true });

module.exports = mongoose.model('CAPA', capaSchema);
