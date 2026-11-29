import {
  Activity,
  BadgeCheck,
  BellRing,
  CalendarCheck,
  Cloud,
  DatabaseBackup,
  Workflow,
  Download,
  FilePenLine,
  FileText,
  FileUp,
  GitCompare,
  House,
  Mail,
  MessagesSquare,
  MousePointerClick,
  ScanText,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SquareTerminal,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import type { StoryIcon as StoryIconName } from '@/content/types';

const icons: Record<StoryIconName, LucideIcon> = {
  install: Download,
  terminal: SquareTerminal,
  share: Send,
  verify: ShieldCheck,
  diff: GitCompare,
  search: Search,
  calendar: CalendarCheck,
  home: House,
  chat: MessagesSquare,
  contract: FilePenLine,
  wallet: Wallet,
  upload: FileUp,
  fields: MousePointerClick,
  mail: Mail,
  phone: Smartphone,
  seal: BadgeCheck,
  text: ScanText,
  sparkles: Sparkles,
  report: FileText,
  users: Users,
  cloud: Cloud,
  pipeline: Workflow,
  monitor: Activity,
  alert: BellRing,
  backup: DatabaseBackup,
};

/** Pictogramme décoratif : le titre de l'étape porte le sens. */
export default function StoryIcon({ name, className }: { name: StoryIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" focusable="false" className={className} strokeWidth={1.75} />;
}
