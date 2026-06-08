import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuality } from '../context/QualityContext'
import { ArrowLeft } from 'lucide-react'

const severities = ['轻微', '一般', '严重', '致命']
const defectTypes = ['外观', '尺寸', '性能', '材质', '包装', '其他']
const foundAts = ['来料检验', '过程检验', '成品检验', '客户投诉', '内部审核']
const dispositions = ['让步接收', '返工', '返修', '报废', '退货', '待处理']

export default function NCRForm() {
  const navigate = useNavigate()
  const { createNCR } = useQuality()
  const [form, setForm] = useState({
    ncrNo: '', inspectionId: '', productName: '', productCode: '', batchNo: '',
    problemDescription: '', severity: '一般', defectType: '外观', foundAt: '来料检验',
    rootCause: '', disposition: '待处理', dispositionReason: '', responsibleDept: '',
    reportedBy: '', reportedAt: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createNCR({
      ...form,
      reportedAt: new Date(form.reportedAt)
    })
    navigate('/ncr')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"><ArrowLeft size={20} /></button>
        <h1 className="text-2xl font-bold">新增不合格品报告 NCR</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">基本信息</h3>
          <div className="grid grid-cols-4 gap-4">
            <div><label className="form-label">NCR编号 *</label><input required className="form-input" value={form.ncrNo} onChange={e => setForm({ ...form, ncrNo: e.target.value })} /></div>
            <div><label className="form-label">关联检验ID</label><input className="form-input" value={form.inspectionId} onChange={e => setForm({ ...form, inspectionId: e.target.value })} /></div>
            <div><label className="form-label">产品名称 *</label><input required className="form-input" value={form.productName} onChange={e => setForm({ ...form, productName: e.target.value })} /></div>
            <div><label className="form-label">产品编号 *</label><input required className="form-input" value={form.productCode} onChange={e => setForm({ ...form, productCode: e.target.value })} /></div>
            <div><label className="form-label">批次号 *</label><input required className="form-input" value={form.batchNo} onChange={e => setForm({ ...form, batchNo: e.target.value })} /></div>
            <div><label className="form-label">严重度 *</label><select className="form-input" value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>{severities.map(s => <option key={s}>{s}</option>)}</select></div>
            <div><label className="form-label">缺陷类型 *</label><select className="form-input" value={form.defectType} onChange={e => setForm({ ...form, defectType: e.target.value })}>{defectTypes.map(d => <option key={d}>{d}</option>)}</select></div>
            <div><label className="form-label">发现环节 *</label><select className="form-input" value={form.foundAt} onChange={e => setForm({ ...form, foundAt: e.target.value })}>{foundAts.map(f => <option key={f}>{f}</option>)}</select></div>
          </div>
        </div>
        <div className="card space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">问题描述与处理</h3>
          <div><label className="form-label">问题描述 *</label><textarea required rows={3} className="form-input" value={form.problemDescription} onChange={e => setForm({ ...form, problemDescription: e.target.value })} /></div>
          <div><label className="form-label">原因分析</label><textarea rows={2} className="form-input" value={form.rootCause} onChange={e => setForm({ ...form, rootCause: e.target.value })} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="form-label">处理方案</label><select className="form-input" value={form.disposition} onChange={e => setForm({ ...form, disposition: e.target.value })}>{dispositions.map(d => <option key={d}>{d}</option>)}</select></div>
            <div><label className="form-label">责任部门</label><input className="form-input" value={form.responsibleDept} onChange={e => setForm({ ...form, responsibleDept: e.target.value })} /></div>
            <div><label className="form-label">报告人 *</label><input required className="form-input" value={form.reportedBy} onChange={e => setForm({ ...form, reportedBy: e.target.value })} /></div>
          </div>
          <div><label className="form-label">报告日期 *</label><input required type="date" className="form-input" value={form.reportedAt} onChange={e => setForm({ ...form, reportedAt: e.target.value })} /></div>
        </div>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">取消</button>
          <button type="submit" className="btn-primary">保存</button>
        </div>
      </form>
    </div>
  )
}
