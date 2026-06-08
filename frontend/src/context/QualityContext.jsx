import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import axios from 'axios'

const API_BASE = '/api'
const QualityContext = createContext()

export const QualityProvider = ({ children }) => {
  const [inspections, setInspections] = useState([])
  const [ncrs, setNcrs] = useState([])
  const [capas, setCapas] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchInspections = useCallback(async (filters = {}) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v) })
      const res = await axios.get(`${API_BASE}/inspections?${params}`)
      setInspections(res.data.data || [])
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [])

  const fetchNCRs = useCallback(async (filters = {}) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v) })
      const res = await axios.get(`${API_BASE}/ncr?${params}`)
      setNcrs(res.data.data || [])
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [])

  const fetchCAPAs = useCallback(async (filters = {}) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v) })
      const res = await axios.get(`${API_BASE}/capa?${params}`)
      setCapas(res.data.data || [])
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/dashboard/stats`)
      setStats(res.data.data)
    } catch (err) { console.error(err) }
  }, [])

  const createInspection = async (data) => {
    const res = await axios.post(`${API_BASE}/inspections`, data)
    await fetchInspections()
    return res.data
  }

  const createNCR = async (data) => {
    const res = await axios.post(`${API_BASE}/ncr`, data)
    await fetchNCRs()
    return res.data
  }

  const createCAPA = async (data) => {
    const res = await axios.post(`${API_BASE}/capa`, data)
    await fetchCAPAs()
    return res.data
  }

  useEffect(() => {
    fetchInspections()
    fetchNCRs()
    fetchCAPAs()
    fetchStats()
  }, [fetchInspections, fetchNCRs, fetchCAPAs, fetchStats])

  return (
    <QualityContext.Provider value={{
      inspections, ncrs, capas, stats, loading,
      fetchInspections, fetchNCRs, fetchCAPAs, fetchStats,
      createInspection, createNCR, createCAPA
    }}>
      {children}
    </QualityContext.Provider>
  )
}

export const useQuality = () => useContext(QualityContext)
