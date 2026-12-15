import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/components/common/AuthLayout';
import { AppIcon } from '@/components/common/icons';

type SignupRole = 'student' | 'landlord';

const ASIDE: Record<SignupRole, { title: string; text: string; points: string[] }> = {
  student: {
    title: 'Find a room you can trust',
    text: 'Create an account to browse rooms from approved landlords and compare prices.',
    points: ['Rooms from approved landlords only', 'Photos taken in the app', 'Clear prices up front'],
  },
  landlord: {
    title: 'List your hostel with confidence',
    text: 'Register your hostel once, then manage all of your rooms yourself.',
    points: [
      'Publish and manage your rooms yourself once approved',
      'Mark rooms available, reserved or under maintenance',
      'Reach students looking for rooms near campus',
    ],
  },
};

export function Register() {
  const location = useLocation();
  
  const initialRole = (location.state as { role?: SignupRole } | null)?.role ?? 'student';
  const [role, setRole] = useState<SignupRole>(initialRole);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [hostelName, setHostelName] = useState('');
  const [district, setDistrict] = useState('Kabale');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { requestOtp } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); 
    setError(null);

  
    if (!fullName.trim()) return setError('Full name is required.');
    if (!/^0\d{9}$/.test(phone)) return setError('Enter a valid Ugandan phone number, e.g. 0749537430');
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setError("That email address doesn't look right. Leave it blank if unsure.");
    }
    if (role === 'landlord' && (!hostelName.trim() || !district.trim() || !area.trim())) {
      return setError('Hostel name, district and town/area are required for landlords.');
    }

    setIsSubmitting(true);
    const result = await requestOtp(phone);
    setIsSubmitting(false);

    if (!result.ok) return setError(result.error ?? 'Could not send the code. Try again.');

    navigate('/verify-otp', {
      state: {
        phone,
        fullName: fullName.trim(),
        role,
        email: email.trim(),
        hostel:
          role === 'landlord'
            ? { name: hostelName.trim(), district: district.trim(), area: area.trim(), address: address.trim() }
            : undefined,
        devCode: result.devCode, 
      },
    });
  }

  return (
    <AuthLayout {...ASIDE[role]}>
      <h1>Create your account</h1>
      <p className="auth-page__lead">It takes a minute. We'll text you a code to confirm your number.</p>

      <div className="role-toggle">
        <button type="button" aria-pressed={role === 'student'} className={role === 'student' ? 'role-toggle__active' : ''} onClick={() => setRole('student')}>
          <AppIcon name="student" size={18} /> I'm a Student
        </button>
        <button type="button" aria-pressed={role === 'landlord'} className={role === 'landlord' ? 'role-toggle__active' : ''} onClick={() => setRole('landlord')}>
          <AppIcon name="landlord" size={18} /> I'm a Landlord
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <Input label="Full name" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Nakato Amina" />
        <Input label="Phone number" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XXXXXXXX" />
        <Input label="Email (optional)" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter valid email" />

      
        {role === 'landlord' && (
          <fieldset className="form-section">
            <legend>Your hostel</legend>
            <p className="field__hint">
              An administrator reviews every landlord before their hostel appears to students.
            </p>
            <div className="form-grid">
              <div className="form-grid__full">
                <Input label="Hostel name" value={hostelName} onChange={(e) => setHostelName(e.target.value)} />
              </div>
              <Input label="District" value={district} onChange={(e) => setDistrict(e.target.value)} />
              <Input label="Town / area" value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Kikungiri" />
              <div className="form-grid__full">
                <Input label="Address or landmark (optional)" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. Behind the market" />
              </div>
            </div>
          </fieldset>
        )}

        {error && <p className="form-error">{error}</p>}
        <Button type="submit" isLoading={isSubmitting}>Send verification code</Button>
      </form>

      <p className="auth-page__hint">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}