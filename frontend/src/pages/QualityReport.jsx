import { useEffect, useState } from 'react'
import axios from 'axios'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

const COLORS = ['#3b82f6', '#f59e0b', '#22c55e', '#ef4444', '#8b5cf6', '#6b7280']

export default function QualityReport() {
  const [trend, setTrend] = useState([])
  const [ncrDist, setNcrDist] = useState({ byType: [], bySeverity: [], byFoundAt: [] })
  const [spc, setSpc] = useState([])

  useEffect(() => {
    axios.get('/api/dashboard/trend').then(r => setTrend(r.data.data || []))
    axios.get('/api/dashboard/ncr-distribution').then(r => setNcrDist(r.data.data || { byType: [], bySeverity: [], byFoundAt: [] }))
    axios.get('/api/dashboard/spc').then(r => setSpc(r.data.data || []))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">质量报表</h1>

      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">近30天检验合格率趋势</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} unit="%" />
            <Tooltip formatter={v => [`${v}%`, '合格率']} />
            <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">NCR 缺陷类型分布</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={ncrDist.byType} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={80} label>{ncrDist.byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">NCR 严重度分布</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ncrDist.bySeverity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">NCR 发现环节分布</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={ncrDist.byFoundAt} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={80} label>{ncrDist.byFoundAt.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">SPC 控制图 (X-bar / R)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={spc}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="group" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="avg" name="平均值" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="range" name="极差" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
