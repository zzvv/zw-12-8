const express = require('express');
const router = express.Router();
const CAPA = require('../models/CAPA');

router.get('/', async (req, res) => {
  try {
    const { status, sourceType, keyword } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (sourceType) filter.sourceType = sourceType;
    if (keyword) {
      filter.$or = [
        { capaNo: { $regex: keyword, $options: 'i' } },
        { problemStatement: { $regex: keyword, $options: 'i' } }
      ];
    }
    const list = await CAPA.find(filter).populate('ncrId', 'ncrNo').sort({ createdAt: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doc = await CAPA.findById(req.params.id).populate('ncrId');
    if (!doc) return res.status(404).json({ success: false, message: '记录不存在' });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const doc = new CAPA(req.body);
    await doc.save();
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const doc = await CAPA.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: '记录不存在' });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await CAPA.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
