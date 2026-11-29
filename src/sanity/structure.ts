import type { StructureResolver } from "sanity/structure";

const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

export const structure: StructureResolver = (S) => {
  const cutoffDate = new Date(Date.now() - NINETY_DAYS_MS)
    .toISOString()
    .slice(0, 10);

  return S.list()
    .title("Sharp Boys Playbook")
    .items([
      S.listItem()
        .title("Needs recheck (>90 days)")
        .child(
          S.documentList()
            .title("Needs recheck (>90 days)")
            .schemaType("insight")
            .filter(
              '_type == "insight" && status == "published" && (!defined(lastChecked) || lastChecked < $cutoff)'
            )
            .params({ cutoff: cutoffDate })
            .defaultOrdering([{ field: "lastChecked", direction: "asc" }])
        ),
      S.listItem()
        .title("Published insights")
        .child(
          S.documentList()
            .title("Published insights")
            .schemaType("insight")
            .filter('_type == "insight" && status == "published"')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.listItem()
        .title("Placeholder seed content")
        .child(
          S.documentList()
            .title("Placeholder seed content")
            .schemaType("insight")
            .filter('_type == "insight" && isPlaceholder == true')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
        ),
      S.documentTypeListItem("insight").title("All insights"),
      S.divider(),
      S.documentTypeListItem("topic").title("Topics"),
      S.documentTypeListItem("editorialPrint").title("Kenyan Prints"),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
    ]);
};
