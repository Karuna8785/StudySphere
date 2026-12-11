import { Button } from '../../components';

const STARTER_PROMPTS = [
  'Summarize the main definitions in this material',
  'Explain the key process step by step',
  'What are the most important exam concepts here?',
];

export function SuggestedPrompts({ onSelect }: { onSelect: (prompt: string) => void }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {STARTER_PROMPTS.map((prompt) => (
        <Button key={prompt} size="sm" variant="secondary" onClick={() => onSelect(prompt)}>
          {prompt}
        </Button>
      ))}
    </div>
  );
}
