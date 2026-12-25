import { Phone } from 'lucide-react';

export default function StickyCallButton({
  phone = '',
  telHref = '',
  label = 'Call Desk',
}) {
  if (!telHref) return null;

  const accessibleLabel = phone ? `${label} on ${phone}` : label;

  return (
    <a
      href={telHref}
      aria-label={accessibleLabel}
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-[3px] border border-[#B84B14] bg-[#D95D1E] px-3.5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#B84B14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D1E] focus-visible:ring-offset-2 sm:bottom-5 sm:right-5 sm:px-4"
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="sm:hidden">Call</span>
      <span className="hidden font-mono sm:inline">{phone || label}</span>
    </a>
  );
}
