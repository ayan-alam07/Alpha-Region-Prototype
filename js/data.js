/* =========================================================
   data.js — mock data sources for the dashboard
   (In production this would be replaced by API calls.)
   ========================================================= */

const DashboardData = (() => {
  /* ---------- Trend chart data per time range ---------- */
  const trendSeries = {
    '7D': {
      labels: ['May 15', 'May 16', 'May 17', 'May 18', 'May 19', 'May 20', 'May 21'],
      values: [42, 47, 63, 60, 62, 48, 62]
    },
    '30D': {
      labels: ['Apr 22', 'Apr 27', 'May 2', 'May 7', 'May 12', 'May 17', 'May 21'],
      values: [38, 44, 51, 46, 55, 60, 62]
    },
    '90D': {
      labels: ['Feb 21', 'Mar 12', 'Apr 1', 'Apr 20', 'May 9', 'May 21'],
      values: [30, 41, 35, 50, 57, 62]
    },
    '1Y': {
      labels: ['Jun', 'Aug', 'Oct', 'Dec', 'Feb', 'Apr', 'May'],
      values: [28, 33, 45, 39, 52, 58, 62]
    }
  };

  /* ---------- Simplified world map (stylized continent blobs) ----------
     Not surveyed geographic data — a lightweight decorative approximation
     used so the heatmap has no external dependency. Each region carries
     a risk value 0-100 that drives its fill color. */
  const mapRegions = [
    { id: 'na', name: 'North America', risk: 38,
      d: 'M60,70 L150,55 L210,80 L230,120 L205,150 L175,220 L150,240 L120,235 L95,190 L70,150 L55,110 Z' },
    { id: 'sa', name: 'South America', risk: 55,
      d: 'M175,250 L215,240 L235,290 L225,360 L205,410 L180,400 L165,340 L160,290 Z' },
    { id: 'eu', name: 'Europe', risk: 45,
      d: 'M430,70 L490,60 L520,85 L510,120 L470,130 L440,115 L420,95 Z' },
    { id: 'af', name: 'Africa', risk: 50,
      d: 'M430,140 L500,135 L525,175 L520,250 L495,320 L460,330 L435,290 L420,220 L415,175 Z' },
    { id: 'as-w', name: 'Middle East', risk: 68,
      d: 'M525,110 L580,100 L610,135 L595,175 L555,180 L530,150 Z' },
    { id: 'as-c', name: 'Central Asia', risk: 72,
      d: 'M560,60 L680,45 L740,75 L720,120 L640,135 L590,110 L575,80 Z' },
    { id: 'as-e', name: 'East Asia', risk: 64,
      d: 'M700,70 L800,60 L850,95 L845,150 L790,175 L730,160 L710,120 Z' },
    { id: 'sea', name: 'Southeast Asia', risk: 47,
      d: 'M730,175 L810,165 L840,195 L820,230 L760,235 L725,205 Z' },
    { id: 'oc', name: 'Oceania', risk: 30,
      d: 'M790,270 L870,260 L900,290 L880,330 L820,335 L790,305 Z' },
    { id: 'ru', name: 'Northern Asia', risk: 58,
      d: 'M600,35 L780,25 L830,50 L760,70 L640,70 L590,55 Z' }
  ];

  /* Hotspot markers (approximate positions on the same 940x420 viewbox) */
  const mapMarkers = [
    { name: 'Taiwan Strait', x: 792, y: 152, level: 'high' },
    { name: 'Russia / Ukraine border', x: 555, y: 55, level: 'high' },
    { name: 'South China Sea', x: 770, y: 195, level: 'medium' },
    { name: 'South America', x: 195, y: 300, level: 'medium' },
    { name: 'Australia', x: 845, y: 300, level: 'low' }
  ];

  /* ---------- Sector impact predictions ---------- */
  const sectorImpact = [
    { sector: 'Energy', score: 78, trend: 'up', confidence: 72, horizon: '1-3 Months' },
    { sector: 'Technology', score: 65, trend: 'up', confidence: 68, horizon: '1-3 Months' },
    { sector: 'Financial Services', score: 58, trend: 'up', confidence: 64, horizon: '1-3 Months' },
    { sector: 'Industrials', score: 52, trend: 'down', confidence: 60, horizon: '1-3 Months' },
    { sector: 'Consumer Goods', score: 45, trend: 'down', confidence: 55, horizon: '1-3 Months' }
  ];

  /* ---------- Top risk drivers ---------- */
  const riskDrivers = [
    { driver: 'US-China Relations', impact: 'High', probability: 75, trend: 'up' },
    { driver: 'Energy Supply Disruption', impact: 'High', probability: 65, trend: 'up' },
    { driver: 'Inflation Persistence', impact: 'Medium', probability: 60, trend: 'up' },
    { driver: 'Cyber Security Threats', impact: 'Medium', probability: 55, trend: 'up' },
    { driver: 'Regulatory Changes', impact: 'Medium', probability: 50, trend: 'down' }
  ];

  /* ---------- Recent alerts ---------- */
  const recentAlerts = [
    { text: 'High risk escalation in Taiwan Strait', time: '2h ago', level: 'danger' },
    { text: 'Energy supply disruption probability increase', time: '4h ago', level: 'danger' },
    { text: 'New trade restrictions announced', time: '6h ago', level: 'warning' },
    { text: 'Central bank policy divergence', time: '8h ago', level: 'warning' },
    { text: 'Cyber attack on financial institutions', time: '12h ago', level: 'warning' }
  ];

  return { trendSeries, mapRegions, mapMarkers, sectorImpact, riskDrivers, recentAlerts };
})();
