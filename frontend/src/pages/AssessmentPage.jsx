import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, ChevronLeft, Loader2, AlertTriangle, Brain } from 'lucide-react'
import api from '../services/api'

// ─── Step definitions matching exact model features ─────────────────────────
const STEPS = [
  {
    id: 'personal',
    title: 'Personal Information',
    subtitle: 'Basic demographic details',
    icon: '👤',
    fields: [
      {
        key: 'age',
        label: 'Age',
        type: 'number',
        placeholder: 'e.g. 17',
        min: 10, max: 100,
        hint: 'Your current age in years (10–100)',
        required: true,
      },
      {
        key: 'gender',
        label: 'Gender',
        type: 'radio',
        options: [
          { value: 'female', label: '♀ Female' },
          { value: 'male', label: '♂ Male' },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'social_media',
    title: 'Social Media Habits',
    subtitle: 'Your daily digital activity',
    icon: '📱',
    fields: [
      {
        key: 'daily_social_media_hours',
        label: 'Daily Social Media Hours',
        type: 'slider',
        min: 0, max: 24, step: 0.5,
        unit: 'hrs/day',
        hint: 'Average hours spent on social media daily',
        required: true,
      },
      {
        key: 'platform_usage',
        label: 'Primary Platform Used',
        type: 'card-select',
        options: [
          { value: 'Instagram', label: '📸 Instagram', desc: 'Photos & Reels' },
          { value: 'TikTok', label: '🎵 TikTok', desc: 'Short Videos' },
          { value: 'Both', label: '🌐 Both', desc: 'Instagram & TikTok' },
        ],
        required: true,
      },
      {
        key: 'screen_time_before_sleep',
        label: 'Screen Time Before Sleep',
        type: 'slider',
        min: 0, max: 5, step: 0.25,
        unit: 'hrs',
        hint: 'Hours of screen usage within 1 hour before sleeping',
        required: true,
      },
    ],
  },
  {
    id: 'health',
    title: 'Sleep & Physical Health',
    subtitle: 'Your lifestyle and physical wellness',
    icon: '💤',
    fields: [
      {
        key: 'sleep_hours',
        label: 'Average Sleep Hours',
        type: 'slider',
        min: 2, max: 12, step: 0.5,
        unit: 'hrs/night',
        hint: 'Average hours of sleep per night',
        required: true,
      },
      {
        key: 'physical_activity',
        label: 'Physical Activity (days/week)',
        type: 'slider',
        min: 0, max: 7, step: 1,
        unit: 'days/week',
        hint: 'Number of days per week you exercise or are physically active',
        required: true,
      },
    ],
  },
  {
    id: 'academic',
    title: 'Academic & Social',
    subtitle: 'Your performance and interactions',
    icon: '🎓',
    fields: [
      {
        key: 'academic_performance',
        label: 'Academic Performance (GPA-scale)',
        type: 'slider',
        min: 0, max: 4, step: 0.1,
        unit: '/4.0',
        hint: 'Your academic performance on a 0–4.0 GPA scale',
        required: true,
      },
      {
        key: 'social_interaction_level',
        label: 'Social Interaction Level',
        type: 'card-select',
        options: [
          { value: 'high', label: '🤝 High', desc: 'Very socially active' },
          { value: 'medium', label: '👋 Medium', desc: 'Moderate social life' },
          { value: 'low', label: '🚶 Low', desc: 'Mostly alone / introverted' },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'mental',
    title: 'Mental Wellness Indicators',
    subtitle: 'Self-reported emotional wellbeing',
    icon: '🧠',
    emergencyFields: ['stress_level', 'anxiety_level'],
    fields: [
      {
        key: 'stress_level',
        label: 'Stress Level',
        type: 'scale',
        min: 1, max: 10,
        lowLabel: 'Very Low', highLabel: 'Extremely High',
        hint: 'How stressed have you felt this week? (1 = very low, 10 = extreme)',
        required: true,
      },
      {
        key: 'anxiety_level',
        label: 'Anxiety Level',
        type: 'scale',
        min: 1, max: 10,
        lowLabel: 'Very Low', highLabel: 'Severe',
        hint: 'How anxious have you felt this week? (1 = very low, 10 = severe)',
        required: true,
      },
      {
        key: 'addiction_level',
        label: 'Social Media Addiction Level',
        type: 'scale',
        min: 1, max: 10,
        lowLabel: 'Not at all', highLabel: 'Extremely Addicted',
        hint: 'How addicted do you feel to social media? (1 = not at all, 10 = extremely)',
        required: true,
      },
    ],
  },
]

// Default form values
const DEFAULT_VALUES = {
  age: '',
  gender: '',
  daily_social_media_hours: 4,
  platform_usage: '',
  sleep_hours: 7,
  screen_time_before_sleep: 1,
  academic_performance: 2.5,
  physical_activity: 3,
  social_interaction_level: '',
  stress_level: 5,
  anxiety_level: 5,
  addiction_level: 5,
}

// ─── Sub-components ──────────────────────────────────────────────────────────
function FieldLabel({ label, hint }) {
  return (
    <div className="mb-3">
      <label className="text-white font-semibold text-base">{label}</label>
      {hint && <p className="text-slate-400 text-sm mt-0.5">{hint}</p>}
    </div>
  )
}

function NumberInput({ field, value, onChange, error }) {
  return (
    <div>
      <FieldLabel label={field.label} hint={field.hint} />
      <input
        type="number"
        className={`input-field ${error ? 'border-red-500' : ''}`}
        placeholder={field.placeholder}
        min={field.min}
        max={field.max}
        value={value}
        onChange={e => onChange(field.key, e.target.value)}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

function RadioInput({ field, value, onChange, error }) {
  return (
    <div>
      <FieldLabel label={field.label} hint={field.hint} />
      <div className="flex gap-4">
        {field.options.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(field.key, opt.value)}
            className="flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: value === opt.value ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)' : 'rgba(15,15,35,0.8)',
              border: value === opt.value ? 'none' : '1px solid rgba(139,92,246,0.3)',
              color: value === opt.value ? 'white' : '#94a3b8',
              transform: value === opt.value ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  )
}

function SliderInput({ field, value, onChange }) {
  const pct = ((value - field.min) / (field.max - field.min)) * 100

  return (
    <div>
      <FieldLabel label={field.label} hint={field.hint} />
      <div className="flex items-center justify-between mb-3">
        <span className="text-slate-400 text-sm">{field.min}</span>
        <span
          className="font-bold text-xl gradient-text"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          {Number(value).toFixed(field.step < 1 ? 1 : 0)} {field.unit}
        </span>
        <span className="text-slate-400 text-sm">{field.max}</span>
      </div>
      <input
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={e => onChange(field.key, parseFloat(e.target.value))}
        style={{
          width: '100%',
          background: `linear-gradient(to right, #8b5cf6 ${pct}%, rgba(139,92,246,0.2) ${pct}%)`,
        }}
      />
    </div>
  )
}

function ScaleInput({ field, value, onChange }) {
  const nums = Array.from({ length: field.max - field.min + 1 }, (_, i) => i + field.min)
  const color = value <= 3 ? '#10b981' : value <= 6 ? '#f59e0b' : '#ef4444'

  return (
    <div>
      <FieldLabel label={field.label} hint={field.hint} />
      <div className="flex gap-2 flex-wrap justify-between mb-2">
        {nums.map(n => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(field.key, n)}
            className="flex-1 min-w-[2.5rem] h-10 rounded-lg text-sm font-semibold transition-all duration-150"
            style={{
              background: value === n
                ? `linear-gradient(135deg, ${color}, ${color}aa)`
                : 'rgba(15,15,35,0.8)',
              border: value === n ? 'none' : '1px solid rgba(139,92,246,0.25)',
              color: value === n ? 'white' : '#64748b',
              transform: value === n ? 'scale(1.1)' : 'scale(1)',
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-slate-500">
        <span>{field.lowLabel}</span>
        <span>{field.highLabel}</span>
      </div>
      {value >= 8 && (field.key === 'stress_level' || field.key === 'anxiety_level') && (
        <div className="mt-3 alert-warning flex items-start gap-2 text-sm">
          <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
          <span>
            If you're experiencing severe distress, please reach out to a mental health professional or
            call a crisis helpline immediately. You are not alone.
          </span>
        </div>
      )}
    </div>
  )
}

function CardSelect({ field, value, onChange, error }) {
  return (
    <div>
      <FieldLabel label={field.label} hint={field.hint} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {field.options.map(opt => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(field.key, opt.value)}
            className="p-4 rounded-xl text-left transition-all duration-200"
            style={{
              background: value === opt.value ? 'rgba(139,92,246,0.2)' : 'rgba(15,15,35,0.8)',
              border: value === opt.value
                ? '2px solid #8b5cf6'
                : '2px solid rgba(139,92,246,0.2)',
              transform: value === opt.value ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            <div className="text-xl mb-1">{opt.label.split(' ')[0]}</div>
            <div className="text-white text-sm font-medium">{opt.label.split(' ').slice(1).join(' ')}</div>
            <div className="text-slate-400 text-xs mt-1">{opt.desc}</div>
          </button>
        ))}
      </div>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  )
}

// ─── Main Assessment Page ────────────────────────────────────────────────────
export default function AssessmentPage() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(DEFAULT_VALUES)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const navigate = useNavigate()

  const totalSteps = STEPS.length
  const currentStep = STEPS[step]
  const progress = ((step + 1) / totalSteps) * 100

  const handleChange = (key, value) => {
    setValues(v => ({ ...v, [key]: value }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  const validateStep = () => {
    const errs = {}
    currentStep.fields.forEach(f => {
      const v = values[f.key]
      if (f.required && (v === '' || v === null || v === undefined)) {
        errs[f.key] = `${f.label} is required`
      }
      if (f.type === 'number' && v !== '') {
        const n = parseFloat(v)
        if (isNaN(n)) errs[f.key] = `${f.label} must be a number`
        else if (n < f.min || n > f.max) errs[f.key] = `${f.label} must be between ${f.min} and ${f.max}`
      }
    })
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleNext = () => {
    if (!validateStep()) return
    if (step < totalSteps - 1) setStep(s => s + 1)
    else handleSubmit()
  }

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    setApiError('')
    try {
      const payload = {
        ...values,
        age: parseFloat(values.age),
        daily_social_media_hours: parseFloat(values.daily_social_media_hours),
        sleep_hours: parseFloat(values.sleep_hours),
        screen_time_before_sleep: parseFloat(values.screen_time_before_sleep),
        academic_performance: parseFloat(values.academic_performance),
        physical_activity: parseFloat(values.physical_activity),
        stress_level: parseInt(values.stress_level, 10),
        anxiety_level: parseInt(values.anxiety_level, 10),
        addiction_level: parseInt(values.addiction_level, 10),
      }

      const res = await api.post('/assessments', payload)
      navigate('/results', { state: { result: res.data, inputs: payload } })
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.detail || 'Submission failed. Please try again.'
      setApiError(typeof msg === 'string' ? msg : JSON.stringify(msg))
    } finally {
      setLoading(false)
    }
  }

  const renderField = (field) => {
    const val = values[field.key]
    const err = errors[field.key]
    switch (field.type) {
      case 'number': return <NumberInput key={field.key} field={field} value={val} onChange={handleChange} error={err} />
      case 'radio': return <RadioInput key={field.key} field={field} value={val} onChange={handleChange} error={err} />
      case 'slider': return <SliderInput key={field.key} field={field} value={val} onChange={handleChange} />
      case 'scale': return <ScaleInput key={field.key} field={field} value={val} onChange={handleChange} />
      case 'card-select': return <CardSelect key={field.key} field={field} value={val} onChange={handleChange} error={err} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
          >
            <Brain size={28} color="white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Mental Wellness Assessment
          </h1>
          <p className="text-slate-400">Answer honestly for the most accurate insights</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Step {step + 1} of {totalSteps}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          {/* Step dots */}
          <div className="flex justify-between mt-3">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all"
                  style={{
                    background: i <= step
                      ? 'linear-gradient(135deg, #8b5cf6, #3b82f6)'
                      : 'rgba(15,15,35,0.8)',
                    border: i === step
                      ? 'none'
                      : i < step
                        ? 'none'
                        : '1px solid rgba(139,92,246,0.3)',
                    color: i <= step ? 'white' : '#64748b',
                  }}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="text-xs text-slate-500 hidden sm:block">{s.icon}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step card */}
        <div className="glass-card p-8">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{currentStep.icon}</span>
              <div>
                <h2 className="text-xl font-bold text-white">{currentStep.title}</h2>
                <p className="text-slate-400 text-sm">{currentStep.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {currentStep.fields.map(renderField)}
          </div>

          {apiError && (
            <div className="alert-danger mt-6 flex items-start gap-2 text-sm">
              <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
              <span>{apiError}</span>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="btn-secondary flex items-center gap-2 flex-1"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            )}
            <button
              type="button"
              onClick={handleNext}
              disabled={loading}
              className="btn-primary flex items-center justify-center gap-2 flex-1"
            >
              {loading ? (
                <><Loader2 size={18} className="animate-spin" /> Analyzing...</>
              ) : step === totalSteps - 1 ? (
                <>Submit Assessment <Brain size={18} /></>
              ) : (
                <>Next <ChevronRight size={18} /></>
              )}
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center text-xs text-slate-500 leading-relaxed">
          <AlertTriangle size={12} className="inline mr-1" />
          This assessment is for educational screening purposes only and is NOT a medical diagnosis.
          If you are in crisis, please call your local emergency services or a mental health helpline immediately.
        </div>
      </div>
    </div>
  )
}
