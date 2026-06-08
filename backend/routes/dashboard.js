const express = require('express');
const router = express.Router();
const moment = require('moment');
const Inspection = require('../models/Inspection');
const NCR = require('../models/NCR');
const CAPA = require('../models/CAPA');

router.get('/stats', async (req, res) => {
  try {
    const totalInspections = await Inspection.countDocuments();
    const passCount = await Inspection.countDocuments({ conclusion: '合格' });
    const failCount = await Inspection.countDocuments({ conclusion: '不合格' });
    const passRate = totalInspections > 0 ? Math.round((passCount / totalInspections) * 1000) / 10 : 0;

    const totalNCR = await NCR.countDocuments();
    const openNCR = await NCR.countDocuments({ status: { $in: ['待处理', '处理中'] } });

    const totalCAPA = await CAPA.countDocuments();
    const closedCAPA = await CAPA.countDocuments({ status: '已关闭' });
    const capaRate = totalCAPA > 0 ? Math.round((closedCAPA / totalCAPA) * 1000) / 10 : 0;

    res.json({
      success: true,
      data: { totalInspections, passCount, failCount, passRate, totalNCR, openNCR, totalCAPA, closedCAPA, capaRate }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/trend', async (req, res) => {
  try {
    const days = 30;
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = moment().subtract(i, 'days').startOf('day');
      const next = moment(d).add(1, 'days');
      const total = await Inspection.countDocuments({ inspectionDate: { $gte: d.toDate(), $lt: next.toDate() } });
      const pass = await Inspection.countDocuments({ inspectionDate: { $gte: d.toDate(), $lt: next.toDate() }, conclusion: '合格' });
      result.push({
        date: d.format('MM-DD'),
        total,
        pass,
        fail: total - pass,
        rate: total > 0 ? Math.round((pass / total) * 1000) / 10 : 0
      });
    }
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/ncr-distribution', async (req, res) => {
  try {
    const byType = await NCR.aggregate([{ $group: { _id: '$defectType', count: { $sum: 1 } } }]);
    const bySeverity = await NCR.aggregate([{ $group: { _id: '$severity', count: { $sum: 1 } } }]);
    const byFoundAt = await NCR.aggregate([{ $group: { _id: '$foundAt', count: { $sum: 1 } } }]);
    res.json({ success: true, data: { byType, bySeverity, byFoundAt } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/spc', async (req, res) => {
  try {
    // Simulate X-bar / R chart data from inspection measured values
    const inspections = await Inspection.find({ 'items.result': { $ne: '未检' } }).limit(50).sort({ inspectionDate: 1 });
    const data = inspections.map((ins, idx) => {
      const nums = ins.items.map(i => parseFloat(i.measuredValue)).filter(v => !isNaN(v));
      const avg = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
      const range = nums.length ? Math.max(...nums) - Math.min(...nums) : 0;
      return { group: `G${idx + 1}`, avg: Math.round(avg * 1000) / 1000, range: Math.round(range * 1000) / 1000 };
    });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/action-board', async (req, res) => {
  try {
    const { responsible } = req.query;
    const now = new Date();
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const capas = await CAPA.find({}).populate('ncrId', 'ncrNo').select('capaNo problemStatement actions status');

    const allActions = [];
    capas.forEach(capa => {
      capa.actions.forEach(action => {
        if (responsible && action.responsible !== responsible) return;
        allActions.push({
          _id: action._id,
          capaId: capa._id,
          capaNo: capa.capaNo,
          capaStatus: capa.status,
          problemStatement: capa.problemStatement,
          description: action.description,
          responsible: action.responsible,
          targetDate: action.targetDate,
          completedDate: action.completedDate,
          status: action.status,
          evidence: action.evidence
        });
      });
    });

    const overdue = [];
    const dueSoon = [];
    const inProgress = [];
    const completed = [];

    allActions.forEach(action => {
      if (action.status === '已完成' || action.completedDate) {
        completed.push(action);
      } else if (action.targetDate < now) {
        overdue.push(action);
      } else if (action.targetDate <= sevenDaysLater) {
        dueSoon.push(action);
      } else {
        inProgress.push(action);
      }
    });

    const sortByDate = (a, b) => new Date(a.targetDate) - new Date(b.targetDate);
    overdue.sort(sortByDate);
    dueSoon.sort(sortByDate);
    inProgress.sort(sortByDate);
    completed.sort((a, b) => new Date(b.completedDate || b.targetDate) - new Date(a.completedDate || a.targetDate));

    const responsibles = [...new Set(allActions.map(a => a.responsible))].filter(Boolean).sort();

    res.json({
      success: true,
      data: {
        overdue,
        dueSoon,
        inProgress,
        completed,
        responsibles,
        counts: {
          overdue: overdue.length,
          dueSoon: dueSoon.length,
          inProgress: inProgress.length,
          completed: completed.length,
          total: allActions.length
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
