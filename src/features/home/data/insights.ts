export type InsightArticle = {
  category: string;
  title: string;
  author: string;
  date: string;
};

const gettingStartedArticle: InsightArticle = {
  category: "GETTING STARTED",
  title: "How to transition from a traditional to a digital bank",
  author: "David Grohl",
  date: "17/08/24",
};

export const INSIGHTS_FEATURED_ARTICLE = gettingStartedArticle;

export const INSIGHTS_SECONDARY_ARTICLES: InsightArticle[] = [
  gettingStartedArticle,
  gettingStartedArticle,
];
