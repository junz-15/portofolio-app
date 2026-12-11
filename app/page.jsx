import Portfolio from '@/components/Portfolio';
import { DEFAULT_CERTS, DEFAULT_PROJECTS, DEFAULT_SITE } from '@/lib/defaults';
import { readMany } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const data = await readMany(['site', 'projects', 'certs']);
  const initial = {
    site: { ...DEFAULT_SITE, ...(data.site || {}) },
    projects: Array.isArray(data.projects) ? data.projects : DEFAULT_PROJECTS,
    certs: Array.isArray(data.certs) ? data.certs : DEFAULT_CERTS
  };
  return <Portfolio initial={initial} />;
}
