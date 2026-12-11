import { Download, Printer } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';
import { Card, Button } from '../../components';
import { buildMarkdownReport, triggerDownload } from '../../utils/exportReport';

export function ReportExporter() {
  const { currentUser, weeklyReport, analytics } = useStudySphere();

  const handleDownloadMarkdown = () => {
    if (!currentUser) return;
    const md = buildMarkdownReport(currentUser, weeklyReport, analytics);
    triggerDownload(`StudySphere_Report_${weeklyReport.weekEnd}.md`, md, 'text/markdown');
  };

  const handleDownloadJson = () => {
    const payload = JSON.stringify({ weeklyReport, analytics }, null, 2);
    triggerDownload(`StudySphere_Report_${weeklyReport.weekEnd}.json`, payload, 'application/json');
  };

  return (
    <Card className="no-print">
      <h3 style={{ marginBottom: '0.4rem' }}>Downloadable Progress Reports</h3>
      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
        Export your weekly study summary, subject-wise analytics, and weak area recommendations.
      </p>
      <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
        <Button onClick={handleDownloadMarkdown}>
          <Download size={15} /> Download Markdown (.md)
        </Button>
        <Button variant="secondary" onClick={handleDownloadJson}>
          <Download size={15} /> Download JSON
        </Button>
        <Button variant="secondary" onClick={() => window.print()}>
          <Printer size={15} /> Print / Save PDF
        </Button>
      </div>
    </Card>
  );
}
