// Topic taxonomy for Insights, and the open source projects shown in Labs.
// Every article and case study lists one or more of these labels in its `topics` frontmatter.

export type TopicLabel = 'Ad ops' | 'Yield' | 'General' | 'GAM' | 'SpringServe' | 'Display' | 'Video' | 'CTV';

export interface Topic {
  slug: string;
  label: TopicLabel;
  name: string;
  icon: string;
  blurb: string;
  tools: string[];
}

export const topics: Topic[] = [
  { slug: 'ad-ops', label: 'Ad ops', name: 'Ad operations', icon: 'wrench', blurb: 'Trafficking, QA, discrepancies, partner onboarding, reporting and the supply chain checks that keep revenue flowing.', tools: ['adstxt-manager', 'schain-validator', 'ad-debugger-extension', 'inapp-ad-debugger'] },
  { slug: 'yield', label: 'Yield', name: 'Yield', icon: 'chart-line', blurb: 'Price floors, auctions, refresh and partner mix, and how to test a change before you trust the result.', tools: ['openads-gam', 'openads-core'] },
  { slug: 'gam', label: 'GAM', name: 'Google Ad Manager', icon: 'squares-four', blurb: 'Pricing rules, Open Bidding, optimized floors, mediation and video ad rules inside Google Ad Manager.', tools: ['openads-gam', 'creative-safety-scanner'] },
  { slug: 'springserve', label: 'SpringServe', name: 'SpringServe', icon: 'broadcast', blurb: 'Video SSP ad servers such as SpringServe: how a request flows, how SSAI calls the ad server, and how to debug video supply.', tools: ['openads-springserve', 'vast-inspector', 'creative-safety-scanner'] },
  { slug: 'display', label: 'Display', name: 'Display', icon: 'monitor', blurb: 'Web display ads: Prebid, request sizes, layout, density, lazy loading and page experience.', tools: ['ad-debugger-extension', 'creative-safety-scanner'] },
  { slug: 'video', label: 'Video', name: 'Video', icon: 'play-circle', blurb: 'VAST, VPAID and OMID, ad pods, outstream and video yield.', tools: ['vast-inspector', 'openads-springserve'] },
  { slug: 'ctv', label: 'CTV', name: 'Connected TV', icon: 'television', blurb: 'CTV and OTT: ad pods, SSAI, fill, transparency and the daily supply review.', tools: ['vast-inspector', 'openads-springserve'] },
  { slug: 'general', label: 'General', name: 'General', icon: 'compass', blurb: 'Ad tech fundamentals, AI at work, analysis skills and career notes.', tools: ['openads-buyside', 'openads-core'] },
];

export const topicByLabel = (label: string) => topics.find((t) => t.label === label);

export interface Project {
  repo: string;
  name: string;
  icon: string;
  tag: string;
  text: string;
  stack: string;
}

export interface ProjectGroup {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  projects: Project[];
}

export const github = (repo: string) => `https://github.com/mzayeem17/${repo}`;

export const projectGroups: ProjectGroup[] = [
  {
    id: 'oss-ask-claude', eyebrow: 'OPENADS / MCP SERVERS', title: 'Ask your ad stack a question.',
    intro: 'MCP servers and CLIs that let Claude read reporting and answer the questions an ad ops team asks every week. Each one starts read-only.',
    projects: [
      { repo: 'openads-gam', name: 'OpenAds for Google Ad Manager', icon: 'chart-line', tag: 'Sell side / GAM', stack: 'Python · CLI · MCP', text: 'Ask why revenue dropped, whether a campaign will deliver, or what a new floor would do. Covers reporting, trafficking QA, pacing, discrepancies and yield.' },
      { repo: 'openads-springserve', name: 'OpenAds for SpringServe', icon: 'broadcast', tag: 'Sell side / video and CTV', stack: 'Python · CLI · MCP', text: 'Ask which demand partners hurt fill, how CTV pods are filling, or why VAST errors are up, across web video and connected TV.' },
      { repo: 'openads-buyside', name: 'OpenAds for buyers', icon: 'wallet', tag: 'Media buyers', stack: 'Python · CLI · MCP', text: 'Find where programmatic budget is leaking: supply path optimization, DSP pacing, PMP deal troubleshooting and Google Ads waste, from exported reports.' },
      { repo: 'openads-core', name: 'OpenAds core', icon: 'stack', tag: 'Shared engine', stack: 'Python library', text: 'The engine behind the servers above: a unified data model, guarded writes, a synthetic demo publisher, and shared revenue, discrepancy, floor and reporting analysis.' },
    ],
  },
  {
    id: 'oss-supply-chain', eyebrow: 'SUPPLY CHAIN TRUST', title: 'Check who is allowed to sell.',
    intro: 'Validators for the files and signals buyers use to decide whether inventory is authorized.',
    projects: [
      { repo: 'adstxt-manager', name: 'ads.txt manager', icon: 'check', tag: 'ads.txt / app-ads.txt', stack: 'Python · CLI · MCP', text: 'Check, monitor, clean up and build ads.txt and app-ads.txt files, with every line verified against the exchange’s sellers.json.' },
      { repo: 'schain-validator', name: 'Supply chain validator', icon: 'link-simple', tag: 'OpenRTB schain', stack: 'Python · CLI · MCP', text: 'Validate sellers.json and walk an OpenRTB supply chain node by node against sellers.json and ads.txt.' },
    ],
  },
  {
    id: 'oss-debugging', eyebrow: 'DELIVERY DEBUGGING', title: 'See why an ad did or did not show.',
    intro: 'One tool for the browser and one for mobile apps, both built to produce evidence you can paste into a ticket.',
    projects: [
      { repo: 'ad-debugger-extension', name: 'Ad debugger for Chrome', icon: 'browser', tag: 'Display / web', stack: 'TypeScript · Chrome MV3', text: 'GPT slots, the Prebid auction, consent and page impact in one Chrome side panel, with a debug report for your ticket.' },
      { repo: 'inapp-ad-debugger', name: 'In-app ad debugger', icon: 'bug', tag: 'Mobile apps', stack: 'Python · CLI · MCP', text: 'Find out why an app’s ads are not earning. Reads a proxy capture (HAR) for SDKs, the mediation waterfall, bids, advertising ID, consent and app-ads.txt.' },
    ],
  },
  {
    id: 'oss-ad-quality', eyebrow: 'VIDEO, CTV & CREATIVE SAFETY', title: 'Check the ad itself.',
    intro: 'Video tags fail quietly, several wrappers deep, and a bad creative can redirect users. One tool names the break in a VAST chain; the other shows what a creative does before it runs.',
    projects: [
      { repo: 'vast-inspector', name: 'VAST inspector', icon: 'television', tag: 'VAST 2.0 to 4.4 / VMAP / CTV', stack: 'Python · CLI · MCP', text: 'Find out why a video ad will not play. Follows wrapper chains and validates VAST and VMAP, including SSAI readiness, macros and error codes.' },
      { repo: 'creative-safety-scanner', name: 'Creative safety scanner', icon: 'shield-check', tag: 'Ad quality / malvertising', stack: 'Python · CLI · MCP', text: 'Runs an ad creative in a sandboxed browser, records what it does, flags redirects and heavy behavior, and outputs a block list for Google Ad Manager or SpringServe.' },
    ],
  },
  {
    id: 'oss-video-ai', eyebrow: 'BEYOND AD TECH / VIDEO AND AI', title: 'Video tools I build for fun.',
    intro: 'Side projects where I try new models and agent workflows on video.',
    projects: [
      { repo: 'clip-it', name: 'Clip-It', icon: 'video-camera', tag: 'Video repurposing', stack: 'Python · local-first', text: 'A local-first toolkit that takes longer footage through clip selection, captions and export for Shorts, Reels and TikTok. In development.' },
      { repo: 'GTA-6-Shorts-Automation', name: 'Shorts automation', icon: 'video-camera', tag: 'Antigravity skill / video', stack: 'Python', text: 'A pipeline that turns gameplay clips and a script into a vertical video with narration, timed captions and mixed audio.' },
    ],
  },
];

export const allProjects = projectGroups.flatMap((g) => g.projects);
export const projectByRepo = (repo: string) => allProjects.find((p) => p.repo === repo);
