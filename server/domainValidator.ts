export interface DomainValidationResult {
  valid: boolean;
  isOfficialGovDomain: boolean;
  hostname: string | null;
  sanitizedUrl: string | null;
  rejectionReason?: string;
}

const BLOCKED_SCHEMES = new Set(['javascript:', 'data:', 'vbscript:', 'file:']);

// Only verified Indian government top-level domains are treated as authoritative official portals.
const OFFICIAL_GOV_SUFFIXES = [
  '.gov.in',
  '.nic.in',
];

// Known deceptive / third-party aggregator patterns often mistaken for government portals.
const KNOWN_UNOFFICIAL_PATTERNS = [
  'sarkari',
  'yojana.com',
  'yojana.in',
  'yojana.org',
  'pmmodi',
  'blogspot',
  'wordpress',
  'govtschemes',
  'info.in',
];

export function validateOfficialUrl(rawUrl: string | null | undefined): DomainValidationResult {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return {
      valid: false,
      isOfficialGovDomain: false,
      hostname: null,
      sanitizedUrl: null,
      rejectionReason: 'Missing URL',
    };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      isOfficialGovDomain: false,
      hostname: null,
      sanitizedUrl: null,
      rejectionReason: 'Empty URL',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      isOfficialGovDomain: false,
      hostname: null,
      sanitizedUrl: null,
      rejectionReason: 'Malformed URL',
    };
  }

  if (BLOCKED_SCHEMES.has(parsed.protocol)) {
    return {
      valid: false,
      isOfficialGovDomain: false,
      hostname: parsed.hostname.toLowerCase(),
      sanitizedUrl: null,
      rejectionReason: 'Unsafe URL protocol',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      isOfficialGovDomain: false,
      hostname: parsed.hostname.toLowerCase(),
      sanitizedUrl: null,
      rejectionReason: 'Only HTTP/HTTPS URLs are permitted',
    };
  }

  const hostname = parsed.hostname.toLowerCase();

  // Enforce HTTPS for official government links when outputting sanitized URL
  if (parsed.protocol === 'http:') {
    parsed.protocol = 'https:';
  }

  const isVertexRedirect = hostname === 'vertexaisearch.cloud.google.com';
  const isOfficialSuffix = OFFICIAL_GOV_SUFFIXES.some(
    (suffix) => hostname === suffix.slice(1) || hostname.endsWith(suffix)
  );

  const looksUnofficialAggregator = KNOWN_UNOFFICIAL_PATTERNS.some((pattern) =>
    hostname.includes(pattern)
  );

  if (isOfficialSuffix && !looksUnofficialAggregator) {
    return {
      valid: true,
      isOfficialGovDomain: true,
      hostname,
      sanitizedUrl: parsed.toString(),
    };
  }

  if (isVertexRedirect) {
    // Vertex grounding redirect links are valid web references from Google Search grounding,
    // though not direct .gov.in clickable portal destinations by hostname alone.
    return {
      valid: true,
      isOfficialGovDomain: false,
      hostname,
      sanitizedUrl: parsed.toString(),
      rejectionReason: 'Search grounding redirect link (verify final domain before submitting data)',
    };
  }

  return {
    valid: false,
    isOfficialGovDomain: false,
    hostname,
    sanitizedUrl: null,
    rejectionReason: `Unofficial domain rejected (${hostname}). Only official .gov.in or .nic.in portals are accepted as verified government destinations.`,
  };
}

export function isOfficialTitleHint(title: string | undefined | null): boolean {
  if (!title) return false;
  const lower = title.toLowerCase().trim();
  return OFFICIAL_GOV_SUFFIXES.some((suffix) => lower.endsWith(suffix) || lower.includes(`${suffix}/`));
}
