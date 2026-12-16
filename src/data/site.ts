export const api = 'https://gettechapi.github.io/TechAPI/v1';

export interface Stats {
  dataVersion: string;
  records: number;
  verified: number;
  collections: string[];
}

// Used when the API cannot be reached at build time. These are the figures
// from the data-2026.12.16 release; the page normally reads the live ones.
export const fallback: Stats = {
  dataVersion: 'data-2026.12.16',
  records: 227283,
  verified: 105085,
  collections: [
    'brands', 'socs', 'smartphones', 'tablets', 'watches', 'pdas', 'gpus', 'cpus',
    'laptops', 'monitors', 'software', 'websites', 'device-catalog', 'sockets',
    'chipsets', 'standards',
  ],
};

async function getJson(url: string): Promise<any> {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

// Reads the figures from the published API: the manifest for the record
// counts, collections and release, verification.json for the verified count.
// Falls back to the figures above if either request fails.
export async function loadStats(): Promise<Stats> {
  try {
    const [manifest, verification] = await Promise.all([
      getJson(`${api}/index.json`),
      getJson(`${api}/verification.json`),
    ]);
    const entries = Object.entries(manifest.collections as Record<string, { count: number }>);
    return {
      dataVersion: manifest.data_version,
      records: entries.reduce((sum, [, c]) => sum + c.count, 0),
      verified: verification.totals.verified,
      collections: entries.map(([name]) => name),
    };
  } catch (err) {
    console.warn(`Using fallback figures: ${err}`);
    return fallback;
  }
}

export const projects = [
  { name: 'TechAPI', branch: 'develop', role: 'The dataset and the public site with the generated API.' },
  { name: 'TechEngine', branch: 'main', role: 'The engine: validator, API server, static API generator, collectors and verification.' },
  { name: 'TechMachine', branch: 'develop', role: 'The repository health check and the scaffolder for new satellite repositories.' },
  { name: 'game-catalog', branch: 'develop', role: 'Satellite data: video game records, split out of TechAPI.' },
  { name: 'cpu-engineering-samples', branch: 'develop', role: 'Satellite data: engineering-sample CPUs, kept apart from retail CPUs.' },
  { name: '.github', branch: 'main', role: 'The organisation profile and the community files every repository shares.' },
  { name: 'GetTechAPI.github.io', branch: 'main', role: 'This website: the organisation homepage at gettechapi.github.io.' },
];

export const org = 'https://github.com/GetTechAPI';
