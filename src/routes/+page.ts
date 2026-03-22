import type { PageLoad } from './$types';
import { generateAllSchemas, generateMetaTags } from '$lib/utils/seo';
import { agencia } from '$lib/data/agencia';

export const load: PageLoad = () => {
  const meta = generateMetaTags(agencia.meta);
  const schemas = generateAllSchemas();
  
  return {
    meta,
    schemas,
    data: agencia
  };
};