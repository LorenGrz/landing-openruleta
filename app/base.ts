// next.config.js sets basePath only on GitHub Actions. Plain files under public/ (the taste kit, the
// screenshots) are not prefixed by Next, so every URL to one goes through asset().
export const base = process.env.GITHUB_ACTIONS ? '/landing-openruleta' : '';

export const asset = (path: string): string => `${base}/${path}`;

export const REPO = 'https://github.com/LorenGrz/OpenRuleta';
export const README_SETUP = `${REPO}#setup`;
export const PORTFOLIO = 'https://lorengrz.github.io/';
export const EMAIL = 'mailto:lorenzograizzaro55@gmail.com';
