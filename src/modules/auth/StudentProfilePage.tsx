import React, { useState } from 'react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Badge } from '../../components';
import { PreferencesPanel } from './PreferencesPanel';

const AVATAR_COLORS = ['#4B2C35', '#6A424E', '#8C3B53', '#2B7A57', '#534B7A'];

export function StudentProfilePage() {
  const { currentUser, updateProfile, logout } = useStudySphere();
  const [name, setName] = useState(currentUser?.name ?? '');
  const [institution, setInstitution] = useState(currentUser?.institution ?? '');
  const [gradeOrMajor, setGradeOrMajor] = useState(currentUser?.gradeOrMajor ?? '');
  const [bio, setBio] = useState(currentUser?.bio ?? '');
  const [avatarColor, setAvatarColor] = useState(currentUser?.avatarColor ?? '#4B2C35');

  if (!currentUser) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, institution, gradeOrMajor, bio, avatarColor });
  };

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="blush">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: avatarColor,
                color: 'var(--color-blush)',
                display: 'grid',
                placeItems: 'center',
                fontSize: '1.4rem',
                fontWeight: 800,
              }}
            >
              {name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2>{currentUser.name}</h2>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{currentUser.email}</div>
              <Badge variant="plum">{currentUser.gradeOrMajor || 'Student'}</Badge>
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={logout}>
            Sign Out
          </Button>
        </div>
      </Card>

      <Card>
        <h3 style={{ marginBottom: '0.85rem' }}>Student Profile Details</h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="grid-2">
            <div>
              <label className="label">Full Name</label>
              <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="label">Institution</label>
              <input className="input" value={institution} onChange={(e) => setInstitution(e.target.value)} />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label className="label">Grade / Major</label>
              <input className="input" value={gradeOrMajor} onChange={(e) => setGradeOrMajor(e.target.value)} />
            </div>
            <div>
              <label className="label">Avatar Accent Color</label>
              <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.35rem' }}>
                {AVATAR_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAvatarColor(c)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: c,
                      border: avatarColor === c ? '3px solid var(--color-blush-border)' : '2px solid transparent',
                    }}
                    aria-label={`Select color ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="label">Learning Bio</label>
            <textarea className="textarea" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>

          <div>
            <Button type="submit">Update Profile</Button>
          </div>
        </form>
      </Card>

      <PreferencesPanel />
    </div>
  );
}
