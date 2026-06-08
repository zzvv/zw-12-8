import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Clock, CheckCircle2, Filter, User, Calendar, RefreshCw, PlayCircle } from 'lucide-react'
import axios from 'axios'
import moment from 'moment'

const actionStatusStyle = (s) => {
  if (s === '已完成') return 'bg-green-100 text-green-700'
  if (s === '已延期') return 'bg-red-100 text-red-700'
  if (s === '进行中') return 'bg-yellow-100 text-yellow-700'
  return 'bg-gray-100 text-gray-600'
}

const daysBetween = (targetDate) => {
  const now = moment().startOf('day')
  const target = moment(targetDate).startOf('day')
  return target.diff(now, 'days')
}

const ActionCard = ({ action }) => {
  const days = daysBetween(action.targetDate)
  const isOverdue = days < 0 && action.status !== '已完成' && !action.completedDate

  return (
    <div className="card p-4 hover:shadow-md transition-shadow space-y-3">
      <div className="flex items-start justify-between gap-2">
        <Link to={`/capa`} className="text-xs font-mono text-primary-600 hover:underline">
          {action.capaNo}
        </Link>
        <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${actionStatusStyle(action.status)}`}>
          {action.status}
        </span>
      </div>

      <div className="text-sm font-medium text-gray-800 line-clamp-2">{action.description}</div>

      <div className="text-xs text-gray-500 line-clamp-2">{action.problemStatement}</div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <User size={12} className="text-gray-400" />
          <span className="font-medium">{action.responsible}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <Calendar size={12} className="text-gray-400" />
          <span className={isOverdue ? 'text-red-600 font-semibold' : 'text-gray-600'}>
            目标: {moment(action.targetDate).format('YYYY-MM-DD')}
            {action.completedDate && ` | 完成: ${moment(action.completedDate).format('YYYY-MM-DD')}`}
            {isOverdue && <span className="ml-1 text-red-600">（逾期 {Math.abs(days)} 天）</span>}
            {!isOverdue && days >= 0 && days <= 7 && action.status !== '已完成' && !action.completedDate && (
              <span className="ml-1 text-amber-600">（{days === 0 ? '今天到期' : `${days} 天后到期`}）</span>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

const Column = ({ title, icon: Icon, color, count, actions }) => {
  const headerColors = {
    red: 'border-red-500 bg-red-50 text-red-700',
    amber: 'border-amber-500 bg-amber-50 text-amber-700',
    blue: 'border-blue-500 bg-blue-50 text-blue-700',
    green: 'border-green-500 bg-green-50 text-green-700'
  }
  const iconColors = {
    red: 'text-red-600',
    amber: 'text-amber-600',
    blue: 'text-blue-600',
    green: 'text-green-600'
  }

  return (
    <div className="flex flex-col min-h-0">
      <div className={`flex items-center gap-2 px-4 py-3 rounded-t-xl border-l-4 ${headerColors[color]}`}>
        <Icon size={18} className={iconColors[color]} />
        <span className="font-semibold">{title}</span>
        <span className="ml-auto bg-white text-xs font-bold px-2 py-0.5 rounded-full">{count}</span>
      </div>
      <div className="flex-1 bg-gray-50 rounded-b-xl p-3 space-y-3 overflow-y-auto min-h-[400px] max-h-[calc(100vh-340px)] border-x border-b border-gray-100">
        {actions.length === 0 ? (
          <div className="text-center py-8 text-sm text-gray-400">暂无数据</div>
        ) : (
          actions.map(action => <ActionCard key={action._id} action={action} />)
        )}
      </div>
    </div>
  )
}

export default function CAPABoard() {
  const [boardData, setBoardData] = useState({ overdue: [], dueSoon: [], inProgress: [], completed: [], responsibles: [], counts: {} })
  const [loading, setLoading] = useState(false)
  const [responsible, setResponsible] = useState('')

  const fetchBoard = async (resp = '') => {
    setLoading(true)
    try {
      const params = resp ? `?responsible=${encodeURIComponent(resp)}` : ''
      const res = await axios.get(`/api/dashboard/action-board${params}`)
      setBoardData(res.data.data || { overdue: [], dueSoon: [], inProgress: [], completed: [], responsibles: [], counts: {} })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBoard()
  }, [])

  const handleResponsibleChange = (val) => {
    setResponsible(val)
    fetchBoard(val)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">行动计划看板</h1>
          <p className="text-sm text-gray-500 mt-1">跟踪 CAPA 行动计划进度，及时介入延期风险</p>
        </div>
        <button onClick={() => fetchBoard(responsible)} className="btn-secondary">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          刷新
        </button>
      </div>

      <div className="card p-4 flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-sm text-gray-600">
          <Filter size={16} className="text-gray-400" />
          负责人筛选:
        </div>
        <select
          className="form-input max-w-xs"
          value={responsible}
          onChange={e => handleResponsibleChange(e.target.value)}
        >
          <option value="">全部负责人</option>
          {boardData.responsibles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <div className="ml-auto flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-gray-600">已逾期: <span className="font-semibold text-red-600">{boardData.counts?.overdue || 0}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-gray-600">即将到期: <span className="font-semibold text-amber-600">{boardData.counts?.dueSoon || 0}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-gray-600">进行中: <span className="font-semibold text-blue-600">{boardData.counts?.inProgress || 0}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-gray-600">已完成: <span className="font-semibold text-green-600">{boardData.counts?.completed || 0}</span></span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          <Column
            title="已逾期"
            icon={AlertCircle}
            color="red"
            count={boardData.counts?.overdue || 0}
            actions={boardData.overdue}
          />
          <Column
            title="即将到期 (7天内)"
            icon={Clock}
            color="amber"
            count={boardData.counts?.dueSoon || 0}
            actions={boardData.dueSoon}
          />
          <Column
            title="进行中"
            icon={PlayCircle}
            color="blue"
            count={boardData.counts?.inProgress || 0}
            actions={boardData.inProgress}
          />
          <Column
            title="已完成"
            icon={CheckCircle2}
            color="green"
            count={boardData.counts?.completed || 0}
            actions={boardData.completed}
          />
        </div>
      )}
    </div>
  )
}
