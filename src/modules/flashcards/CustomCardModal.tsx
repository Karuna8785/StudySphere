import React, { useState } from 'react';
import { Modal, Button } from '../../components';
import { useStudySphere } from '../../hooks/useStudySphere';

export function CustomCardModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { documents, addCustomFlashcard } = useStudySphere();
  const [docId, setDocId] = useState(documents[0]?.id ?? 'custom');
  const [subject, setSubject] = useState(documents[0]?.subject ?? 'General');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    addCustomFlashcard(docId, subject, front.trim(), back.trim());
    setFront('');
    setBack('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Create Custom Flashcard">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div>
          <label className="label">Subject</label>
          <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} required />
        </div>
        <div>
          <label className="label">Question (Front)</label>
          <input
            className="input"
            value={front}
            onChange={(e) => setFront(e.target.value)}
            placeholder="e.g., What is the time complexity of Binary Search?"
            required
          />
        </div>
        <div>
          <label className="label">Answer (Back)</label>
          <textarea
            className="textarea"
            rows={3}
            value={back}
            onChange={(e) => setBack(e.target.value)}
            placeholder="O(log n) on sorted arrays."
            required
          />
        </div>
        <Button type="submit">Add Flashcard</Button>
      </form>
    </Modal>
  );
}
