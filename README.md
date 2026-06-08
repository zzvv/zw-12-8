# 质量管理系统 QMS (zw-012)

## 技术栈

- **后端**: Node.js + Express + MongoDB + Mongoose
- **前端**: React 18 + Vite + TailwindCSS + Recharts

## 功能模块

### 1. 检验管理
- 来料/过程/成品检验记录
- 检验项目配置（标准、实测值、结果判定）
- 检验结论自动判定（全合格=合格，有不合格=不合格）
- 按类型/结论/日期筛选

### 2. 不合格品报告 NCR
- 严重度分级（轻微/一般/严重/致命）
- 缺陷分类（外观/尺寸/性能/材质/包装）
- 原因分析、处理方案（让步接收/返工/返修/报废/退货）
- 关联检验记录

### 3. 纠正预防措施 CAPA
- 来源追踪（NCR/客户投诉/内审/管理评审）
- 根因分析、行动计划分解
- 效果验证（有效/无效/待验证）
- 状态流转（待启动→进行中→待验证→已关闭）

### 4. 质量报表
- 近30天合格率趋势图
- NCR 缺陷类型/严重度/发现环节分布
- SPC 控制图（X-bar / R）
- 仪表盘统计卡片

## 快速开始

```bash
# 1. 启动 MongoDB
# 确保 mongod 在运行

# 2. 启动后端
cd backend
npm install
npm start
# http://localhost:3001

# 3. 启动前端
cd frontend
npm install
npm run dev
# http://localhost:5173
```
