export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  active: T;
  onChange: (id: T) => void;
}

export function Tabs<T extends string>({ options, active, onChange }: TabsProps<T>) {
  return (
    <div className="tabs-bar">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={`tab-btn ${active === opt.id ? 'active' : ''}`}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
