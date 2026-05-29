import { InsightCard } from "./components/insight-card";
import { InsightsIntro } from "./components/insights-intro";
import { InsightsReadAllLink } from "./components/insights-read-all-link";
import {
  INSIGHTS_FEATURED_ARTICLE,
  INSIGHTS_SECONDARY_ARTICLES,
} from "./data/insights";

const INSIGHTS_CARD_IMAGE = "/images/home-page/insights-card-image.png";

export default function InsightsSection() {
  return (
    <section
      aria-labelledby="insights-heading"
      className="insights-section relative overflow-x-clip"
    >
      <div className="insights-section-inner px-5 py-20 sm:px-8 sm:py-24 md:px-12 md:py-28 lg:px-16 lg:py-32 xl:px-20">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,42%)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <div>
            <InsightsIntro />
          </div>

          <div className="min-w-0">
            <div className="flex flex-col gap-5 md:gap-6">
              <InsightCard
                article={INSIGHTS_FEATURED_ARTICLE}
                featured
                imageSrc={INSIGHTS_CARD_IMAGE}
              />

              <div className="grid gap-5 md:grid-cols-2 md:gap-6">
                {INSIGHTS_SECONDARY_ARTICLES.map((article, index) => (
                  <InsightCard key={`${article.title}-${index}`} article={article} />
                ))}
              </div>
            </div>

            <InsightsReadAllLink />
          </div>
        </div>
      </div>
    </section>
  );
}
