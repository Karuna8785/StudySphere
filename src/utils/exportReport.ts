import type { WeeklyReport, AnalyticsSnapshot, StudentUser } from '../types';

export function buildMarkdownReport(
  user: StudentUser,
  report: WeeklyReport,
  analytics: AnalyticsSnapshot,
): string {
  const lines = [
    `# StudySphere Progress Report`,
    `**Student:** ${user.name} (${user.institution || 'Independent Learner'})`,
    `**Period:** ${report.weekStart} to ${report.weekEnd}`,
    `**Generated:** ${new Date().toLocaleString()}`,
    '',
    '## Weekly Highlights',
    `- **Current Streak:** ${report.currentStreak} days`,
    `- **Quizzes Completed:** ${report.quizzesCompleted}`,
    `- **Average Quiz Score:** ${report.averageQuizScore}%`,
    `- **Flashcards Reviewed:** ${report.flashcardsReviewed}`,
    `- **Study Time Logged:** ${report.studyMinutesLogged} minutes`,
    `- **Top Subject:** ${report.topSubject}`,
    `- **Focus Area:** ${report.focusSubject}`,
    '',
    '## Subject Performance Breakdown',
    ...analytics.subjectPerformances.map(
      (s) =>
        `- **${s.subject}**: ${s.averageScore}% avg (${s.quizzesTaken} quizzes, ${s.completedDocuments}/${s.documentsCount} docs completed, ${s.flashcardMasteryRate}% flashcards mastered)`,
    ),
    '',
    '## Recommended Weak Areas',
    ...(analytics.weakAreas.length > 0
      ? analytics.weakAreas.map((w) => `- **${w.subject}** (${w.averageScore}%): ${w.recommendedAction}`)
      : ['- All subjects are currently above target threshold!']),
  ];
  return lines.join('\n');
}

export function triggerDownload(filename: string, content: string, mimeType = 'text/plain'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
