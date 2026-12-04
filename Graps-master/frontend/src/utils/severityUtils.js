/**
 * Shared severity classification and explanation helper.
 * Mirrors the keyword rules in analytics/parse_file.py and the step thresholds in MapContainer.jsx.
 */

const SEVERITY_TIERS = [
  {
    level: 'Critical',
    min: 100,
    thresholdLabel: '≥ 100',
    defaultScore: 100,
    badgeClass: 'bg-rose-500/10 text-rose-450 border-rose-500/20',
    popupBadgeClass: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    dotColor: '#ef4444',
    keywords: ['rape', 'shooting', 'stabbing', 'murder', 'homicide'],
    tierSummary: 'lethal or capital-offense severity'
  },
  {
    level: 'High',
    min: 50,
    thresholdLabel: '50–99',
    defaultScore: 50,
    badgeClass: 'bg-orange-600/25 text-orange-600 dark:text-orange-400 border-orange-600/50 font-black',
    popupBadgeClass: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    dotColor: '#f97316',
    keywords: [
      'violence against women',
      'child abuse',
      'drug-related',
      'buy bust',
      'physical injury',
      'physical injuries',
      'robbery',
      'ra 9262',
      'ra 7610',
      'ra 9165',
      'dangerous drugs'
    ],
    tierSummary: 'violent harm or special penal law priority'
  },
  {
    level: 'Medium',
    min: 25,
    thresholdLabel: '25–49',
    defaultScore: 25,
    badgeClass: 'bg-yellow-500/10 text-yellow-450 border-yellow-500/20',
    popupBadgeClass: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    dotColor: '#eab308',
    keywords: ['carnapping', 'motornapping', 'theft', 'lasciviousness', 'mauling', 'gambling', 'ra 10883'],
    tierSummary: 'moderate property or index-crime severity'
  },
  {
    level: 'Low',
    min: -Infinity,
    thresholdLabel: '< 25',
    defaultScore: 10,
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    popupBadgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    dotColor: '#22c55e',
    keywords: [],
    tierSummary: 'baseline non-violent or property-damage incident'
  }
];

function cleanIncidentType(incidentType) {
  return String(incidentType || '')
    .trim()
    .toLowerCase()
    .replace(/\(incident\)/g, '')
    .replace(/\(operation\)/g, '')
    .replace(/\(simple\)/g, '')
    .trim();
}

function formatScore(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return 10;
  return Number.isInteger(num) ? num : Number(num.toFixed(1));
}

function findMatchingKeyword(keywords, offenseText, incidentTypeClean) {
  const matchInOffense = keywords.find((kw) => offenseText.includes(kw));
  if (matchInOffense) {
    return { keyword: matchInOffense, source: 'offense' };
  }
  const matchInType = keywords.find((kw) => incidentTypeClean.includes(kw));
  if (matchInType) {
    return { keyword: matchInType, source: 'incident_type' };
  }
  return null;
}

export function getSeverityMeta(incident = {}) {
  const numericValue = Number(incident?.value);
  const score = Number.isFinite(numericValue) ? formatScore(numericValue) : 10;

  const tier = SEVERITY_TIERS.find((t) => score >= t.min) || SEVERITY_TIERS[SEVERITY_TIERS.length - 1];
  const offenseRaw = String(incident?.offense || '').trim();
  const offenseLower = offenseRaw.toLowerCase();
  const typeClean = cleanIncidentType(incident?.incident_type || incident?.name);

  const match = tier.keywords.length > 0 ? findMatchingKeyword(tier.keywords, offenseLower, typeClean) : null;

  let shortReason = '';
  let reason = '';

  if (match) {
    const kwDisplay = match.keyword.toUpperCase();
    const fieldLabel = match.source === 'offense' ? 'Offense' : 'Incident Type';
    shortReason = `Keyword: ${match.keyword}`;
    reason = `Classified as ${tier.level} (Score: ${score}, Rule: ${tier.thresholdLabel}) because the ${fieldLabel} contains "${kwDisplay}" (${tier.tierSummary}).`;
  } else if (tier.level === 'Low') {
    if (offenseLower.includes('damage to property')) {
      shortReason = 'Basis: Damage to Property';
      reason = `Classified as Low (Score: ${score}, Rule: ${tier.thresholdLabel}) because the offense involves property damage only with no homicide or physical-injury indicators.`;
    } else {
      shortReason = 'Basis: Baseline (no high-risk keyword)';
      reason = `Classified as Low (Score: ${score}, Rule: ${tier.thresholdLabel}) because no Critical, High, or Medium risk keywords were detected (${tier.tierSummary}).`;
    }
  } else {
    shortReason = `Basis: Assigned score (${score})`;
    reason = `Classified as ${tier.level} (Score: ${score}, Rule: ${tier.thresholdLabel}) based on the explicitly recorded severity score at upload/entry.`;
  }

  return {
    level: tier.level,
    score,
    thresholdLabel: tier.thresholdLabel,
    badgeClass: tier.badgeClass,
    popupBadgeClass: tier.popupBadgeClass,
    dotColor: tier.dotColor,
    matchedKeyword: match ? match.keyword : null,
    shortReason,
    reason
  };
}
