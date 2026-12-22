import { Link } from "react-router-dom";
import { formatNewsDate } from "../../data/news";
import { NewsCover } from "../ui/NewsInvite";
import { NewsTitleText } from "../ui/NewsTitleText";

export function NewsCard({ article }) {
  const href = `/news/${article.slug}`;
  const cover = article.cover ?? article.invite;
  const width = article.coverWidth ?? article.inviteWidth ?? 1024;
  const height = article.coverHeight ?? article.inviteHeight ?? 723;
  const bannerTitle = article.banner?.title ?? article.title;

  return (
    <Link
      to={href}
      className="news-card group flex h-full flex-col overflow-hidden bg-card no-underline transition-colors duration-300 hover:bg-bg2"
    >
      <div
        className="news-card-banner relative overflow-hidden bg-dark"
        style={{
          aspectRatio: `${width} / ${height}`,
        }}
      >
        {cover ? (
          <NewsCover
            src={cover}
            width={width}
            height={height}
            loading="lazy"
            className={`news-card-banner__media absolute inset-0 h-full w-full object-cover${article.invite && !article.cover ? " news-card-banner__media--flat" : ""}`}
          />
        ) : (
          <div className={`news-card-banner__fallback news-invite-placeholder${article.banner?.variant ? ` news-card-banner__fallback--${article.banner.variant}` : ""}`}>
            {article.banner?.mark ? (
              <span className="news-card-banner__mark" aria-hidden="true">
                <span className="cs">{article.banner.mark.cs}</span>
                <span className="en">{article.banner.mark.en}</span>
              </span>
            ) : null}
            <div className="news-card-banner__top">
              <span className="news-card-banner__kicker">
                <span className="cs">{article.category.cs}</span>
                <span className="en">{article.category.en}</span>
              </span>
              <span className="news-card-banner__date">
                <span className="cs">{article.banner?.date?.cs ?? formatNewsDate(article.date, false)}</span>
                <span className="en">{article.banner?.date?.en ?? formatNewsDate(article.date, true)}</span>
              </span>
            </div>
            <div className="news-card-banner__copy">
              <span className="news-card-banner__fallback-title">
                <span className="cs"><NewsTitleText text={bannerTitle.cs} /></span>
                <span className="en"><NewsTitleText text={bannerTitle.en} /></span>
              </span>
              {article.banner?.lead ? (
                <span className="news-card-banner__lead">
                  <span className="cs">{article.banner.lead.cs}</span>
                  <span className="en">{article.banner.lead.en}</span>
                </span>
              ) : null}
            </div>
            {article.banner?.points ? (
              <ul className="news-card-banner__points">
                {article.banner.points.cs.map((point, index) => (
                  <li key={point}>
                    <span className="cs">{point}</span>
                    <span className="en">{article.banner.points.en[index]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-[10px] tracking-[2px] text-accent uppercase">
            <span className="cs">{article.category.cs}</span>
            <span className="en">{article.category.en}</span>
          </span>
          <span className="font-mono text-[10px] text-mid">
            <span className="cs">{formatNewsDate(article.date, false)}</span>
            <span className="en">{formatNewsDate(article.date, true)}</span>
          </span>
        </div>
        <h2 className="mb-5 text-[clamp(20px,1.7vw,24px)] font-extrabold leading-[1.2] tracking-[-0.6px] text-dark text-balance">
          <span className="cs">
            <NewsTitleText text={article.title.cs} />
          </span>
          <span className="en">
            <NewsTitleText text={article.title.en} />
          </span>
        </h2>
        <span className="mt-auto inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[1.5px] text-dark uppercase">
          <span className="cs">Číst dál</span>
          <span className="en">Read more</span>
          <span aria-hidden="true" className="overflow-hidden">
            <span className="relative block motion-safe:before:absolute motion-safe:before:right-full motion-safe:before:content-['→'] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out-expo motion-safe:group-hover:translate-x-full motion-safe:group-focus-visible:translate-x-full">
              &rarr;
            </span>
          </span>
        </span>
      </div>
    </Link>
  );
}
