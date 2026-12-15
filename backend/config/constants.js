export const ROLES = ['editor','chief_editor','management','mis'];
export const STATUSES = ['new','pending_review','under_review','revision_requested','resubmitted','recommended','approved','ready_for_cms','transferred','archived'];
export const transitions = {
  new:['pending_review','under_review','archived'], pending_review:['under_review','archived'], under_review:['revision_requested','recommended','archived'],
  revision_requested:['resubmitted','archived'], resubmitted:['under_review','revision_requested','recommended'], recommended:['approved','revision_requested'], approved:['ready_for_cms'], ready_for_cms:['transferred'], transferred:['archived'], archived:[]
};
