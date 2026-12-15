import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { homePathFor } from '@/lib/roles';
import { Button } from '@/components/ui/Button';
import { AppIcon, type IconName } from '@/components/common/icons';

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'search', title: 'Find', text: 'Browse available rooms from approved landlords and compare prices side by side.' },
  { icon: 'shield', title: 'Verify', text: 'Room photos are taken in the app, so what you see is what is actually there.' },
  { icon: 'pay', title: 'Pay', text: 'Clear prices up front, with rent records you can trust.' },
  { icon: 'home', title: 'Stay', text: 'Move in knowing the landlord has been reviewed and approved.' },
];

const BUILDINGS = [
  { x: 30, y: 150, w: 100, h: 140, cols: 3, rows: 4 },
  { x: 150, y: 96, w: 130, h: 194, cols: 4, rows: 6 },
  { x: 300, y: 136, w: 90, h: 154, cols: 3, rows: 5 },
];

function HeroArt() {
  return (
    <svg className="welcome-hero__art" viewBox="0 0 420 310" aria-hidden="true">
      <line x1="10" y1="290" x2="410" y2="290" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      {BUILDINGS.map((b, bi) => {
        const cellW = (b.w - 28) / b.cols;
        return (
          <g key={bi}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.35)" />
            {Array.from({ length: b.rows }).map((_, r) =>
              Array.from({ length: b.cols }).map((_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={b.x + 14 + c * cellW}
                  y={b.y + 16 + r * 26}
                  width={cellW - 8}
                  height="12"
                  rx="2"
                  fill={(r + c + bi) % 4 === 0 ? '#4ADE9F' : 'rgba(255,255,255,0.22)'}
                />
              )),
            )}
          </g>
        );
      })}
      {/* The pin sits above the tallest building */}
      <path d="M215 22c-14 0-25 11-25 25 0 19 25 40 25 40s25-21 25-40c0-14-11-25-25-25z" fill="#4ADE9F" />
      <circle cx="215" cy="47" r="12" fill="#031D4E" />
      <path d="m209.5 47 4 4 7.5-8" fill="none" stroke="#4ADE9F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Welcome() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && user) navigate(homePathFor(user), { replace: true });
  }, [isLoading, user, navigate]);

  if (isLoading || user) return null;

  return (
    <div className="welcome-page">
      <header className="welcome-hero">
        <div className="welcome-hero__inner">
          <div className="welcome-hero__copy">
            <p className="welcome-hero__eyebrow">Student accommodation around Kabale University</p>
            <h1>
              <span>Find.</span> <span className="welcome-hero__accent">Verify.</span> <span>Pay.</span> <span>Stay.</span>
            </h1>
            <p className="welcome-hero__subtitle">
              Campus RoomLynk connects students with verified landlords: current room
              photos taken in the app, clear prices, and rent records you can trust.
            </p>
          </div>
          <HeroArt />
        </div>
      </header>

      <div className="welcome-page__cards">
        <div className="welcome-card">
          <span className="welcome-card__icon"><AppIcon name="student" /></span>
          <h2>I'm a Student</h2>
          <p>Browse available rooms from approved landlords, compare prices and see exactly what you get.</p>
          <Button onClick={() => navigate('/register', { state: { role: 'student' } })}>Find a Room</Button>
        </div>

        <div className="welcome-card">
          <span className="welcome-card__icon"><AppIcon name="landlord" /></span>
          <h2>I'm a Landlord</h2>
          <p>Register your hostel. Once approved you can publish and manage your rooms yourself.</p>
          <Button variant="secondary" onClick={() => navigate('/register', { state: { role: 'landlord' } })}>
            Register my Hostel
          </Button>
        </div>
      </div>

      <p className="welcome-page__login-hint">
        Already have an account? <a onClick={() => navigate('/login')}>Log in</a>
      </p>

      <section className="welcome-steps" aria-label="How Campus RoomLynk works">
        <h2 className="welcome-steps__title">How it works</h2>
        <ol className="welcome-steps__list">
          {STEPS.map((step, i) => (
            <li key={step.title} className="welcome-step">
              <span className="welcome-step__icon"><AppIcon name={step.icon} /></span>
              <span className="welcome-step__num">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}