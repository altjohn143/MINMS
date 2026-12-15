// Deliberately non-publishing adapter. Replace only after the real CMS API is approved.
export async function exportArticle(submission) {
  return { simulated: true, externalId: `CMS-DEMO-${submission.referenceId}`, message: 'No real article was published.' };
}
