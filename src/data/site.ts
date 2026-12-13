// Figures from the 2026-12-11 TechAPI release. Update them with each release.
export const release = {
  date: '2026-12-11',
  records: 227156,
  verified: 105099,
};

export const collections = [
  'cpu', 'gpu', 'soc', 'socket', 'chipset', 'smartphone', 'tablet', 'laptop',
  'watch', 'pda', 'monitor', 'brand', 'software', 'website', 'device_catalog',
];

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
