import { ProvincePage } from '@/features/marketing/EmpirialSite';
import { TOWNS } from '@/features/marketing/lib/seo';

// One page per town (/web-design-makhado etc.); copy in lib/towns.json.
const WebDesignTown = ({ slug }: { slug: string }) => {
  const copy = TOWNS.find((t) => t.slug === slug);
  return copy ? <ProvincePage copy={copy} /> : null;
};

export default WebDesignTown;
