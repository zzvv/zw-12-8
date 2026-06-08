import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuality } from '../context/QualityContext'
import { Plus, Trash2, ArrowLeft } from 'lucide-react'

const sourceTypes = ['NCR', '客户投诉', '内审', '管理评审', '其他']

export default function CAPAForm() {
  const navigate = useNavigate()
  const { createCAPA } = useQuality()
  const [form, setForm] = useState({
    capaNo: '', ncrId: '', sourceType: 'NCR', problemStatement: '', rootCauseAnalysis: '',
    verificationMethod: '', verificationResult: '', verifiedBy: '', verifiedAt: '', status: '待启动',
    actions: [{ description: '', responsible: '', targetDate: '', status: '待执行' }]
  })

  const addAction = () => {
    setForm({ ...form, actions: [...form.actions, { description: '', responsible: '', targetDate: '', status: '待执行' }] })
  }

  const removeAction = (i) => {
    setForm({ ...form, actions: form.actions.filter((_, idx) => idx !== i) })
  }

  const updateAction = (i, key, value) => {
    const next = [...form.actions]
    next[i][key] = value
    setForm({ ...form, actions: next })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createCAPA({
      ...form,
      verifiedAt: form.verifiedAt ? new Date(form.verifiedAt) : undefined
    })
    navigate('/capa')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"><ArrowLeft size={20} /></button>
        <h1 className="text-2xl font-bold">新增纠正预防措施 CAPA</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">基本信息</h3>
          <div className="grid grid-cols-4 gap-4">
            <div><label className="form-label">CAPA编号 *</label><input required className="form-input" value={form.capaNo} onChange={e => setForm({ ...form, capaNo: e.target.value })} /></div>
            <div><label className="form-label">关联NCR ID</label><input className="form-input" value={form.ncrId} onChange={e => setForm({ ...form, ncrId: e.target.value })} /></div>
            <div><label className="form-label">来源类型 *</label><select className="form-input" value={form.sourceType} onChange={e => setForm({ ...form, sourceType: e.target.value })}>{sourceTypes.map(s => <option key={s}>{s}</option>)}</select></div>
            <div><label className="form-label">状态</label><select className="form-input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option>待启动</option><option>进行中</option><option>待验证</option><option>已关闭</option></select></div>
          </div>
          <div><label className="form-label">问题描述 *</label><textarea required rows={2} className="form-input" value={form.problemStatement} onChange={e => setForm({ ...form, problemStatement: e.target.value })} /></div>
          <div><label className="form-label">根因分析 *</label><textarea required rows={2} className="form-input" value={form.rootCauseAnalysis} onChange={e => setForm({ ...form, rootCauseAnalysis: e.target.value })} /></div>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700">行动计划</h3>
            <button type="button" onClick={addAction} className="btn-primary text-sm"><Plus size={14} />添加行动</button>
          </div>
          {form.actions.map((act, i) => (
            <div key={i} className="grid grid-cols-5 gap-3 items-end">
              <div className="col-span-2"><label className="form-label">行动描述</label><input className="form-input" value={act.description} onChange={e => updateAction(i, 'description', e.target.value)} /></div>
              <div><label className="form-label">负责人</label><input className="form-input" value={act.responsible} onChange={e => updateAction(i, 'responsible', e.target.value)} /></div>
              <div><label className="form-label">目标日期</label><input type="date" className="form-input" value={act.targetDate} onChange={e => updateAction(i, 'targetDate', e.target.value)} /></div>
              <div className="flex gap-2">
                <select className="form-input" value={act.status} onChange={e => updateAction(i, 'status', e.target.value)}><option>待执行</option><option>进行中</option><option>已完成</option><option>已延期</option></select>
                <button type="button" onClick={() => removeAction(i)} className="text-gray-400 hover:text-red-500 p-2"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="card space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">验证</h3>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="form-label">验证方法</label><input className="form-input" value={form.verificationMethod} onChange={e => setForm({ ...form, verificationMethod: e.target.value })} /></div>
            <div><label className="form-label">验证结果</label><select className="form-input" value={form.verificationResult} onChange={e => setForm({ ...form, verificationResult: e.target.value })}><option value="">请选择</option><option>有效</option><option>无效</option><option>待验证</option></select></div>
            <div><label className="form-label">验证人</label><input className="form-input" value={form.verifiedBy} onChange={e => setForm({ ...form, verifiedBy: e.target.value })} /></div>
          </div>
          <div><label className="form-label">验证日期</label><input type="date" className="form-input" value={form.verifiedAt} onChange={e => setForm({ ...form, verifiedAt: e.target.value })} /></div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">取消</button>
          <button type="submit" className="btn-primary">保存</button>
        </div>
      </form>
    </div>
  )
}
