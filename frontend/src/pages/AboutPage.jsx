import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Brain, Shield, Cpu, Lock, HeartHandshake, Phone, ExternalLink,
  ChevronDown, ArrowRight, CheckCircle2, AlertTriangle, Sparkles,
  Activity, Moon, Smartphone, HelpCircle, Layers, FileCode
} from 'lucide-react'

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const featuresList = [
    {
      title: 'Sleep Hygiene & Duration',
      factor: 'sleep_hours, screen_time_before_sleep',
      desc: 'Sleep architecture directly regulates serotonin and cortisol levels. Screen exposure prior to sleep suppresses melatonin production, compounding stress vulnerability.',
      icon: Moon,
      color: '#3b82f6',
    },
    {
      title: 'Digital Lifestyle & Screen Habits',
      factor: 'daily_social_media_hours, platform_usage',
      desc: 'High daily exposure to algorithmic feeds and passive consumption on platforms like TikTok and Instagram has documented correlations with depressive symptoms and FOMO.',
      icon: Smartphone,
      color: '#8b5cf6',
    },
    {
      title: 'Perceived Stress & Anxiety',
      factor: 'stress_level, anxiety_level, addiction_level',
      desc: 'Quantifies chronic emotional load, somatic tension, and psychological reliance on connected devices on validated 1–10 psychometric scales.',
      icon: Activity,
      color: '#ef4444',
    },
    {
      title: 'Physical Activity & Social Bonds',
      factor: 'physical_activity, social_interaction_level',
      desc: 'Regular cardiovascular movement stimulates brain-derived neurotrophic factor (BDNF), while face-to-face social bonds buffer against depressive mood.',
      icon: HeartHandshake,
      color: '#10b981',
    },
  ]

  const faqs = [
    {
      q: 'Is MindCare AI a replacement for a licensed doctor or therapist?',
      a: 'No. MindCare AI is purely an educational screening and risk-awareness tool. It utilizes statistical machine learning algorithms to detect correlative wellness indicators, but it cannot make clinical psychiatric diagnoses, prescribe treatments, or substitute professional healthcare evaluations.'
    },
    {
      q: 'How does the Random Forest model generate predictions?',
      a: 'Our Python ML microservice loads an ensemble Random Forest classifier trained on multidimensional mental health survey records. It evaluates non-linear relationships across 12 behavioral and psychological variables, aggregating the consensus of multiple decision trees to assess overall depression risk classification.'
    },
    {
      q: 'Is my personal information and assessment data secure?',
      a: 'Yes. MindCare AI employs encrypted data transport, bcrypt password hashing, and stateless JWT token authentication. We do not sell, rent, or distribute personal mental wellness responses to third parties or advertising networks.'
    },
    {
      q: 'What should I do if my screening results indicate High Risk?',
      a: 'A high-risk screening indicates that your current lifestyle and psychological indicators match profiles with heightened depressive stress. We strongly recommend scheduling a consultation with a licensed psychologist, counselor, or general practitioner, and utilizing the free emergency hotlines listed on this page.'
    },
  ]

  const helplines = [
    {
      country: 'United States & Canada',
      service: '988 Suicide & Crisis Lifeline',
      contact: 'Call or Text 988',
      link: 'https://988lifeline.org',
      available: '24/7 &middot; Free & Confidential',
    },
    {
      country: 'United Kingdom',
      service: 'NHS Mental Health / Samaritans',
      contact: 'Call 111 (NHS) or 116 123 (Samaritans)',
      link: 'https://www.samaritans.org',
      available: '24/7 &middot; Free & Confidential',
    },
    {
      country: 'India',
      service: 'Tele-MANAS & KIRAN National Helpline',
      contact: 'Call 14416 or 1800-599-0019',
      link: 'https://telemanas.mohfw.gov.in',
      available: '24/7 &middot; Multilingual Support',
    },
    {
      country: 'International',
      service: 'Befrienders Worldwide & Find A Helpline',
      contact: 'Search Global Support Helplines',
      link: 'https://findahelpline.com',
      available: 'Free confidential support in 130+ nations',
    },
  ]

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-wide uppercase"
          style={{
            background: 'rgba(139, 92, 246, 0.15)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            color: '#a78bfa',
          }}
        >
          <Sparkles size={14} />
          Ethical & Informed AI
        </div>

        <h1
          className="text-4xl sm:text-5xl font-extrabold text-white mb-6"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Intelligent Screening for <span className="gradient-text">Mental Wellness</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
          MindCare AI was founded on a simple yet crucial conviction: mental wellness screening
          should be proactive, private, accessible, and grounded in rigorous data science.
        </p>
      </div>

      {/* Mission & Architecture Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <div className="glass-card p-8 flex flex-col justify-between">
          <div>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' }}
            >
              <Brain size={26} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our Mission
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Modern digital life has introduced unprecedented disruptions to our circadian rhythms,
              social connectedness, and cognitive baseline. Many individuals experience rising anxiety
              and depressive tendencies without recognizing the compounded impact of screen overload,
              fragmented sleep, and lack of physical restoration.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              MindCare AI bridges this awareness gap. By synthesizing lifestyle patterns and psychological
              indicators into objective risk evaluations, we empower individuals to identify distress
              patterns early and take decisive wellness steps.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/5 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-400">12</div>
              <div className="text-xs text-slate-400 mt-1">Core Features</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">&lt; 1s</div>
              <div className="text-xs text-slate-400 mt-1">Inference Time</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400">100%</div>
              <div className="text-xs text-slate-400 mt-1">Private Sessions</div>
            </div>
          </div>
        </div>

        {/* Technical Architecture */}
        <div className="glass-card p-8 flex flex-col justify-between">
          <div>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}
            >
              <Cpu size={26} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Machine Learning Engine
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Our inference backend is orchestrated through a specialized Python Flask microservice
              hosting an optimized <strong>Scikit-Learn Pipeline</strong>:
            </p>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>ColumnTransformer Preprocessing:</strong> Automatic categorical one-hot encoding for platform and social interaction metrics alongside numeric feature normalization.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Random Forest Classifier:</strong> An ensemble of decision trees trained to detect intricate non-linear decision boundaries and mitigate single-variable bias.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Probabilistic Calibration:</strong> Outputs probabilistic confidence distributions, providing users with nuanced certainty levels rather than simple binary classifications.</span>
              </li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-purple-900/10 border border-purple-500/20 text-xs text-slate-400 mt-6 flex items-center gap-2">
            <FileCode size={16} className="text-purple-400 flex-shrink-0" />
            <span>Standardized inputs ensure reproducible, deterministic inference across all client devices.</span>
          </div>
        </div>
      </div>

      {/* The 12 Features Breakdown */}
      <div className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            What Our Model Analyzes
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            12 evidence-informed dimensions categorized into four core behavioral domains.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresList.map((f, i) => {
            const Icon = f.icon
            return (
              <div key={i} className="glass-card p-6 flex gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${f.color}20`, color: f.color }}
                >
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-1">{f.title}</h3>
                  <div className="text-xs font-mono text-purple-300 mb-2">{f.factor}</div>
                  <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Emergency Resources Directory */}
      <div className="glass-card p-8 mb-16 border border-rose-500/20 relative overflow-hidden">
        <div
          className="absolute right-0 top-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.1) 0%, transparent 70%)' }}
        />

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400">
            <Phone size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Immediate Help & Crisis Helplines
            </h2>
            <p className="text-slate-400 text-xs">
              If you or someone you know is in crisis or experiencing severe emotional distress, please reach out now.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {helplines.map((h, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-1">{h.country}</div>
                <div className="text-sm font-bold text-white mb-2">{h.service}</div>
                <div className="text-xs text-slate-300 font-mono mb-2">{h.contact}</div>
                <div className="text-[11px] text-slate-400" dangerouslySetInnerHTML={{ __html: h.available }} />
              </div>
              <a
                href={h.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 text-xs font-semibold text-purple-400 hover:text-purple-300 inline-flex items-center gap-1"
              >
                Visit Website
                <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Everything you need to know about our technology, ethics, and safeguards.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div
                key={index}
                className="glass-card transition-all overflow-hidden cursor-pointer"
                onClick={() => toggleFaq(index)}
              >
                <div className="p-5 flex items-center justify-between gap-4">
                  <span className="font-semibold text-white text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-purple-400' : ''
                    }`}
                  />
                </div>
                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-white/5">
                    <p className="pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Call to action */}
      <div className="glass-card p-10 text-center max-w-2xl mx-auto">
        <Brain size={40} className="mx-auto mb-4 text-purple-400" />
        <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Take the Next Step Towards Wellness
        </h3>
        <p className="text-slate-400 text-sm mb-6">
          Invest 3 minutes in self-reflection. Receive tailored insights and actionable recommendations.
        </p>
        <Link
          to="/assessment"
          className="btn-primary inline-flex items-center gap-2"
          style={{ textDecoration: 'none' }}
        >
          Begin Assessment
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
