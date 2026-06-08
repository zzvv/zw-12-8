import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter } from 'lucide-react'
import { useQuality } from '../context/QualityContext'
import moment from 'moment'

const types = ['来料检验', '过程检验', '成品检验']
const conclusions = ['合格', '不合格', '待定']

export default function InspectionList() {
  const { inspections, loading, fetchInspections } = useQuality()
  const [filters, setFilters] = useState({ keyword: '', type: '', conclusion: '', startDate: '', endDate: '' })

  const handleFilter = (key, value) => {
    const next = { ...filters, [key]: value }
    setFilters(next)
    fetchInspections(next)
  }

  const reset = () => {
    const empty = { keyword: '', type: '', conclusion: '', startDate: '', endDate: '' }
    setFilters(empty)
    fetchInspections(empty)
  }

  const conclusionStyle = (c) => {
    if (c === '合格') return 'bg-green-100 text-green-700'
    if (c === '不合格') return 'bg-red-100 text-red-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">检验管理</h1>
        <Link to="/inspections/new" className="btn-primary"><Plus size={18} />新增检验</Link>
      </div>

      <div className="card p-4 grid grid-cols-5 gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="搜索产品/批次" className="form-input pl-9" value={filters.keyword} onChange={e => handleFilter('keyword', e.target.value)} />
        </div>
        <select className="form-input" value={filters.type} onChange={e => handleFilter('type', e.target.value)}>
          <option value="">全部类型</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="form-input" value={filters.conclusion} onChange={e => handleFilter('conclusion', e.target.value)}>
          <option value="">全部结论</option>
          {conclusions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="date" className="form-input" value={filters.startDate} onChange={e => handleFilter('startDate', e.target.value)} />
        <div className="flex gap-2">
          <input type="date" className="form-input" value={filters.endDate} onChange={e => handleFilter('endDate', e.target.value)} />
          <button onClick={reset} className="btn-secondary whitespace-nowrap">重置</button>
        </div>
      </div>

      {loading ? <div className="text-center py-12 text-gray-400">加载中...</div> : (
        <div className="space-y-3">
          {inspections.length === 0 && <div className="card text-center py-12 text-gray-400">暂无检验记录</div>}
          {inspections.map(ins => (
            <div key={ins._id} className="card py-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-gray-400">{ins.inspectionNo}</span>
                  <span className="text-sm font-semibold">{ins.productName}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{ins.type}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${conclusionStyle(ins.conclusion)}`}>{ins.conclusion}</span>
                </div>
                <div className="text-sm text-gray-500">{moment(ins.inspectionDate).format('YYYY-MM-DD')}</div>
              </div>
              <div className="mt-2 text-sm text-gray-500 grid grid-cols-4 gap-4">
                <div>编号: {ins.productCode}</div>
                <div>批次: {ins.batchNo}</div>
                <div>数量: {ins.quantity}</div>
                <div>检验员: {ins.inspector}</div>
              </div>
              <div className="mt-2 text-xs text-gray-400">检验项: {ins.items.length} 项</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
