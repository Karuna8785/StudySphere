import React, { useState, useRef } from 'react';
import { UploadCloud, FilePlus2 } from 'lucide-react';
import { Card, Button } from '../../components';
import { extractDocumentFromFile, chunkTextIntoSections } from '../../services/pdfExtractor';
import { generateId } from '../../utils/idGenerator';
import { countWords } from '../../utils/textProcessing';
import { useStudySphere } from '../../hooks/useStudySphere';

export function UploadDropzone() {
  const { addDocument, pushToast } = useStudySphere();
  const [subject, setSubject] = useState('General');
  const [pasteMode, setPasteMode] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setLoading(true);
    try {
      for (const file of Array.from(files)) {
        const docId = generateId('doc');
        const extracted = await extractDocumentFromFile(file, docId);
        const ext = file.name.toLowerCase().endsWith('.pdf')
          ? 'pdf'
          : file.name.toLowerCase().endsWith('.md')
            ? 'md'
            : 'txt';

        addDocument({
          id: docId,
          title: file.name.replace(/\.[^.]+$/, ''),
          fileName: file.name,
          fileType: ext,
          subject: subject.trim() || 'General',
          uploadedAt: new Date().toISOString(),
          pageCount: extracted.pageCount,
          wordCount: extracted.wordCount,
          rawText: extracted.rawText,
          chunks: extracted.chunks,
          completed: false,
        });
      }
    } catch {
      pushToast('Could not parse file. Please try a text-based PDF, TXT, or MD file.', 'warning');
    } finally {
      setLoading(false);
    }
  };

  const handlePasteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteText.trim()) return;
    const docId = generateId('doc');
    const chunks = chunkTextIntoSections(docId, noteText);
    addDocument({
      id: docId,
      title: noteTitle.trim(),
      fileName: `${noteTitle.trim().toLowerCase().replace(/\s+/g, '_')}.md`,
      fileType: 'note',
      subject: subject.trim() || 'General',
      uploadedAt: new Date().toISOString(),
      pageCount: Math.max(1, chunks.length),
      wordCount: countWords(noteText),
      rawText: noteText,
      chunks,
      completed: false,
    });
    setNoteTitle('');
    setNoteText('');
    setPasteMode(false);
  };

  return (
    <Card variant="blush">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
        <div>
          <h3>Upload Study Material</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Supports PDFs (with automatic text extraction), Markdown, TXT, or pasted lecture notes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            className="input"
            style={{ width: 170 }}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g. Physics)"
          />
          <Button variant="secondary" size="sm" onClick={() => setPasteMode(!pasteMode)}>
            <FilePlus2 size={15} /> {pasteMode ? 'File Upload' : 'Paste Notes'}
          </Button>
        </div>
      </div>

      {!pasteMode ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void handleFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: '2px dashed var(--color-plum-muted)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            textAlign: 'center',
            cursor: 'pointer',
            background: 'rgba(255, 255, 255, 0.72)',
          }}
        >
          <UploadCloud size={32} style={{ marginBottom: '0.5rem', color: 'var(--color-plum)' }} />
          <div style={{ fontWeight: 700 }}>
            {loading ? 'Extracting text from document...' : 'Drop PDF, TXT, or MD files here, or click to browse'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Extracted text is immediately ready for AI Summaries, Assistant Q&A, Quizzes, and Flashcards.
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.md"
            multiple
            hidden
            onChange={(e) => void handleFiles(e.target.files)}
          />
        </div>
      ) : (
        <form onSubmit={handlePasteSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            className="input"
            required
            placeholder="Note Title (e.g., Organic Chemistry Lecture 4)"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
          />
          <textarea
            className="textarea"
            rows={5}
            required
            placeholder="Paste textbook chapters, definitions, or lecture notes here..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <div>
            <Button type="submit">Save & Process Study Notes</Button>
          </div>
        </form>
      )}
    </Card>
  );
}
