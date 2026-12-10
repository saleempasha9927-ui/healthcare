import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Brain, ArrowRight, Shield, Zap, BarChart3, Heart,
  CheckCircle2, ChevronRight
} from 'lucide-react'
import BrainVisualization from '../three/BrainVisualization'
import { useAuth } from '../context/AuthContext'

function AnimatedCounter({ end, label }) {
  const ref = useRef(null)
  useEffect(() => {
    let start = 0
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start = Math.min(start + step, end)
      if (ref.current) ref.current.textContent = Math.floor(start).toLocaleString()
      if (start >= end) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [end])

  return (
    <div className="text-center">
      <div className="text-4xl font-bold gradient-text" ref={ref}>0</div>
      <div className="text-slate-400 text-sm mt-1">{label}</div>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description, color }) {
  return (
    <div
      className="glass-card p-6 transition-all duration-300 hover:-translate-y-1 cursor-default"
      style={{ '--hover-shadow': `0 20px 40px rgba(0,0,0,0.4)` }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 20px ${color}22`}
      onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}20` }}
      >
        <Icon size={22} style={{ color }} />
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

function StepCard({ number, title, desc }) {
  return (
    <div className="flex gap-4">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white text-sm"
        style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
      >
        {number}
      </div>
      <div>
        <h4 className="text-white font-semibold mb-1">{title}</h4>
        <p className="text-slate-400 text-sm">{desc}</p>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const { user } = useAuth()

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Screening',
      description: 'Our trained machine learning model analyzes 12 key wellness indicators using Random Forest classification.',
      color: '#8b5cf6',
    },
    {
      icon: Shield,
      title: 'Private & Secure',
      description: 'Your assessment data is encrypted and never shared. We prioritize your privacy above everything.',
      color: '#3b82f6',
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get real-time wellness insights powered by a trained ML model in under a second.',
      color: '#06b6d4',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track your mental wellness trends over time with interactive charts and history.',
      color: '#10b981',
    },
    {
      icon: Heart,
      title: 'Personalized Guidance',
      description: 'Receive actionable wellness suggestions tailored to your assessment results.',
      color: '#f59e0b',
    },
    {
      icon: CheckCircle2,
      title: 'Scientifically Informed',
      description: 'Built on research-backed mental health indicators, not generic questionnaires.',
      color: '#ec4899',
    },
  ]

  const steps = [
    { number: 1, title: 'Create Account', desc: 'Sign up for free and secure your assessment history.' },
    { number: 2, title: 'Take the Assessment', desc: 'Answer 12 research-backed questions about your daily habits and wellbeing.' },
    { number: 3, title: 'Get AI Insights', desc: 'Our model processes your inputs and generates a wellness screening result.' },
    { number: 4, title: 'Review & Track', desc: 'View detailed results, suggestions, and track progress over time.' },
  ]

  return (
    <div className="relative min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="fade-in-up">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                style={{
                  background: 'rgba(139, 92, 246, 0.15)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  color: '#a78bfa',
                }}
              >
                <Zap size={14} />
                AI-Powered Mental Wellness Platform
              </div>

              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <span className="text-white">Understand Your</span>
                <br />
                <span className="gradient-text">Mental Wellness</span>
                <br />
                <span className="text-white">with AI</span>
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
                Discover insights about your mental wellness through intelligent data analysis
                and personalized insights. Powered by a trained machine learning model.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  to={user ? '/assessment' : '/signup'}
                  className="btn-primary flex items-center gap-2 text-base"
                  style={{ textDecoration: 'none', display: 'inline-flex' }}
                >
                  Start Assessment
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to={user ? '/dashboard' : '/login'}
                  className="btn-secondary flex items-center gap-2 text-base"
                  style={{ textDecoration: 'none', display: 'inline-flex' }}
                >
                  Explore Dashboard
                  <ChevronRight size={18} />
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4">
                {['Not a Medical Device', 'Private & Secure', 'Free to Use'].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5" style={{ color: '#64748b', fontSize: '13px' }}>
                    <CheckCircle2 size={14} style={{ color: '#10b981' }} />
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 3D Brain */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />
              <BrainVisualization size="hero" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: '#475569', fontSize: '12px' }}
        >
          <span>Scroll to explore</span>
          <div
            className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
            style={{ borderColor: '#334155' }}
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{
                background: '#8b5cf6',
                animation: 'bounce 1.5s infinite',
              }}
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-16 border-y"
        style={{ borderColor: 'rgba(139, 92, 246, 0.1)' }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter end={12} label="ML Features Analyzed" />
            <AnimatedCounter end={2} label="Prediction Classes" />
            <AnimatedCounter end={100} label="Random Forest Trees" />
            <AnimatedCounter end={99} label="Uptime %" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-white mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Everything You Need for{' '}
              <span className="gradient-text">Mental Wellness</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A comprehensive platform that combines cutting-edge AI with mental health research
              to provide meaningful wellness insights.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="py-24"
        style={{ background: 'rgba(15, 15, 35, 0.4)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2
                className="text-4xl font-bold text-white mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                How <span className="gradient-text">It Works</span>
              </h2>
              <p className="text-slate-400 mb-10">
                A simple, evidence-informed process to understand your mental wellness in minutes.
              </p>
              <div className="space-y-8">
                {steps.map((s) => <StepCard key={s.number} {...s} />)}
              </div>
            </div>
            <div className="glass-card p-8">
              <div className="mb-6">
                <div className="text-sm text-slate-400 mb-2">Model Architecture</div>
                <div className="text-white font-semibold text-xl">RandomForestClassifier</div>
                <div className="text-slate-400 text-sm mt-1">Pipeline with ColumnTransformer</div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Sleep Patterns', pct: 27 },
                  { label: 'Stress Level', pct: 23 },
                  { label: 'Social Media Usage', pct: 19 },
                  { label: 'Anxiety Level', pct: 18 },
                  { label: 'Other Indicators', pct: 13 },
                ].map(({ label, pct }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">{label}</span>
                      <span className="text-slate-400">{pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-xs text-slate-500">
                Feature importances from the trained model
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="glass-card p-12">
            <Brain size={48} className="mx-auto mb-6" style={{ color: '#8b5cf6' }} />
            <h2
              className="text-4xl font-bold text-white mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Ready to understand your <span className="gradient-text">mental wellness</span>?
            </h2>
            <p className="text-slate-400 mb-8">
              Take the AI-powered assessment and get instant, personalized insights.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to={user ? '/assessment' : '/signup'}
                className="btn-primary flex items-center gap-2 text-base"
                style={{ textDecoration: 'none', display: 'inline-flex' }}
              >
                Start Free Assessment
                <ArrowRight size={18} />
              </Link>
            </div>
            <div
              className="mt-6 text-xs"
              style={{ color: '#475569' }}
            >
              ⚠️ MindCare AI is an educational screening tool, NOT a medical device.
              Always consult a licensed professional for health concerns.
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-8 border-t text-center text-slate-500 text-sm"
        style={{ borderColor: 'rgba(139, 92, 246, 0.1)' }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Brain size={16} style={{ color: '#8b5cf6' }} />
          <span className="font-semibold text-slate-400">MindCare AI</span>
        </div>
        <p>© 2024 MindCare AI. For educational purposes only. Not a medical diagnostic tool.</p>
      </footer>
    </div>
  )
}
