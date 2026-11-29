import Image from 'next/image';
import type { HomeContent } from '@/content/types';
import { GITHUB_ORG_URL, LINKEDIN_URL } from '@/content/shared';

export default function SiteFooter({ content }: { content: HomeContent }) {
  return (
    <footer className="border-t border-console-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-console-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-white px-2 py-1">
            <Image src="/logo.png" alt="Xyqo.ai" width={112} height={48} />
          </span>
          <span>{content.footer.tagline}</span>
        </div>
        <ul className="flex gap-4">
          <li>
            <a href={LINKEDIN_URL} className="hover:text-console-text">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_ORG_URL} className="hover:text-console-text">
              GitHub
            </a>
          </li>
        </ul>
        <p>© 2026 Bassirou Diop · {content.footer.rights}</p>
      </div>
    </footer>
  );
}
