import React, { useState } from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Button, Card, Tabs } from '../../components';
import { PasswordRecoveryModal } from './PasswordRecoveryModal';
import { isValidEmail } from '../../utils/authHelpers';

export function AuthScreen() {
  const { login, register, loginDemo } = useStudySphere();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [gradeOrMajor, setGradeOrMajor] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [recoveryOpen, setRecoveryOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'login') {
      const ok = await login(email, password);
      if (!ok) setError('Invalid email or password. Try Demo Student below!');
    } else {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const res = await register(name, email, password, institution, gradeOrMajor);
      if (!res.ok) setError(res.error ?? 'Registration failed.');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, var(--color-blush) 0%, var(--bg-app) 55%, var(--color-blush-soft) 100%)',
      }}
    >
      <Card style={{ maxWidth: 460, width: '100%', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-plum)',
              color: 'var(--color-blush)',
              display: 'inline-grid',
              placeItems: 'center',
              marginBottom: '0.65rem',
            }}
          >
            <GraduationCap size={26} />
          </div>
          <h1 style={{ fontSize: '1.75rem' }}>StudySphere</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            AI-Powered Personalized Learning Platform
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
          <Tabs
            options={[
              { id: 'login', label: 'Sign In' },
              { id: 'register', label: 'Create Account' },
            ]}
            active={mode}
            onChange={setMode}
          />
        </div>

        {error && (
          <div
            className="badge badge-danger"
            style={{ width: '100%', justifyContent: 'center', padding: '0.5rem', marginBottom: '0.85rem' }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {mode === 'register' && (
            <>
              <div>
                <label className="label">Full Name</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Rivera" />
              </div>
              <div className="grid-2" style={{ gap: '0.6rem' }}>
                <div>
                  <label className="label">Institution</label>
                  <input className="input" value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="State University" />
                </div>
                <div>
                  <label className="label">Major / Grade</label>
                  <input className="input" value={gradeOrMajor} onChange={(e) => setGradeOrMajor(e.target.value)} placeholder="B.S. Biology" />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="label">Email Address</label>
            <input type="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@university.edu" />
          </div>

          <div>
            <label className="label">Password</label>
            <input type="password" className="input" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>

          <Button type="submit" style={{ marginTop: '0.25rem' }}>
            {mode === 'login' ? 'Sign In to StudySphere' : 'Create Student Account'}
          </Button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setRecoveryOpen(true)}
          >
            Forgot password?
          </button>
          <Button type="button" variant="secondary" size="sm" onClick={loginDemo}>
            <Sparkles size={14} /> Instant Demo Student
          </Button>
        </div>
      </Card>

      <PasswordRecoveryModal open={recoveryOpen} onClose={() => setRecoveryOpen(false)} />
    </div>
  );
}
