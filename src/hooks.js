import { useEffect, useState, useCallback } from 'react'

export const LEGAL = ['privacy', 'consent', 'terms', 'cookies']
const VIEWS = ['services', 'formats', ...LEGAL]
const fromHash = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : 'home' }

// Роутинг по хэшу: "" = главная, #services, #formats
export function useView() {
  const [view, setView] = useState(fromHash)
  useEffect(() => {
    const f = () => { const v = fromHash(); setView(v); if (v !== 'home') scrollTo(0, 0) }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  const go = useCallback((v) => {
    history.replaceState(null, '', v === 'home' ? location.pathname : '#' + v)
    setView(v); scrollTo(0, 0)
  }, [])
  return [view, go]
}

// Плавное появление блоков (.rv, .step) при скролле
export function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12 })
    document.querySelectorAll('.rv:not(.in),.step:not(.in)').forEach((x) => io.observe(x))
    return () => io.disconnect()
  }, [dep])
}

// Полоса прогресса скролла
export function useProgress(ref) {
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      if (ref.current) ref.current.style.width = (scrollY / (h.scrollHeight - innerHeight)) * 100 + '%'
    }
    addEventListener('scroll', f, { passive: true }); f()
    return () => removeEventListener('scroll', f)
  }, [ref])
}
