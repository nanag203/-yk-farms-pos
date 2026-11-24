'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const forestGreen = '#26472d';
const mossGreen = '#52796f';
const cream = '#f7f3e8';
const gold = '#e8b84b';
const inactiveIcon = 'rgba(247,243,232,0.55)';
const font = 'var(--font-poppins), Poppins, sans-serif';

const icons = {
  home: (
    <path d="M4 11.5 12 4l8 7.5M6 10v9a1 1 0 0 0 1 1h3v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20h3a1 1 0 0 0 1-1v-9" />
  ),
  sale: <path d="M12 5v14M5 12h14" />,
  stock: (
    <path d="M21 8 12 3 3 8m18 0-9 5m9-5v8l-9 5m0-13L3 8m9 5v8m-9-5V8l9 5" />
  ),
  debts: (
    <>
      <path d="M8 4h8a1 1 0 0 1 1 1v15l-3-2-2 2-2-2-2 2-3-2V5a1 1 0 0 1 1-1Z" />
      <path d="M9 9h6M9 12h6M9 15h4" />
    </>
  ),
  reports: (
    <>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v5h5M9 13h6M9 16h6" />
    </>
  ),
  purchases: (
    <>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" />
      <circle cx="9" cy="20" r="1.2" />
      <circle cx="17" cy="20" r="1.2" />
    </>
  ),
  expenses: (
    <>
      <path d="M6 3h9l3 3v15l-2.5-1.5L13 21l-2.5-1.5L8 21l-2-1V4a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  profit: (
    <>
      <path d="M3 17 9 11l4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  more: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
      <path d="M12 7v5l3 3" />
    </>
  ),
  summary: <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" />,
  assistant: (
    <>
      <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8L11 3Z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
};

function Icon({ name, size = 22, strokeWidth = 1.9 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

// Left and right of the centre "New Sale" button
const leftTabs = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/stock', label: 'Stock', icon: 'stock' },
];
const rightTabs = [
  { href: '/debts', label: 'Debts', icon: 'debts' },
];

const moreLinks = [
  { href: '/assistant', label: 'AI Assistant', icon: 'assistant' },
  { href: '/reports', label: 'Reports', icon: 'reports' },
  { href: '/purchases', label: 'Purchases', icon: 'purchases' },
  { href: '/expenses', label: 'Expenses', icon: 'expenses' },
  { href: '/profit', label: 'Profit', icon: 'profit' },
  { href: '/history', label: 'History', icon: 'history' },
  { href: '/summary', label: 'Summary', icon: 'summary' },
];

function Tab({ item, active }) {
  return (
    <Link
      href={item.href}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        textDecoration: 'none',
        color: active ? gold : inactiveIcon,
        fontSize: '11px',
        fontFamily: font,
        fontWeight: active ? 600 : 500,
        padding: '6px 0',
        transition: 'color 150ms ease',
      }}
    >
      <Icon name={item.icon} />
      {item.label}
    </Link>
  );
}

export default function BottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href) => pathname === href;
  const moreActive = moreLinks.some((l) => isActive(l.href));
  const saleActive = isActive('/sale');

  return (
    <>
      {moreOpen && (
        <div
          onClick={() => setMoreOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(20,30,24,0.5)',
            zIndex: 40,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fade-up"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              maxWidth: '28rem',
              margin: '0 auto',
              background: cream,
              borderTopLeftRadius: '24px',
              borderTopRightRadius: '24px',
              padding: '10px 18px 34px',
              boxShadow: '0 -4px 24px rgba(0,0,0,0.15)',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '4px',
                borderRadius: '2px',
                background: '#d8d0bd',
                margin: '4px auto 16px',
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src="/IMG_2335.jpeg"
                  alt="YK Farms"
                  style={{ height: '30px', width: '30px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <p style={{ fontWeight: 600, color: forestGreen, margin: 0, fontFamily: font, fontSize: '16px' }}>
                  More
                </p>
              </div>
              <button
                onClick={() => setMoreOpen(false)}
                aria-label="Close"
                style={{
                  background: 'rgba(38,71,45,0.08)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: forestGreen,
                  cursor: 'pointer',
                }}
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            {/* Grid of tiles — easier to hit than a long list */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {moreLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '16px 6px',
                      textDecoration: 'none',
                      color: forestGreen,
                      background: active ? 'rgba(232,184,75,0.18)' : '#fff',
                      border: active ? `1.5px solid ${gold}` : '1px solid rgba(38,71,45,0.08)',
                      borderRadius: '16px',
                      fontFamily: font,
                      fontWeight: 500,
                      fontSize: '12.5px',
                      textAlign: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: active ? gold : 'rgba(82,121,111,0.12)',
                        color: active ? forestGreen : mossGreen,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name={item.icon} size={20} />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 30,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            width: '100%',
            maxWidth: '28rem',
            background: forestGreen,
            display: 'flex',
            alignItems: 'flex-end',
            padding: '6px 8px calc(10px + env(safe-area-inset-bottom))',
            borderTopLeftRadius: '22px',
            borderTopRightRadius: '22px',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.18)',
          }}
        >
          {leftTabs.map((item) => (
            <Tab key={item.href} item={item} active={isActive(item.href)} />
          ))}

          {/* Centre New Sale button */}
          <Link
            href="/sale"
            aria-label="New Sale"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              textDecoration: 'none',
              fontFamily: font,
              fontSize: '11px',
              fontWeight: 600,
              color: gold,
              marginTop: '-26px',
            }}
          >
            <span
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '50%',
                background: gold,
                color: forestGreen,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `5px solid ${saleActive ? cream : forestGreen}`,
                boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
              }}
            >
              <Icon name="sale" size={26} strokeWidth={2.4} />
            </span>
            New Sale
          </Link>

          {rightTabs.map((item) => (
            <Tab key={item.href} item={item} active={isActive(item.href)} />
          ))}

          <button
            onClick={() => setMoreOpen(true)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              color: moreOpen || moreActive ? gold : inactiveIcon,
              fontSize: '11px',
              fontFamily: font,
              fontWeight: moreOpen || moreActive ? 600 : 500,
              padding: '6px 0',
              cursor: 'pointer',
            }}
          >
            <Icon name="more" size={21} />
            More
          </button>
        </div>
      </nav>
    </>
  );
}
