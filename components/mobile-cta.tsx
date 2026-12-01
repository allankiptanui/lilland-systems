import Link from 'next/link';

export function MobileCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-savanna/10 bg-bone/95 p-3 backdrop-blur md:hidden"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <div className="flex gap-2">
        <Link href="/portfolio" className="btn-secondary flex-1">View demos</Link>
        <Link href="/contact" className="btn-primary flex-1">Start a project</Link>
      </div>
    </div>
  );
}
