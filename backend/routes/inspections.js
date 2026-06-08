const express = require('express');
const router = express.Router();
const Inspection = require('../models/Inspection');

router.get('/', async (req, res) => {
  try {
    const { type, conclusion, inspector, startDate, endDate, keyword } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (conclusion) filter.conclusion = conclusion;
    if (inspector) filter.inspector = { $regex: inspector, $options: 'i' };
    if (startDate || endDate) {
      filter.inspectionDate = {};
      if (startDate) filter.inspectionDate.$gte = new Date(startDate);
      if (endDate) filter.inspectionDate.$lte = new Date(endDate);
    }
    if (keyword) {
      filter.$or = [
        { productName: { $regex: keyword, $options: 'i' } },
        { productCode: { $regex: keyword, $options: 'i' } },
        { batchNo: { $regex: keyword, $options: 'i' } }
      ];
    }
    const list = await Inspection.find(filter).sort({ inspectionDate: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doc = await Inspection.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: '记录不存在' });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const doc = new Inspection(req.body);
    await doc.save();
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const doc = await Inspection.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: '记录不存在' });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Inspection.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
