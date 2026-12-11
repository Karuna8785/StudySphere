import { useState, useMemo } from 'react';
import { Eye, Trash2, CheckCircle2, Circle, Sparkles, Search } from 'lucide-react';
import type { StudyDocument } from '../../types';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Badge, EmptyState } from '../../components';
import { UploadDropzone } from './UploadDropzone';
import { SubjectOrganizer } from './SubjectOrganizer';
import { DocumentReaderModal } from './DocumentReaderModal';
import { formatShortDate } from '../../utils/dateUtils';

export function DocumentsPage() {
  const {
    documents,
    deleteDocument,
    toggleDocumentCompleted,
    setActiveModule,
    generateSummary,
  } = useStudySphere();

  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingDoc, setViewingDoc] = useState<StudyDocument | null>(null);

  const { subjects, counts } = useMemo(() => {
    const map: Record<string, number> = {};
    for (const doc of documents) {
      map[doc.subject] = (map[doc.subject] ?? 0) + 1;
    }
    return { subjects: Object.keys(map).sort(), counts: map };
  }, [documents]);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSubject = selectedSubject === 'ALL' || doc.subject === selectedSubject;
      const matchesSearch =
        !searchQuery.trim() ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.subject.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSubject && matchesSearch;
    });
  }, [documents, selectedSubject, searchQuery]);

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <UploadDropzone />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <SubjectOrganizer
          subjects={subjects}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
          counts={counts}
        />
        <div style={{ position: 'relative', minWidth: 250 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            style={{ paddingLeft: '2.2rem' }}
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredDocs.length === 0 ? (
        <EmptyState
          icon={<Sparkles size={24} />}
          title="No matching study documents"
          description="Upload a PDF, Markdown, or text file above to extract text and unlock AI summaries, quizzes, and flashcards."
        />
      ) : (
        <div className="grid-2">
          {filteredDocs.map((doc) => (
            <Card key={doc.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                    <Badge variant="plum">{doc.subject}</Badge>
                    <Badge>{doc.fileType.toUpperCase()}</Badge>
                    {doc.completed && <Badge variant="success">Completed</Badge>}
                  </div>
                  <h3 style={{ fontSize: '1.05rem' }}>{doc.title}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {doc.pageCount} pages • {doc.wordCount} words • Uploaded {formatShortDate(doc.uploadedAt)}
                  </div>
                </div>

                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => toggleDocumentCompleted(doc.id)}
                  title={doc.completed ? 'Mark as in progress' : 'Mark as completed'}
                >
                  {doc.completed ? <CheckCircle2 size={18} color="var(--color-success)" /> : <Circle size={18} />}
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                <Button size="sm" variant="secondary" onClick={() => setViewingDoc(doc)}>
                  <Eye size={14} /> Read Text
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    generateSummary(doc.id);
                    setActiveModule('summary');
                  }}
                >
                  <Sparkles size={14} /> AI Summary
                </Button>
                <Button size="sm" variant="danger" onClick={() => deleteDocument(doc.id)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <DocumentReaderModal document={viewingDoc} onClose={() => setViewingDoc(null)} />
    </div>
  );
}
