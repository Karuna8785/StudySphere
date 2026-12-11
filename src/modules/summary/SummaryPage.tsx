import { useState, useEffect } from 'react';
import { Sparkles, Copy, Download } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button, Tabs, EmptyState } from '../../components';
import { ChapterSummaryList } from './ChapterSummaryList';
import { DefinitionsGrid } from './DefinitionsGrid';
import { KeyConceptsPanel } from './KeyConceptsPanel';
import { triggerDownload } from '../../utils/exportReport';

export function SummaryPage() {
  const { documents, summaries, generateSummary, pushToast } = useStudySphere();
  const [selectedDocId, setSelectedDocId] = useState(documents[0]?.id ?? '');
  const [detailLevel, setDetailLevel] = useState<'concise' | 'detailed'>('detailed');
  const [activeTab, setActiveTab] = useState<'chapters' | 'points' | 'definitions' | 'concepts'>('chapters');

  useEffect(() => {
    if (selectedDocId && !summaries[selectedDocId]) {
      generateSummary(selectedDocId, detailLevel);
    }
  }, [selectedDocId, summaries, detailLevel, generateSummary]);

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={<Sparkles size={24} />}
        title="No documents available"
        description="Upload a study document first to generate chapter summaries, key points, and definitions."
      />
    );
  }

  const activeDoc = documents.find((d) => d.id === selectedDocId) ?? documents[0];
  const summary = summaries[activeDoc.id];

  const handleCopy = () => {
    if (!summary) return;
    const text = [
      `# ${activeDoc.title} — AI Summary`,
      summary.overview,
      '',
      '## Important Points',
      ...summary.importantPoints.map((p) => `- ${p}`),
    ].join('\n');
    void navigator.clipboard?.writeText(text);
    pushToast('Summary copied to clipboard', 'success');
  };

  const handleDownload = () => {
    if (!summary) return;
    const md = [
      `# ${activeDoc.title} (${activeDoc.subject})`,
      `\n## Overview\n${summary.overview}`,
      `\n## Chapters`,
      ...summary.chapters.map((c) => `### ${c.title}\n${c.summary}`),
      `\n## Important Points`,
      ...summary.importantPoints.map((p) => `- ${p}`),
      `\n## Definitions`,
      ...summary.definitions.map((d) => `- **${d.term}**: ${d.definition}`),
    ].join('\n');
    triggerDownload(`${activeDoc.title.replace(/\s+/g, '_')}_summary.md`, md, 'text/markdown');
  };

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Card variant="blush">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <label className="label">Select Study Document</label>
            <select
              className="select"
              value={activeDoc.id}
              onChange={(e) => setSelectedDocId(e.target.value)}
            >
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.subject})
                </option>
              ))}
            </select>
          </div>

          <div style={{ minWidth: 160 }}>
            <label className="label">Detail Level</label>
            <select
              className="select"
              value={detailLevel}
              onChange={(e) => setDetailLevel(e.target.value as 'concise' | 'detailed')}
            >
              <option value="concise">Concise</option>
              <option value="detailed">Detailed</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Button onClick={() => generateSummary(activeDoc.id, detailLevel)}>
              <Sparkles size={15} /> Regenerate
            </Button>
            <Button variant="secondary" onClick={handleCopy}>
              <Copy size={15} /> Copy
            </Button>
            <Button variant="secondary" onClick={handleDownload}>
              <Download size={15} /> Export .md
            </Button>
          </div>
        </div>
      </Card>

      {summary && (
        <>
          <Card>
            <h3 style={{ marginBottom: '0.4rem' }}>Executive Overview</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{summary.overview}</p>
          </Card>

          <div>
            <Tabs
              options={[
                { id: 'chapters', label: `Chapters (${summary.chapters.length})` },
                { id: 'points', label: `Important Points (${summary.importantPoints.length})` },
                { id: 'definitions', label: `Definitions (${summary.definitions.length})` },
                { id: 'concepts', label: `Key Concepts (${summary.concepts.length})` },
              ]}
              active={activeTab}
              onChange={setActiveTab}
            />
          </div>

          {activeTab === 'chapters' && <ChapterSummaryList chapters={summary.chapters} />}
          {activeTab === 'points' && (
            <Card>
              <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {summary.importantPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </Card>
          )}
          {activeTab === 'definitions' && <DefinitionsGrid definitions={summary.definitions} />}
          {activeTab === 'concepts' && <KeyConceptsPanel concepts={summary.concepts} />}
        </>
      )}
    </div>
  );
}
