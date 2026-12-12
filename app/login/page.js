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
          className="flex items-center justify-center gap-2 text-[11px] text-ink/40 mt-6 mb-8 tracking-wide fade-up"
          style={{ animationDelay: '600ms' }}
        >
          Powered by
          <svg viewBox="-40 32 3843 838" role="img" aria-label="Sikasɛm" style={{ height: 15, width: 'auto' }}>
            <path fill="#161A14" d="M286.1 810.3C435.1 810.3 542 738 542 625.7C542 546.6 489.7 498.7 381.3 478.2L276.9 458.7C230 449.4 215.3 432.3 215.3 410.4C215.3 382.5 247.6 364.5 288.6 364.5C334.5 364.5 365.7 385.9 376 422.6L526.4 398.6C507.3 304.9 422.4 247.3 285.6 247.3C139.2 247.3 45.4 311.7 45.4 420.6C45.4 504.1 99.1 557.3 207 577.8L302.2 596.4C347.7 605.7 369.1 619.8 369.1 645.2C369.1 673 340.3 690.6 292.5 690.6C234.4 690.6 203.6 666.2 189.9 618.8L31.7 643.8C50.8 748.2 146.5 810.3 286.1 810.3Z M584.4 800H754.8V254.1H584.4ZM669.4 190.1C718.2 190.1 757.7 153.5 757.7 108.1C757.7 62.7 718.2 26.1 669.4 26.1C621 26.1 581.5 62.7 581.5 108.1C581.5 153.5 621 190.1 669.4 190.1Z M822.6 800H993V634.5L1029.1 591.5L1162 800H1358.7L1156.1 492.4L1350.9 254.1H1157.1L1000.8 451.4H993V72.5H822.6Z M1523.2 809.8C1598.9 809.8 1651.6 779.5 1681.4 723.3H1685.8V800H1846V429.4C1846 312.2 1739 247.3 1603.3 247.3C1466.6 247.3 1380.6 311.2 1359.1 404.5L1513.4 424.5C1522.7 390.3 1554.5 368.4 1601.8 368.4C1648.2 368.4 1676 389.8 1676 427.4V429.4C1676 463.1 1638.9 469.9 1546.6 477.7C1436.3 487 1343.5 527.5 1343.5 648.6C1343.5 756.5 1418.2 809.8 1523.2 809.8ZM1575 697C1533.9 697 1504.6 677.4 1504.6 640.8C1504.6 604.7 1533 583.2 1583.3 575.9C1615 571 1658 563.7 1677.5 553.4V605.7C1677.5 659.4 1632.1 697 1575 697Z M2143.7 810.3C2292.7 810.3 2399.6 738 2399.6 625.7C2399.6 546.6 2347.3 498.7 2238.9 478.2L2134.5 458.7C2087.6 449.4 2072.9 432.3 2072.9 410.4C2072.9 382.5 2105.2 364.5 2146.2 364.5C2192.1 364.5 2223.3 385.9 2233.6 422.6L2384 398.6C2364.9 304.9 2280 247.3 2143.2 247.3C1996.8 247.3 1903 311.7 1903 420.6C1903 504.1 1956.7 557.3 2064.6 577.8L2159.8 596.4C2205.3 605.7 2226.7 619.8 2226.7 645.2C2226.7 673 2197.9 690.6 2150.1 690.6C2092 690.6 2061.2 666.2 2047.5 618.8L1889.3 643.8C1908.4 748.2 2004.1 810.3 2143.7 810.3Z M2892 800H3062.4V475.8C3062.4 418.7 3095.1 385.9 3141.5 385.9C3186.9 385.9 3217.7 417.7 3217.7 468V800H3381.2V472.4C3381.2 420.1 3411 385.9 3459.4 385.9C3504.3 385.9 3536 415.2 3536 470.4V800H3706.4V431.8C3706.4 316.6 3633.7 246.8 3531.6 246.8C3457.9 246.8 3387.6 283.9 3354.4 373.2C3327.5 283.9 3283.1 246.8 3213.8 246.8C3147.9 246.8 3086.8 280.5 3056.5 362.5L3048.7 254.1H2892Z" />
            <g transform="translate(2415.8 260) scale(10)" fill="none" strokeLinecap="round" strokeWidth="10.5">
              <path d="M35 12 C30 2 9 2 8 14 C7 23 15 27 24 27" stroke="#2E8B45" />
              <path d="M24 27 C12 27 5 31 5 40 C5 53 30 55 36 44" stroke="#D9A21F" />
            </g>
          </svg>
        </p>
      </div>
    </main>
  )
}
