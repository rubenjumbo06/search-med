import fetch from "node-fetch";

export async function searchEuropePMC(query) {
  const expandedQuery = `${query} clinical review guidelines`;

  const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(
    expandedQuery,
  )}&format=json&pageSize=10`;

  const res = await fetch(url);
  const data = await res.json();

  return data.resultList.result.map((paper) => ({
    title: paper.title,
    journal: paper.journalTitle,
    year: paper.pubYear,
    authors: paper.authorString,
    abstract: paper.abstractText || "No abstract available",
    link:
      paper.fullTextUrlList?.fullTextUrl?.[0]?.url ||
      `https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/`,
  }));
}
