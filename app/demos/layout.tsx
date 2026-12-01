import { DemoShell } from '@/components/demo-shell';

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return <DemoShell>{children}</DemoShell>;
}
