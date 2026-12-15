import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/components/common/AuthLayout';

export function Login() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { requestOtp } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!/^0\d{9}$/.test(phone)) return setError('Enter a valid Ugandan phone number, e.g. 0749537430');

    setIsSubmitting(true);
    const result = await requestOtp(phone);
    setIsSubmitting(false);

    if (!result.ok) return setError(result.error ?? 'Could not send the code. Try again.');

    navigate('/verify-otp', { state: { phone, devCode: result.devCode } });
  }

  return (
    <AuthLayout
      title="Welcome back"
      text="Log in with your phone number. We'll text you a one-time code, so there is no password to remember."
      points={['No password to remember', 'Your rooms and bookings are waiting']}
    >
      <h1>Log in</h1>
      <p className="auth-page__lead">Enter the phone number you registered with.</p>
      <form onSubmit={handleSubmit}>
        <Input label="Phone number" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XXXXXXXX" />
        {error && <p className="form-error">{error}</p>}
        <Button type="submit" isLoading={isSubmitting}>Send verification code</Button>
      </form>
      <p className="auth-page__hint">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}