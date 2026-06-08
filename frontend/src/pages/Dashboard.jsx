import { useEffect, useState } from 'react'
import { ClipboardCheck, AlertTriangle, Wrench, TrendingUp } from 'lucide-react'
import { useQuality } from '../context/QualityContext'
import StatCard from '../components/StatCard'
import axios from 'axios'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const { stats } = useQuality()
  const [trend, setTrend] = useState([])

  useEffect(() => {
    axios.get('/api/dashboard/trend').then(r => setTrend(r.data.data || []))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">质量仪表盘</h1>

      <div className="grid grid-cols-4 gap-4">
        <StatCard title="检验总数" value={stats?.totalInspections || 0} icon={ClipboardCheck} color="blue" subtext={`合格率 ${stats?.passRate || 0}%`} />
        <StatCard title="合格数" value={stats?.passCount || 0} icon={TrendingUp} color="green" />
        <StatCard title="不合格数" value={stats?.failCount || 0} icon={AlertTriangle} color="red" subtext={`${stats?.totalNCR || 0} 个NCR`} />
        <StatCard title="CAPA完成率" value={`${stats?.capaRate || 0}%`} icon={Wrench} color="blue" subtext={`${stats?.closedCAPA || 0} / ${stats?.totalCAPA || 0}`} />
      </div>

      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">近30天检验合格率趋势</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} unit="%" />
            <Tooltip formatter={v => [`${v}%`, '合格率']} />
            <Area type="monotone" dataKey="rate" stroke="#2563eb" fill="#dbeafe" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">检验类型分布</h3>
          <div className="space-y-2 text-sm">
            {['来料检验', '过程检验', '成品检验'].map(t => (
              <div key={t} className="flex justify-between"><span className="text-gray-500">{t}</span><span className="font-medium">--</span></div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">NCR 状态</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">待处理</span><span className="font-medium text-red-600">{stats?.openNCR || 0}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">已关闭</span><span className="font-medium text-green-600">{(stats?.totalNCR || 0) - (stats?.openNCR || 0)}</span></div>
          </div>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">CAPA 状态</h3>
          <div className="space-y-2 text-sm">
            {['待启动', '进行中', '待验证', '已关闭'].map(s => (
              <div key={s} className="flex justify-between"><span className="text-gray-500">{s}</span><span className="font-medium">--</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
