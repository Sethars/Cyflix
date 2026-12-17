import { Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div role="status" className="toast-in fixed bottom-6 left-1/2 z-[100] flex max-w-[90vw] items-center gap-2 rounded-lg border border-accent/40 bg-surface px-4 py-3 text-sm shadow-glow">
      <Check size={16} className="shrink-0 text-accent" />
      <span>{toast}</span>
    </div>
  );
}
