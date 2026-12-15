import type { ReactNode } from 'react';
import { AppIcon } from '@/components/common/icons';
import { LogoMark } from '@/components/common/Logo';

interface AuthLayoutProps {
  title: string;      
  text: string;       
  points?: string[]; 
  children: ReactNode; 
}

export function AuthLayout({ title, text, points, children }: AuthLayoutProps) {
  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <LogoMark size={44} />
        <h2>{title}</h2>
        <p>{text}</p>
        {points && (
          <ul className="auth-aside__points">
            {points.map((point) => (
              <li key={point}>
                <span className="auth-aside__tick"><AppIcon name="check" size={14} /></span>
                {point}
              </li>
            ))}
          </ul>
        )}
      </aside>

      <div className="auth-page">{children}</div>
    </div>
  );
}