import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuality } from '../context/QualityContext'
import { Plus, Trash2, ArrowLeft } from 'lucide-react'

const inspectionTypes = ['来料检验', '过程检验', '成品检验']

export default function InspectionForm() {
  const navigate = useNavigate()
  const { createInspection } = useQuality()
  const [form, setForm] = useState({
    inspectionNo: '', type: '来料检验', productName: '', productCode: '', batchNo: '',
    supplier: '', quantity: '', sampleSize: '', inspector: '', inspectionDate: '', remarks: '',
    items: [{ name: '', standard: '', method: '', measuredValue: '', unit: '', result: '未检', remark: '' }]
  })

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { name: '', standard: '', method: '', measuredValue: '', unit: '', result: '未检', remark: '' }] })
  }

  const removeItem = (i) => {
    setForm({ ...form, items: form.items.filter((_, idx) => idx !== i) })
  }

  const updateItem = (i, key, value) => {
    const next = [...form.items]
    next[i][key] = value
    setForm({ ...form, items: next })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createInspection({
      ...form,
      quantity: Number(form.quantity),
      sampleSize: Number(form.sampleSize),
      inspectionDate: new Date(form.inspectionDate)
    })
    navigate('/inspections')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"><ArrowLeft size={20} /></button>
        <h1 className="text-2xl font-bold">新增检验记录</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card space-y-4">
          <h3 className="text-sm font-semibold text-gray-700">基本信息</h3>
          <div className="grid grid-cols-4 gap-4">
            <div><label className="form-label">检验单号 *</label><input required className="form-input" value={form.inspectionNo} onChange={e => setForm({ ...form, inspectionNo: e.target.value })} /></div>
            <div><label className="form-label">检验类型 *</label><select className="form-input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>{inspectionTypes.map(t => <option key={t}>{t}</option>)}</select></div>
            <div><label className="form-label">产品名称 *</label><input required className="form-input" value={form.productName} onChange={e => setForm({ ...form, productName: e.target.value })} /></div>
            <div><label className="form-label">产品编号 *</label><input required className="form-input" value={form.productCode} onChange={e => setForm({ ...form, productCode: e.target.value })} /></div>
            <div><label className="form-label">批次号 *</label><input required className="form-input" value={form.batchNo} onChange={e => setForm({ ...form, batchNo: e.target.value })} /></div>
            <div><label className="form-label">供应商</label><input className="form-input" value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} /></div>
            <div><label className="form-label">数量 *</label><input required type="number" className="form-input" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} /></div>
            <div><label className="form-label">抽样数</label><input type="number" className="form-input" value={form.sampleSize} onChange={e => setForm({ ...form, sampleSize: e.target.value })} /></div>
            <div><label className="form-label">检验员 *</label><input required className="form-input" value={form.inspector} onChange={e => setForm({ ...form, inspector: e.target.value })} /></div>
            <div><label className="form-label">检验日期 *</label><input required type="date" className="form-input" value={form.inspectionDate} onChange={e => setForm({ ...form, inspectionDate: e.target.value })} /></div>
          </div>
          <div><label className="form-label">备注</label><textarea rows={2} className="form-input" value={form.remarks} onChange={e => setForm({ ...form, remarks: e.target.value })} /></div>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700">检验项目</h3>
            <button type="button" onClick={addItem} className="btn-primary text-sm"><Plus size={14} />添加项目</button>
          </div>
          {form.items.map((item, i) => (
            <div key={i} className="grid grid-cols-7 gap-3 items-end">
              <div className="col-span-2"><label className="form-label">项目名称</label><input className="form-input" value={item.name} onChange={e => updateItem(i, 'name', e.target.value)} /></div>
              <div><label className="form-label">标准</label><input className="form-input" value={item.standard} onChange={e => updateItem(i, 'standard', e.target.value)} /></div>
              <div><label className="form-label">实测值</label><input className="form-input" value={item.measuredValue} onChange={e => updateItem(i, 'measuredValue', e.target.value)} /></div>
              <div><label className="form-label">单位</label><input className="form-input" value={item.unit} onChange={e => updateItem(i, 'unit', e.target.value)} /></div>
              <div><label className="form-label">结果</label><select className="form-input" value={item.result} onChange={e => updateItem(i, 'result', e.target.value)}><option>未检</option><option>合格</option><option>不合格</option></select></div>
              <div><button type="button" onClick={() => removeItem(i)} className="text-gray-400 hover:text-red-500 p-2"><Trash2 size={16} /></button></div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">取消</button>
          <button type="submit" className="btn-primary">保存</button>
        </div>
      </form>
    </div>
  )
}
