'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabaseClient'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    setLoading(false)

    if (error) {
      setError('Wrong email or password. Try again.')
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-cream flex flex-col" style={{ paddingBottom: 0 }}>
      {/* Green hero with drifting circles */}
      <div className="relative overflow-hidden bg-forest text-cream px-6 pt-14 pb-28 rounded-b-[36px]">
        <div className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-forest-light opacity-60 float-a" />
        <div className="absolute top-24 -left-12 w-32 h-32 rounded-full bg-gold opacity-10 float-b" />
        <div
          className="absolute bottom-4 right-10 w-16 h-16 rounded-full bg-gold opacity-20 float-b"
          style={{ animationDelay: '1.2s' }}
        />

        <div className="relative flex flex-col items-center text-center">
          {/* Logo with a slowly turning gold ring */}
          <div className="relative w-28 h-28 mb-5 pop-in">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold/70 spin-slow" />
            <div className="absolute inset-2 rounded-full overflow-hidden bg-cream ring-4 ring-forest-light">
              <Image
                src="/IMG_2335.jpeg"
                alt="Yeboah Kudom Farms"
                width={112}
                height={112}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
          <p
            className="text-[11px] tracking-[0.22em] uppercase text-gold font-semibold fade-up"
            style={{ animationDelay: '200ms' }}
          >
            Yeboah Kudom Farms
          </p>
          <h1 className="text-2xl font-semibold mt-2 fade-up" style={{ animationDelay: '280ms' }}>
            Welcome back <span className="wobble">🥚</span>
          </h1>
          <p className="text-sm text-cream/70 mt-1 fade-up" style={{ animationDelay: '340ms' }}>
            Growing Quality, Feeding the Future
          </p>
        </div>
      </div>

      {/* Login card */}
      <div className="px-5 -mt-16 relative flex-1">
        <form
          onSubmit={handleLogin}
          className="receipt-card shadow-lift p-6 max-w-sm mx-auto rise"
          style={{ animationDelay: '250ms' }}
        >
          <h2 className="text-base font-semibold text-forest mb-5 text-center tracking-wide">Admin Login</h2>

          <label className="block mb-3.5">
            <span className="text-[13px] text-ink/60 font-medium">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1.5 px-3.5 py-3 border border-forest/15 bg-cream/40"
            />
          </label>

          <label className="block mb-4">
            <span className="text-[13px] text-ink/60 font-medium">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1.5 px-3.5 py-3 border border-forest/15 bg-cream/40"
            />
          </label>

          {error && <p className="text-clay text-sm mb-4 pop-in">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="shine w-full py-3.5 rounded-xl bg-forest text-cream font-semibold disabled:opacity-70"
          >
            {loading ? 'Logging in…' : 'Log In'}
          </button>
        </form>

        <p
          className="text-center text-[11px] text-ink/40 mt-6 mb-8 tracking-wide fade-up"
          style={{ animationDelay: '600ms' }}
        >
          Powered by <span className="font-semibold text-forest/70">Sikasɛm</span>
        </p>
      </div>
    </main>
  )
}
