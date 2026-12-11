import { FolderOpen } from 'lucide-react';
import { Card } from '../../components';

interface SubjectOrganizerProps {
  subjects: string[];
  selectedSubject: string;
  onSelectSubject: (subject: string) => void;
  counts: Record<string, number>;
}

export function SubjectOrganizer({
  subjects,
  selectedSubject,
  onSelectSubject,
  counts,
}: SubjectOrganizerProps) {
  return (
    <Card>
      <h4 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        <FolderOpen size={17} /> Subjects
      </h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          className={`btn btn-sm ${selectedSubject === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onSelectSubject('ALL')}
        >
          All ({Object.values(counts).reduce((a, b) => a + b, 0)})
        </button>
        {subjects.map((subj) => (
          <button
            key={subj}
            className={`btn btn-sm ${selectedSubject === subj ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => onSelectSubject(subj)}
          >
            {subj} ({counts[subj] ?? 0})
          </button>
        ))}
      </div>
    </Card>
  );
}
