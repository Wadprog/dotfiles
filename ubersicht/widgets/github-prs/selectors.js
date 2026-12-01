const repoName = (pr) => pr.repository.nameWithOwner;

// No selected repos means show all of them.
export const visiblePrs = ({ data, selected }) => {
  const keep = (pr) => selected.length === 0 || selected.includes(repoName(pr));
  return {
    review: (data.review || []).filter(keep),
    mine: (data.mine || []).filter(keep),
  };
};

export const knownRepos = ({ data, selected }) => {
  const prs = [...(data.review || []), ...(data.mine || [])];
  return [...new Set([...prs.map(repoName), ...selected])].sort();
};
