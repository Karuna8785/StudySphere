import React, { useState } from 'react';
import { Modal, Button } from '../../components';
import { generateRecoveryCode } from '../../utils/authHelpers';
import { useStudySphere } from '../../hooks/useStudySphere';

export function PasswordRecoveryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { resetPasswordByEmail } = useStudySphere();
  const [email, setEmail] = useState('');
  const [sentCode, setSentCode] = useState<string | null>(null);
  const [enteredCode, setEnteredCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    const code = generateRecoveryCode();
    setSentCode(code);
    setStatus(`Verification code generated (demo mode): ${code}`);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredCode.trim() !== sentCode) {
      setStatus('Invalid verification code.');
      return;
    }
    if (newPassword.length < 6) {
      setStatus('Password must be at least 6 characters.');
      return;
    }
    const ok = await resetPasswordByEmail(email, newPassword);
    if (!ok) {
      setStatus('No student account found with that email.');
      return;
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Password Recovery">
      {!sentCode ? (
        <form onSubmit={handleSendCode} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Enter your registered email address to receive a 6-digit recovery code.
          </p>
          <div>
            <label className="label">Student Email</label>
            <input
              type="email"
              className="input"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
            />
          </div>
          <Button type="submit">Send Recovery Code</Button>
        </form>
      ) : (
        <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {status && <div className="badge">{status}</div>}
          <div>
            <label className="label">6-Digit Code</label>
            <input
              className="input"
              required
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value)}
              placeholder="123456"
            />
          </div>
          <div>
            <label className="label">New Password</label>
            <input
              type="password"
              className="input"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>
          <Button type="submit">Reset Password</Button>
        </form>
      )}
    </Modal>
  );
}
