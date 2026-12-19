/**
 * Single source of truth for company facts used across the site and the legal pages.
 *
 * RULE: only put facts here that Joe has confirmed. Anything not confirmed stays a
 * `TODO:` string. `npm run check:release` (and the deploy workflow) refuses to publish
 * while any `TODO:` value remains, so placeholders can never reach the live site.
 */
export const company = {
  /** Trading name shown everywhere. Confirmed: Google Play developer name is "HauseWare". */
  name: 'HauseWare',
  /** Full legal entity name and type, e.g. "HauseWare LLC". Needed for Terms/EULA. */
  legalName: 'Joseph Hause, doing business as HauseWare',
  /** State/country whose law governs the Terms and EULA. */
  governingLaw: 'the Commonwealth of Virginia, USA',
  /** Postal address for legal notices (Play's trader declaration will show one too). */
  postalAddress: '114 Forest Lane, Williamsburg, VA 23188, USA',
  /** Confirmed: the contact address already published in the live OmniShell privacy policy. */
  contactEmail: 'hausewaredev@gmail.com',
  /** Where security reports go. Same inbox until a domain mailbox exists. */
  securityEmail: 'hausewaredev@gmail.com',
  /** Public site origin, no trailing slash. `||`: an empty SITE_URL counts as unset. */
  siteUrl: process.env.SITE_URL || 'https://www.hauseware.com',
  /** Year shown in the footer copyright. */
  copyrightStartYear: 2025,
} as const;

export type ProductStatus = 'available' | 'coming-soon';

/** The OmniShell suite. Names are uniform: "OmniShell <Device>". Each app works on its own; linking them is optional. */
export const products = {
  mobile: {
    name: 'OmniShell Mobile',
    platform: 'Android',
    path: '/products/mobile/',
    status: 'available' as ProductStatus,
    playUrl: 'https://play.google.com/store/apps/details?id=com.hauseware.omnishell',
    packageId: 'com.hauseware.omnishell',
    /** Confirmed 2026-12-15: production release is United States only for now. */
    availability: 'Available on Google Play in the United States.',
  },
  desktop: {
    name: 'OmniShell Desktop',
    platform: 'Windows',
    path: '/products/desktop/',
    status: 'coming-soon' as ProductStatus,
    availability: 'Coming soon for Windows.',
  },
  watch: {
    name: 'OmniShell Watch',
    platform: 'Wear OS',
    path: '/products/watch/',
    status: 'coming-soon' as ProductStatus,
    availability: 'Coming soon for Wear OS watches.',
  },
};

/** Legal documents are drafts until reviewed. Flip to false only after Joe (and ideally a lawyer) approves. */
export const legalDraft = true;
/** Shown on every legal page. Update when a reviewed version is published. */
export const legalLastUpdated = '2026-12-19';
