import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Brain, Menu, X, LogOut, User, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Assessment', to: '/assessment' },
    { label: 'Dashboard', to: '/dashboard' },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(2, 6, 23, 0.95)'
          : 'rgba(2, 6, 23, 0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(139, 92, 246, 0.2)'
          : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
            >
              <Brain size={20} color="white" />
            </div>
            <span
              className="font-bold text-lg hidden sm:block"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="gradient-text">MindCare</span>{' '}
              <span className="text-white">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: isActive(l.to) ? '#8b5cf6' : '#94a3b8',
                  background: isActive(l.to) ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                }}
                onMouseEnter={e => { if (!isActive(l.to)) e.target.style.color = '#f1f5f9' }}
                onMouseLeave={e => { if (!isActive(l.to)) e.target.style.color = '#94a3b8' }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(139, 92, 246, 0.1)' }}>
                  <User size={16} style={{ color: '#8b5cf6' }} />
                  <span className="text-sm text-slate-300">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{ color: '#94a3b8', background: 'rgba(239, 68, 68, 0.08)' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                  onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
                <Link
                  to="/signup"
                  className="btn-primary text-sm py-2 px-4"
                  style={{ display: 'inline-block', textDecoration: 'none' }}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#94a3b8' }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{
            borderColor: 'rgba(139, 92, 246, 0.2)',
            background: 'rgba(2, 6, 23, 0.98)',
          }}
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="block px-4 py-3 rounded-lg text-sm font-medium transition-all"
                style={{
                  color: isActive(l.to) ? '#8b5cf6' : '#94a3b8',
                  background: isActive(l.to) ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                }}
              >
                {l.label}
              </Link>
            ))}
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium"
                style={{ color: '#f87171' }}
              >
                Logout
              </button>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link to="/login" className="flex-1 text-center btn-secondary text-sm py-2">Login</Link>
                <Link to="/signup" className="flex-1 text-center btn-primary text-sm py-2" style={{ textDecoration: 'none' }}>Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
