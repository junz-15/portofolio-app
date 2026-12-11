import Portfolio from '@/components/Portfolio';
import { DEFAULT_CERTS, DEFAULT_PROJECTS, DEFAULT_SITE, DEFAULT_SOCIALS } from '@/lib/defaults';
import { readMany } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const data = await readMany(['site', 'projects', 'certs', 'socials']);
  const initial = {
    site: { ...DEFAULT_SITE, ...(data.site || {}) },
    projects: Array.isArray(data.projects) ? data.projects : DEFAULT_PROJECTS,
    certs: Array.isArray(data.certs) ? data.certs : DEFAULT_CERTS,
    socials: Array.isArray(data.socials) ? data.socials : DEFAULT_SOCIALS
  };
  return <Portfolio initial={initial} />;
}
