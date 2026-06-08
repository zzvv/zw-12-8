const mongoose = require('mongoose');

const inspectionItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  standard: { type: String, required: true },
  method: { type: String },
  measuredValue: { type: String },
  unit: { type: String },
  result: { type: String, enum: ['合格', '不合格', '未检'], default: '未检' },
  remark: { type: String }
});

const inspectionSchema = new mongoose.Schema({
  inspectionNo: { type: String, required: true, unique: true },
  type: { type: String, enum: ['来料检验', '过程检验', '成品检验'], required: true },
  productName: { type: String, required: true },
  productCode: { type: String, required: true },
  batchNo: { type: String, required: true },
  supplier: { type: String },
  quantity: { type: Number, required: true, min: 0 },
  sampleSize: { type: Number, default: 1 },
  items: [inspectionItemSchema],
  inspector: { type: String, required: true },
  inspectionDate: { type: Date, required: true },
  conclusion: { type: String, enum: ['合格', '不合格', '待定'], default: '待定' },
  remarks: { type: String }
}, { timestamps: true });

inspectionSchema.pre('save', function(next) {
  const allResults = this.items.map(i => i.result);
  if (allResults.includes('不合格')) {
    this.conclusion = '不合格';
  } else if (allResults.every(r => r === '合格')) {
    this.conclusion = '合格';
  } else {
    this.conclusion = '待定';
  }
  next();
});

module.exports = mongoose.model('Inspection', inspectionSchema);
