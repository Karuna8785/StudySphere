import React, { useState } from 'react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button } from '../../components';

export function PreferencesPanel() {
  const { currentUser, updatePreferences } = useStudySphere();
  const prefs = currentUser?.preferences;

  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(prefs?.dailyGoalMinutes ?? 60);
  const [preferredDifficulty, setPreferredDifficulty] = useState<'easy' | 'medium' | 'hard'>(
    prefs?.preferredDifficulty ?? 'medium',
  );
  const [reminderEnabled, setReminderEnabled] = useState(prefs?.reminderEnabled ?? true);
  const [reminderTime, setReminderTime] = useState(prefs?.reminderTime ?? '18:00');
  const [geminiApiKey, setGeminiApiKey] = useState(prefs?.geminiApiKey ?? '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      dailyGoalMinutes,
      preferredDifficulty,
      reminderEnabled,
      reminderTime,
      geminiApiKey: geminiApiKey.trim() || undefined,
    });
  };

  return (
    <Card>
      <h3 style={{ marginBottom: '0.85rem' }}>Learning Preferences & AI Settings</h3>
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="grid-2">
          <div>
            <label className="label">Daily Study Goal (minutes)</label>
            <input
              type="number"
              min={15}
              max={480}
              className="input"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="label">Default Quiz Difficulty</label>
            <select
              className="select"
              value={preferredDifficulty}
              onChange={(e) => setPreferredDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        <div className="grid-2">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', paddingTop: '1.2rem' }}>
            <input
              id="reminder-toggle"
              type="checkbox"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
            />
            <label htmlFor="reminder-toggle" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
              Enable Daily Study Reminders
            </label>
          </div>
          <div>
            <label className="label">Preferred Reminder Time</label>
            <input
              type="time"
              className="input"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label">Optional Gemini API Key (for enhanced live AI answers)</label>
          <input
            type="password"
            className="input"
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            placeholder="AIza... (optional — StudySphere works offline without a key)"
          />
        </div>

        <div>
          <Button type="submit">Save Preferences</Button>
        </div>
      </form>
    </Card>
  );
}
