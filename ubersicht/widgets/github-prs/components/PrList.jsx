import { Notice } from "../../../lib/components.js";

const NOTICES = {
  rate: { level: "warning", text: "GitHub needs a short break. Retrying in a few minutes…" },
  other: { level: "danger", text: "Couldn't reach GitHub. Try ↻ in a bit." },
};

const PrRow = ({ pr }) => (
  <a className="pr" href={pr.url}>
    <div className="repo">{pr.repository.name} #{pr.number}</div>
    <div className="title">{pr.title}</div>
  </a>
);

export const PrList = ({ prs, errKind }) => {
  const notice = NOTICES[errKind];

  return (
    <div>
      {notice && <Notice {...notice} />}
      {prs.length === 0 && !notice && <div className="empty text-success">All clear 🎉</div>}
      {prs.map((pr) => <PrRow key={pr.url} pr={pr} />)}
    </div>
  );
};
