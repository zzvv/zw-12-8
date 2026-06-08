import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { useQuality } from '../context/QualityContext'
import moment from 'moment'

const sourceTypes = ['NCR', '客户投诉', '内审', '管理评审', '其他']
const statuses = ['待启动', '进行中', '待验证', '已关闭']

export default function CAPAList() {
  const { capas, loading, fetchCAPAs } = useQuality()
  const [filters, setFilters] = useState({ keyword: '', sourceType: '', status: '' })

  const handleFilter = (key, value) => {
    const next = { ...filters, [key]: value }
    setFilters(next)
    fetchCAPAs(next)
  }

  const reset = () => {
    const empty = { keyword: '', sourceType: '', status: '' }
    setFilters(empty)
    fetchCAPAs(empty)
  }

  const statusStyle = (s) => {
    if (s === '已关闭') return 'bg-green-100 text-green-700'
    if (s === '待验证') return 'bg-blue-100 text-blue-700'
    if (s === '进行中') return 'bg-yellow-100 text-yellow-700'
    return 'bg-gray-100 text-gray-600'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">纠正预防措施 CAPA</h1>
        <Link to="/capa/new" className="btn-primary"><Plus size={18} />新增 CAPA</Link>
      </div>

      <div className="card p-4 grid grid-cols-4 gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="搜索CAPA编号/问题" className="form-input pl-9" value={filters.keyword} onChange={e => handleFilter('keyword', e.target.value)} />
        </div>
        <select className="form-input" value={filters.sourceType} onChange={e => handleFilter('sourceType', e.target.value)}>
          <option value="">全部来源</option>
          {sourceTypes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="form-input" value={filters.status} onChange={e => handleFilter('status', e.target.value)}>
          <option value="">全部状态</option>
          {statuses.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <button onClick={reset} className="btn-secondary">重置</button>
      </div>

      {loading ? <div className="text-center py-12 text-gray-400">加载中...</div> : (
        <div className="space-y-3">
          {capas.length === 0 && <div className="card text-center py-12 text-gray-400">暂无CAPA记录</div>}
          {capas.map(capa => (
            <div key={capa._id} className="card py-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-gray-400">{capa.capaNo}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{capa.sourceType}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusStyle(capa.status)}`}>{capa.status}</span>
                  {capa.verificationResult && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${capa.verificationResult === '有效' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      验证{capa.verificationResult}
                    </span>
                  )}
                </div>
                <span className="text-sm text-gray-500">{moment(capa.createdAt).format('YYYY-MM-DD')}</span>
              </div>
              <div className="mt-2 text-sm font-medium text-gray-800">{capa.problemStatement}</div>
              <div className="mt-1 text-xs text-gray-400">根因: {capa.rootCauseAnalysis.slice(0, 80)}...</div>
              <div className="mt-2 text-xs text-gray-500">行动计划: {capa.actions.length} 项</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
