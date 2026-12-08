/** Where a lead came from, as saved by the site's forms (app/lib/leadSource.ts). */
const leadSourceField = {
  name: 'leadSource',
  title: 'Lead Source',
  type: 'object',
  description: 'The campaign tags (utm_…) or the other site of the visit that brought this lead. Empty for a direct visit.',
  options: { collapsible: true, collapsed: false },
  readOnly: true,
  fields: [
    { name: 'utmSource', title: 'Source (utm_source)', type: 'string' },
    { name: 'utmMedium', title: 'Medium (utm_medium)', type: 'string' },
    { name: 'utmCampaign', title: 'Campaign (utm_campaign)', type: 'string' },
    { name: 'utmContent', title: 'Content (utm_content)', type: 'string' },
    { name: 'utmTerm', title: 'Term (utm_term)', type: 'string' },
    { name: 'referrer', title: 'Came from site', type: 'string' },
    { name: 'landingPage', title: 'First page of the visit', type: 'string' },
    { name: 'capturedAt', title: 'Visit started', type: 'datetime' },
  ],
}

export default leadSourceField
