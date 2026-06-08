const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const inspectionRoutes = require('./routes/inspections');
const ncrRoutes = require('./routes/ncr');
const capaRoutes = require('./routes/capa');
const dashboardRoutes = require('./routes/dashboard');

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/inspections', inspectionRoutes);
app.use('/api/ncr', ncrRoutes);
app.use('/api/capa', capaRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: '服务器内部错误', error: err.message });
});

app.listen(PORT, () => {
  console.log(`质量管理系统后端服务已启动，端口: ${PORT}`);
});

module.exports = app;
