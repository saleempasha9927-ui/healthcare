import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import {
  Brain, Download, RefreshCw, AlertTriangle, CheckCircle2,
  TrendingUp, Heart, Moon, Dumbbell, Smartphone, Users,
  Phone, ExternalLink, ArrowRight
} from 'lucide-react'
import {
  RadialBarChart, RadialBar, PieChart, Pie, Cell,
  ResponsiveContainer, Tooltip
} from 'recharts'
import BrainVisualization from '../three/BrainVisualization'

const COLORS = {
  purple: '#8b5cf6',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  green: '#10b981',
  yellow: '#f59e0b',
  red: '#ef4444',
}

function ConfidenceMeter({ value }) {
  const pct = Math.round(value * 100)
  const color = pct < 50 ? COLORS.yellow : pct < 75 ? COLORS.blue : COLORS.purple
  const data = [{ value: pct, fill: color }]

  return (
    <div className="text-center">
      <div className="relative inline-block">
        <ResponsiveContainer width={180} height={180}>
          <RadialBarChart
            innerRadius={60}
            outerRadius={80}
            data={[{ value: pct }, { value: 100 - pct }]}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar dataKey="value" cornerRadius={8} background={{ fill: 'rgba(139,92,246,0.1)' }}>
              <Cell fill={color} />
              <Cell fill="transparent" />
            </RadialBar>
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{pct}%</span>
          <span className="text-xs text-slate-400">Confidence</span>
        </div>
      </div>
    </div>
  )
}

function WellnessTip({ icon: Icon, color, title, body }) {
  return (
    <div
      className="glass-card p-5 transition-all duration-200 hover:-translate-y-0.5"
      onMouseEnter={e => e.currentTarget.style.borderColor = color}
      onMouseLeave={e => e.currentTarget.style.borderColor = ''}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}20` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
          <p className="text-slate-400 text-xs leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  )
}

function getWellnessTips(predCode, inputs) {
  const tips = []

  if (inputs.sleep_hours < 7) {
    tips.push({
      icon: Moon,
      color: COLORS.blue,
      title: 'Improve Sleep Quality',
      body: `You reported ${inputs.sleep_hours} hours of sleep. Adults need 7–9 hours. Create a consistent bedtime routine and avoid screens 30 minutes before bed.`,
    })
  }

  if (inputs.daily_social_media_hours > 4) {
    tips.push({
      icon: Smartphone,
      color: COLORS.purple,
      title: 'Reduce Screen Time',
      body: `${inputs.daily_social_media_hours} hrs/day on social media is above average. Try the 20-20-20 rule or set app usage limits to protect your mental health.`,
    })
  }

  if (inputs.physical_activity < 3) {
    tips.push({
      icon: Dumbbell,
      color: COLORS.cyan,
      title: 'Increase Physical Activity',
      body: `You exercise ${inputs.physical_activity} days/week. Aim for at least 3–5 days. Even a 30-minute daily walk significantly improves mood and reduces anxiety.`,
    })
  }

  if (inputs.stress_level >= 7) {
    tips.push({
      icon: Heart,
      color: COLORS.red,
      title: 'Manage Stress Actively',
      body: `Your stress level is ${inputs.stress_level}/10. Try mindfulness meditation, deep breathing, journaling, or talk therapy to build resilience.`,
    })
  }

  if (inputs.social_interaction_level === 'low') {
    tips.push({
      icon: Users,
      color: COLORS.green,
      title: 'Build Social Connections',
      body: 'Social isolation amplifies mental health risks. Try joining a club, reaching out to friends, or attending community events — even small interactions help.',
    })
  }

  if (inputs.anxiety_level >= 7) {
    tips.push({
      icon: TrendingUp,
      color: COLORS.yellow,
      title: 'Address Anxiety Early',
      body: `With an anxiety level of ${inputs.anxiety_level}/10, consider cognitive behavioral techniques or speak with a counselor. Early intervention is very effective.`,
    })
  }

  // Always add professional help
  tips.push({
    icon: Brain,
    color: COLORS.purple,
    title: 'Consult a Professional',
    body: 'AI screening cannot replace professional evaluation. A licensed therapist or psychiatrist can provide a proper assessment and personalized treatment if needed.',
  })

  return tips.slice(0, 6)
}

export default function ResultsPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!state?.result) navigate('/assessment', { replace: true })
  }, [state, navigate])

  if (!state?.result) return null

  const { result, inputs } = state
  const { prediction, prediction_code, confidence, probabilities, disclaimer } = result

  const isHighRisk = prediction_code === 1
  const riskColor = isHighRisk ? COLORS.red : COLORS.green
  const riskLabel = isHighRisk ? 'High Depression Risk' : 'Low Depression Risk'
  const riskIcon = isHighRisk ? '⚠️' : '✅'

  const tips = getWellnessTips(prediction_code, inputs)

  // Build pie data for probabilities
  const pieData = probabilities
    ? Object.entries(probabilities).map(([label, pct]) => ({
        name: label,
        value: Math.round(pct * 100),
      }))
    : []

  const pieFill = [COLORS.green, COLORS.red]

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1
            className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Your Wellness{' '}
            <span className="gradient-text">Assessment Results</span>
          </h1>
          <p className="text-slate-400">Powered by your trained AI model — for educational screening only</p>
        </div>

        {/* Main result card */}
        <div className="glass-card p-8 mb-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">

            {/* Brain 3D */}
            <div className="relative">
              <BrainVisualization predictionCode={prediction_code} size="result" />
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-medium text-white"
                style={{ background: `${riskColor}30`, border: `1px solid ${riskColor}60` }}
              >
                {riskIcon} {riskLabel}
              </div>
            </div>

            {/* Result details */}
            <div>
              <div className="mb-6">
                <div className="text-sm text-slate-400 mb-1">AI Model Prediction</div>
                <div
                  className="text-3xl font-bold mb-2"
                  style={{ color: riskColor, fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {riskIcon} {prediction}
                </div>
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${riskColor}20`,
                    color: riskColor,
                    border: `1px solid ${riskColor}40`,
                  }}
                >
                  RandomForestClassifier Output
                </div>
              </div>

              {/* Confidence Meter */}
              {confidence !== null && confidence !== undefined && (
                <div className="mb-6">
                  <ConfidenceMeter value={confidence} />
                  <p className="text-center text-xs text-slate-400 mt-2">
                    Model confidence in this prediction
                  </p>
                </div>
              )}

              {/* Probabilities */}
              {pieData.length > 0 && (
                <div>
                  <div className="text-sm text-slate-400 mb-3">Probability Breakdown</div>
                  {pieData.map((d, i) => (
                    <div key={d.name} className="mb-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">{d.name}</span>
                        <span style={{ color: pieFill[i] }}>{d.value}%</span>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${d.value}%`,
                            background: `linear-gradient(90deg, ${pieFill[i]}, ${pieFill[i]}bb)`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Important disclaimer */}
        <div className="mb-6">
          {isHighRisk ? (
            <div
              className="glass-card p-5 flex items-start gap-4"
              style={{ borderColor: 'rgba(239,68,68,0.3)' }}
            >
              <AlertTriangle size={22} style={{ color: COLORS.red, flexShrink: 0 }} />
              <div>
                <h3 className="text-white font-semibold mb-1">Important Notice</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  This screening suggests elevated risk indicators. <strong>This is NOT a diagnosis.</strong>{' '}
                  Please consult a licensed mental health professional for a proper evaluation.
                  If you're in crisis, call a helpline immediately.
                </p>
                <div className="flex flex-wrap gap-3 mt-3">
                  <a
                    href="tel:988"
                    className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg"
                    style={{ background: `${COLORS.red}20`, color: COLORS.red, border: `1px solid ${COLORS.red}40` }}
                  >
                    <Phone size={14} /> Call 988 (Crisis)
                  </a>
                  <a
                    href="https://www.crisistextline.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg"
                    style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.3)' }}
                  >
                    <ExternalLink size={14} /> Crisis Text Line
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-5 flex items-start gap-4" style={{ borderColor: 'rgba(16,185,129,0.3)' }}>
              <CheckCircle2 size={22} style={{ color: COLORS.green, flexShrink: 0 }} />
              <div>
                <h3 className="text-white font-semibold mb-1">Positive Screening Result</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Your indicators suggest a lower risk profile. Continue your healthy habits and monitor
                  your wellness regularly. <strong>This does NOT mean you are free from mental health challenges.</strong>{' '}
                  Always consult a professional if you have concerns.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input summary */}
        <div className="glass-card p-6 mb-6">
          <h2 className="text-white font-bold text-lg mb-4">Your Assessment Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { label: 'Age', value: `${inputs.age} yrs` },
              { label: 'Gender', value: inputs.gender },
              { label: 'Social Media', value: `${inputs.daily_social_media_hours} hrs/day` },
              { label: 'Platform', value: inputs.platform_usage },
              { label: 'Sleep', value: `${inputs.sleep_hours} hrs` },
              { label: 'Screen before sleep', value: `${inputs.screen_time_before_sleep} hrs` },
              { label: 'Academic GPA', value: `${Number(inputs.academic_performance).toFixed(1)}/4.0` },
              { label: 'Physical Activity', value: `${inputs.physical_activity} days/wk` },
              { label: 'Social Level', value: inputs.social_interaction_level },
              { label: 'Stress Level', value: `${inputs.stress_level}/10` },
              { label: 'Anxiety Level', value: `${inputs.anxiety_level}/10` },
              { label: 'Addiction Level', value: `${inputs.addiction_level}/10` },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="p-3 rounded-xl"
                style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}
              >
                <div className="text-slate-400 text-xs mb-1">{label}</div>
                <div className="text-white font-medium text-sm capitalize">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized tips */}
        <div className="mb-6">
          <h2 className="text-white font-bold text-xl mb-4">
            💡 Personalized Wellness <span className="gradient-text">Guidance</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {tips.map((tip, i) => (
              <WellnessTip key={i} {...tip} />
            ))}
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="glass-card p-5 mb-6" style={{ borderColor: 'rgba(245,158,11,0.2)' }}>
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} style={{ color: COLORS.yellow, flexShrink: 0, marginTop: 2 }} />
            <p className="text-slate-400 text-xs leading-relaxed">
              <strong className="text-slate-300">Medical Disclaimer:</strong>{' '}
              {disclaimer || 'MindCare AI provides experimental AI screening insights for educational purposes only. These results are NOT a clinical diagnosis or medical advice. The model\'s predictions should not be used to make health decisions. Always consult a qualified mental health professional for diagnosis and treatment.'}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/assessment"
            className="btn-secondary flex items-center gap-2"
            style={{ textDecoration: 'none', display: 'inline-flex' }}
          >
            <RefreshCw size={18} />
            Retake Assessment
          </Link>
          <Link
            to="/dashboard"
            className="btn-primary flex items-center gap-2"
            style={{ textDecoration: 'none', display: 'inline-flex' }}
          >
            View Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
