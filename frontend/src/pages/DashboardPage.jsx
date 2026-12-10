import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Brain, Calendar, Clock, Activity, AlertTriangle, CheckCircle2,
  TrendingUp, BarChart2, ShieldAlert, ArrowRight, User, Edit3,
  Check, X, Eye, Sparkles, RefreshCw, Smartphone, Moon, Dumbbell
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const COLORS = {
  purple: '#8b5cf6',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  green: '#10b981',
  yellow: '#f59e0b',
  red: '#ef4444',
  text: '#94a3b8',
}

export default function DashboardPage() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()

  const [assessments, setAssessments] = useState([])
  const [stats, setStats] = useState({ total: 0, highRisk: 0, lowRisk: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedAssessment, setSelectedAssessment] = useState(null)

  // Profile editing
  const [isEditingName, setIsEditingName] = useState(false)
  const [displayName, setDisplayName] = useState(user?.name || '')
  const [isUpdatingName, setIsUpdatingName] = useState(false)

  const fetchAssessments = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/assessments')
      if (res.data.success) {
        setAssessments(res.data.assessments || [])
        setStats(res.data.stats || { total: 0, highRisk: 0, lowRisk: 0 })
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch assessment history')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssessments()
  }, [])

  useEffect(() => {
    if (user?.name) setDisplayName(user.name)
  }, [user])

  const handleUpdateName = async (e) => {
    e.preventDefault()
    if (!displayName.trim()) return
    setIsUpdatingName(true)
    try {
      const res = await api.put('/user/profile', { name: displayName.trim() })
      if (res.data.user) {
        updateUser(res.data.user)
      }
      setIsEditingName(false)
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update name')
    } finally {
      setIsUpdatingName(false)
    }
  }

  // Prepare chart data (reverse chronological for timeline order)
  const timelineData = [...assessments].reverse().map((a, idx) => {
    const d = new Date(a.createdAt)
    const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    return {
      name: `#${idx + 1} (${label})`,
      date: label,
      confidence: Math.round((a.confidence || 0.7) * 100),
      riskCode: a.prediction_code,
      stress: a.inputs?.stress_level || 0,
      anxiety: a.inputs?.anxiety_level || 0,
      sleep: a.inputs?.sleep_hours || 0,
      socialMedia: a.inputs?.daily_social_media_hours || 0,
    }
  })

  const latestAssessment = assessments[0]

  const pieData = [
    { name: 'Low Risk', value: stats.lowRisk, color: '#10b981' },
    { name: 'High Risk', value: stats.highRisk, color: '#ef4444' },
  ].filter(d => d.value > 0)

  // Radar/Bar comparison for latest assessment
  const lifestyleMetrics = latestAssessment ? [
    { label: 'Sleep', value: latestAssessment.inputs?.sleep_hours || 0, max: 12, unit: 'hrs' },
    { label: 'Screen Before Bed', value: latestAssessment.inputs?.screen_time_before_sleep || 0, max: 5, unit: 'hrs' },
    { label: 'Social Media', value: latestAssessment.inputs?.daily_social_media_hours || 0, max: 16, unit: 'hrs' },
    { label: 'Activity', value: latestAssessment.inputs?.physical_activity || 0, max: 7, unit: 'days/wk' },
    { label: 'Stress', value: latestAssessment.inputs?.stress_level || 0, max: 10, unit: '/10' },
    { label: 'Anxiety', value: latestAssessment.inputs?.anxiety_level || 0, max: 10, unit: '/10' },
  ] : []

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* User Header */}
      <div className="glass-card p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)' }}
        />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
            >
              <User size={32} color="white" />
            </div>

            <div>
              <div className="flex items-center gap-3">
                {isEditingName ? (
                  <form onSubmit={handleUpdateName} className="flex items-center gap-2">
                    <input
                      type="text"
                      className="input-field py-1 px-3 text-lg font-bold text-white w-48"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      autoFocus
                    />
                    <button
                      type="submit"
                      disabled={isUpdatingName}
                      className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                      title="Save"
                    >
                      <Check size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsEditingName(false); setDisplayName(user?.name || '') }}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                      title="Cancel"
                    >
                      <X size={18} />
                    </button>
                  </form>
                ) : (
                  <>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {displayName || 'Welcome Back'}
                    </h1>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Edit name"
                    >
                      <Edit3 size={16} />
                    </button>
                  </>
                )}
              </div>
              <p className="text-slate-400 text-sm mt-1">{user?.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={fetchAssessments}
              className="btn-secondary py-2.5 px-4 text-sm flex items-center gap-2"
              title="Refresh Data"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              Sync
            </button>
            <Link
              to="/assessment"
              className="btn-primary py-2.5 px-5 text-sm flex items-center gap-2 flex-1 md:flex-initial justify-center"
              style={{ textDecoration: 'none' }}
            >
              <Sparkles size={16} />
              New Assessment
            </Link>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="alert-danger mb-6 flex items-center gap-3 text-sm">
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {/* Total Assessments */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Tests</span>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(139, 92, 246, 0.15)' }}>
              <BarChart2 size={18} style={{ color: '#8b5cf6' }} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">{stats.total}</div>
          <div className="text-xs text-slate-400">Total screenings completed</div>
        </div>

        {/* Latest Classification */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Latest Status</span>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: latestAssessment
                  ? latestAssessment.prediction_code === 1 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)'
                  : 'rgba(148, 163, 184, 0.15)'
              }}
            >
              {latestAssessment ? (
                latestAssessment.prediction_code === 1 ? <ShieldAlert size={18} className="text-rose-500" /> : <CheckCircle2 size={18} className="text-emerald-500" />
              ) : (
                <Brain size={18} className="text-slate-400" />
              )}
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">
            {latestAssessment ? (
              <span className={latestAssessment.prediction_code === 1 ? 'text-rose-400' : 'text-emerald-400'}>
                {latestAssessment.prediction_code === 1 ? 'High Risk' : 'Low Risk'}
              </span>
            ) : (
              'None'
            )}
          </div>
          <div className="text-xs text-slate-400">
            {latestAssessment ? `Evaluated ${new Date(latestAssessment.createdAt).toLocaleDateString()}` : 'No test records'}
          </div>
        </div>

        {/* Latest Confidence */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Confidence</span>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59, 130, 246, 0.15)' }}>
              <TrendingUp size={18} style={{ color: '#3b82f6' }} />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {latestAssessment ? `${Math.round((latestAssessment.confidence || 0.8) * 100)}%` : '—'}
          </div>
          <div className="text-xs text-slate-400">Model certainty on latest prediction</div>
        </div>

        {/* Risk Ratio */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Low Risk Ratio</span>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
              <Activity size={18} style={{ color: '#10b981' }} />
            </div>
          </div>
          <div className="text-3xl font-bold text-emerald-400 mb-1">
            {stats.total > 0 ? `${Math.round((stats.lowRisk / stats.total) * 100)}%` : '—'}
          </div>
          <div className="text-xs text-slate-400">{stats.lowRisk} of {stats.total} screenings low risk</div>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="glass-card p-16 text-center">
          <div className="spinner mx-auto mb-4" />
          <p className="text-slate-400 text-sm">Loading your wellness dashboard...</p>
        </div>
      ) : assessments.length === 0 ? (
        /* Empty State */
        <div className="glass-card p-12 text-center max-w-xl mx-auto my-12">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))' }}
          >
            <Brain size={40} style={{ color: '#8b5cf6' }} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            No Assessments Yet
          </h2>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            Take your first mental wellness screening today. Our AI evaluates 12 evidence-informed
            lifestyle factors to provide immediate personalized feedback.
          </p>
          <Link
            to="/assessment"
            className="btn-primary inline-flex items-center gap-2"
            style={{ textDecoration: 'none' }}
          >
            Start Your First Assessment
            <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <>
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Timeline Trend Chart */}
            <div className="glass-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Confidence & Stress Trends</h3>
                  <p className="text-xs text-slate-400">Progression across your assessments over time</p>
                </div>
              </div>

              <div style={{ width: '100%', height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timelineData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        background: '#0f0f23',
                        borderColor: 'rgba(139,92,246,0.3)',
                        borderRadius: 12,
                        color: '#fff',
                        fontSize: 12
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="confidence"
                      name="Confidence (%)"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="stress"
                      name="Stress (1-10)"
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={{ fill: '#ef4444', r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="sleep"
                      name="Sleep (hrs)"
                      stroke="#06b6d4"
                      strokeWidth={2}
                      dot={{ fill: '#06b6d4', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Risk Distribution Chart */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-white mb-1">Risk Classification Ratio</h3>
              <p className="text-xs text-slate-400 mb-4">Overall breakdown of completed tests</p>

              <div style={{ width: '100%', height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={5}
                    >
                      {pieData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: '#0f0f23',
                        borderColor: 'rgba(139,92,246,0.3)',
                        borderRadius: 8,
                        color: '#fff',
                        fontSize: 12
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-center gap-6 mt-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-slate-300">Low Risk ({stats.lowRisk})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="text-slate-300">High Risk ({stats.highRisk})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Latest Assessment Factor Breakdown */}
          {latestAssessment && (
            <div className="glass-card p-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Latest Assessment Indicators</h3>
                  <p className="text-xs text-slate-400">
                    Snapshot from {new Date(latestAssessment.createdAt).toLocaleDateString()} at{' '}
                    {new Date(latestAssessment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedAssessment(latestAssessment)}
                  className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Eye size={14} />
                  View Full Insights
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {lifestyleMetrics.map((m) => (
                  <div key={m.label} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.1)' }}>
                    <div className="text-xs text-slate-400 mb-1">{m.label}</div>
                    <div className="text-xl font-bold text-white">
                      {m.value} <span className="text-xs text-slate-400 font-normal">{m.unit}</span>
                    </div>
                    <div className="progress-track mt-2">
                      <div
                        className="progress-fill"
                        style={{ width: `${Math.min(100, Math.round((m.value / m.max) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assessment History Table */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-white mb-1">Assessment History</h3>
            <p className="text-xs text-slate-400 mb-6">All historical screening sessions recorded for your account</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'rgba(139,92,246,0.15)', color: '#94a3b8' }}>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Classification</th>
                    <th className="pb-3 font-semibold">Confidence</th>
                    <th className="pb-3 font-semibold hidden md:table-cell">Sleep</th>
                    <th className="pb-3 font-semibold hidden md:table-cell">Social Media</th>
                    <th className="pb-3 font-semibold hidden sm:table-cell">Stress / Anxiety</th>
                    <th className="pb-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {assessments.map((a) => {
                    const isHigh = a.prediction_code === 1
                    return (
                      <tr key={a._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 text-slate-300">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} className="text-slate-500" />
                            <span>{new Date(a.createdAt).toLocaleDateString()}</span>
                            <span className="text-xs text-slate-500 hidden sm:inline">
                              {new Date(a.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </td>

                        <td className="py-4">
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                            style={{
                              background: isHigh ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                              color: isHigh ? '#f87171' : '#34d399',
                              border: `1px solid ${isHigh ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                            }}
                          >
                            {isHigh ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                            {a.prediction || (isHigh ? 'High Risk' : 'Low Risk')}
                          </span>
                        </td>

                        <td className="py-4 font-semibold text-white">
                          {Math.round((a.confidence || 0.75) * 100)}%
                        </td>

                        <td className="py-4 text-slate-400 hidden md:table-cell">
                          {a.inputs?.sleep_hours} hrs
                        </td>

                        <td className="py-4 text-slate-400 hidden md:table-cell">
                          {a.inputs?.daily_social_media_hours} hrs/day
                        </td>

                        <td className="py-4 text-slate-400 hidden sm:table-cell">
                          {a.inputs?.stress_level}/10 &middot; {a.inputs?.anxiety_level}/10
                        </td>

                        <td className="py-4 text-right">
                          <button
                            onClick={() => setSelectedAssessment(a)}
                            className="text-xs px-3 py-1.5 rounded-lg text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 transition-all font-medium inline-flex items-center gap-1"
                          >
                            <Eye size={12} />
                            Details
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Detail Modal */}
      {selectedAssessment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="glass-card max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative border border-purple-500/30">
            <button
              onClick={() => setSelectedAssessment(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: selectedAssessment.prediction_code === 1 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                  color: selectedAssessment.prediction_code === 1 ? '#ef4444' : '#10b981'
                }}
              >
                <Brain size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Assessment Snapshot</h3>
                <p className="text-xs text-slate-400">
                  Recorded on {new Date(selectedAssessment.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Prediction Banner */}
            <div
              className="p-4 rounded-xl mb-6 flex items-center justify-between"
              style={{
                background: selectedAssessment.prediction_code === 1 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                border: `1px solid ${selectedAssessment.prediction_code === 1 ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
              }}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Result</div>
                <div className={`text-xl font-bold ${selectedAssessment.prediction_code === 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {selectedAssessment.prediction}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">Confidence</div>
                <div className="text-2xl font-bold text-white">
                  {Math.round((selectedAssessment.confidence || 0.8) * 100)}%
                </div>
              </div>
            </div>

            {/* Input feature matrix */}
            <h4 className="text-sm font-semibold text-slate-300 mb-3">Recorded Factors & Habits</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Age / Gender', val: `${selectedAssessment.inputs?.age || '—'} yrs &middot; ${selectedAssessment.inputs?.gender || '—'}` },
                { label: 'Sleep Hours', val: `${selectedAssessment.inputs?.sleep_hours} hrs/night` },
                { label: 'Social Media', val: `${selectedAssessment.inputs?.daily_social_media_hours} hrs/day` },
                { label: 'Platforms', val: selectedAssessment.inputs?.platform_usage || '—' },
                { label: 'Bedtime Screen', val: `${selectedAssessment.inputs?.screen_time_before_sleep} hrs before bed` },
                { label: 'Physical Activity', val: `${selectedAssessment.inputs?.physical_activity} days/week` },
                { label: 'Stress Level', val: `${selectedAssessment.inputs?.stress_level} / 10` },
                { label: 'Anxiety Level', val: `${selectedAssessment.inputs?.anxiety_level} / 10` },
                { label: 'Digital Addiction', val: `${selectedAssessment.inputs?.addiction_level} / 10` },
                { label: 'Social Interaction', val: selectedAssessment.inputs?.social_interaction_level || '—' },
                { label: 'Academic Performance', val: `${selectedAssessment.inputs?.academic_performance} / 4.0 GPA` },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                  <div className="text-xs text-slate-400">{item.label}</div>
                  <div className="text-sm font-semibold text-white mt-0.5" dangerouslySetInnerHTML={{ __html: item.val }} />
                </div>
              ))}
            </div>

            {/* Probabilities if available */}
            {selectedAssessment.probabilities && (
              <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Class Probabilities</h4>
                <div className="space-y-2">
                  {Object.entries(selectedAssessment.probabilities).map(([label, prob]) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300">{label}</span>
                        <span className="text-slate-400">{Math.round(prob * 100)}%</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${Math.round(prob * 100)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedAssessment(null)}
                className="btn-secondary py-2 px-5 text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
