import { Link } from 'react-router-dom';
import { formatNewsDate } from '../../data/news';
import { ArticleGallery } from '../ui/ArticleGallery';
import { ArticleVideos } from '../ui/ArticleVideos';
import { ArticleRouteMap } from '../ui/ArticleRouteMap';
import { NewsInvite } from '../ui/NewsInvite';
import { NewsPhraseMarquee } from '../ui/NewsPhraseMarquee';
import { NewsTitleText } from '../ui/NewsTitleText';
import {
  RunRegisterButton,
  RunRegisterCta,
  RunRegisterFrame,
  RunRegisterInline,
} from '../ui/RunRegisterCta';
import { ChallengeRegisterForm } from '../ui/ChallengeRegisterForm';
import { CtrlDayRegisterForm } from '../ui/CtrlDayRegisterForm';
import { LectureRegisterForm } from '../ui/LectureRegisterForm';
import { InternshipApplyForm } from '../ui/InternshipApplyForm';
import { InternshipGraphic } from './InternshipGraphic';
import { InternshipRoles } from './InternshipRoles';
import { getLenis } from '../../hooks/useLenis';
import {
  ArticleFacts,
  ArticleOrgs,
  ArticleTimeline,
} from './ArticleBlocks';
import './article-orgs.css';
import './article-blocks.css';

function CharityLink({ href, children, className }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function RichText({ value }) {
  if (typeof value === 'string') return value;

  return value.map((part, index) => {
    if (typeof part === 'string') return <span key={index}>{part}</span>;
    if (part.href?.startsWith('/')) {
      return (
        <Link key={index} to={part.href}>
          {part.text}
        </Link>
      );
    }
    if (part.href) {
      return (
        <CharityLink key={index} href={part.href}>
          {part.text}
        </CharityLink>
      );
    }
    return <span key={index}>{part.text}</span>;
  });
}

function LocalePair({ cs, en, as: Tag = 'span', id }) {
  return (
    <Tag id={id}>
      <span className="cs">{cs}</span>
      <span className="en">{en}</span>
    </Tag>
  );
}

function ArticleTable({ block }) {
  const colCount = block.head?.cs.length ?? block.rows[0]?.cs.length ?? 0;

  return (
    <div className="article-table-wrap">
      <table className="article-table">
        {block.head ? (
          <thead>
            <tr>
              {block.head.cs.map((label, index) => (
                <th key={index} scope="col">
                  <span className="cs">{label}</span>
                  <span className="en">{block.head.en[index]}</span>
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: colCount }, (_, index) => {
                const isLabel = index === 0;
                const Tag = isLabel ? 'th' : 'td';
                return (
                  <Tag key={index} {...(isLabel ? { scope: 'row' } : {})}>
                    <span className="cs">{row.cs[index]}</span>
                    <span className="en">{row.en[index]}</span>
                  </Tag>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ArticleBlock({ block }) {
  if (block.type === 'marquee') {
    return <NewsPhraseMarquee phrases={block.phrases} />;
  }

  if (block.type === 'h2') {
    return <LocalePair as="h2" id={block.id} cs={block.cs} en={block.en} />;
  }

  if (block.type === 'h3') {
    return <LocalePair as="h3" id={block.id} cs={block.cs} en={block.en} />;
  }

  if (block.type === 'table') {
    return <ArticleTable block={block} />;
  }

  if (block.type === 'route') {
    return <ArticleRouteMap platforms={block.platforms} />;
  }

  if (block.type === 'gallery') {
    return <ArticleGallery items={block.items} />;
  }

  if (block.type === 'videos') {
    return <ArticleVideos items={block.items} />;
  }

  if (block.type === 'register') {
    if (block.variant === 'inline') return <RunRegisterInline />;
    return <RunRegisterCta />;
  }

  if (block.type === 'challenge-register') {
    return <ChallengeRegisterForm />;
  }

  if (block.type === 'ctrl-day-register') {
    return <CtrlDayRegisterForm />;
  }

  if (block.type === 'lecture-register') {
    return <LectureRegisterForm />;
  }

  if (block.type === 'roles') {
    return <InternshipRoles />;
  }

  if (block.type === 'graphic') {
    return <InternshipGraphic />;
  }

  if (block.type === 'internship-apply') {
    return <InternshipApplyForm />;
  }

  if (block.type === 'facts') {
    return <ArticleFacts block={block} />;
  }

  if (block.type === 'timeline') {
    return <ArticleTimeline block={block} />;
  }

  if (block.type === 'orgs') {
    return <ArticleOrgs block={block} />;
  }

  if (block.type === 'quote') {
    return (
      <blockquote>
        <p className="cs">&bdquo;<RichText value={block.cs} />&ldquo;</p>
        <p className="en">&ldquo;<RichText value={block.en} />&rdquo;</p>
        {block.author ? (
          <footer>
            <span className="cs">{block.author.cs}</span>
            <span className="en">{block.author.en}</span>
          </footer>
        ) : null}
      </blockquote>
    );
  }

  return (
    <p>
      <span className="cs">
        <RichText value={block.cs} />
      </span>
      <span className="en">
        <RichText value={block.en} />
      </span>
    </p>
  );
}

function scrollToRegister() {
  const target = document.getElementById('registrace');
  if (!target) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: -108 });
    return;
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function NewsArticle({ article }) {
  const introMarquee = article.sections[0]?.type === 'marquee' ? article.sections[0] : null;
  const bodySections = introMarquee ? article.sections.slice(1) : article.sections;
  const isLongTitle =
    Math.max(article.title.cs.length, article.title.en.length) > 48;
  const hasRunRegister = article.sections.some((block) => block.type === 'register');
  const hasChallengeRegister = article.sections.some((block) => block.type === 'challenge-register');
  const hasCtrlDayRegister = article.sections.some((block) => block.type === 'ctrl-day-register');
  const hasLectureRegister = article.sections.some((block) => block.type === 'lecture-register');
  const hasInternshipApply = article.sections.some((block) => block.type === 'internship-apply');

  return (
    <RunRegisterFrame enabled={hasRunRegister}>
      <section className="bg-bg pt-[140px] max-lg:pt-[120px] max-sm:pt-[100px]">
        <div className="article-body article-body--lede !pt-0 !pb-0">
          <header className="mb-2">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-mono text-[13px] tracking-[2px] text-accent uppercase">
                <span className="cs">{article.category.cs}</span>
                <span className="en">{article.category.en}</span>
              </span>
              <span className="font-mono text-[13px] text-mid">
                <span className="cs">{formatNewsDate(article.date, false)}</span>
                <span className="en">{formatNewsDate(article.date, true)}</span>
              </span>
            </div>
            <h1 className={`mb-8 font-extrabold text-dark${isLongTitle ? ' article-title--long' : ' article-title'}`}>
              <span className="cs">
                <NewsTitleText text={article.title.cs} />
              </span>
              <span className="en">
                <NewsTitleText text={article.title.en} />
              </span>
            </h1>
            {hasRunRegister ? (
              <div className="article-register-lead">
                <p className="article-register-lead__meta">
                  <span className="cs">Sobota 3. října · Komec · 5 km</span>
                  <span className="en">Saturday 3 October · Komec · 5 km</span>
                </p>
                <RunRegisterButton />
              </div>
            ) : null}
            {hasChallengeRegister ? (
              <div className="article-register-lead">
                <p className="article-register-lead__meta">
                  <span className="cs">8. prosince · KUMST Brno · zdarma</span>
                  <span className="en">8 December · KUMST Brno · free</span>
                </p>
                <button type="button" className="run-register-btn" onClick={scrollToRegister}>
                  <span className="cs">Přihlásit tým</span>
                  <span className="en">Register a team</span>
                </button>
              </div>
            ) : null}
            {hasCtrlDayRegister ? (
              <div className="article-register-lead">
                <p className="article-register-lead__meta">
                  <span className="cs">19. ledna 2027 · Brno · do 5. ledna</span>
                  <span className="en">19 January 2027 · Brno · until 5 January</span>
                </p>
                <button type="button" className="run-register-btn" onClick={scrollToRegister}>
                  <span className="cs">Registrovat se</span>
                  <span className="en">Register</span>
                </button>
              </div>
            ) : null}
            {hasLectureRegister ? (
              <div className="article-register-lead">
                <p className="article-register-lead__meta">
                  <span className="cs">5. února 2027 · KUMST Brno · zdarma</span>
                  <span className="en">5 February 2027 · KUMST Brno · free</span>
                </p>
                <button type="button" className="run-register-btn" onClick={scrollToRegister}>
                  <span className="cs">Registrovat se</span>
                  <span className="en">Register</span>
                </button>
              </div>
            ) : null}
            {hasInternshipApply ? (
              <div className="article-register-lead">
                <p className="article-register-lead__meta">
                  <span className="cs">2026/2027 · 7 oblastí · Brno</span>
                  <span className="en">2026/2027 · 7 fields · Brno</span>
                </p>
                <button type="button" className="btn-p" onClick={scrollToRegister}>
                  <span className="cs">Přihlásit se</span>
                  <span className="en">Apply</span>
                </button>
              </div>
            ) : null}
          </header>
        </div>

        {introMarquee ? <NewsPhraseMarquee phrases={introMarquee.phrases} /> : null}

        <div className="article-body !pt-10">
          {bodySections.map((block, index) => (
            <ArticleBlock key={`${block.type}-${index}`} block={block} />
          ))}

          {article.invite ? (
            <>
              <h2>
                <span className="cs">Pozvánka</span>
                <span className="en">Invitation</span>
              </h2>
              <NewsInvite
                src={article.invite}
                width={article.inviteWidth}
                height={article.inviteHeight}
                title={article.title}
              />
            </>
          ) : null}
          {article.posters?.length ? (
            <div className="news-invite-grid">
              {article.posters.map((poster) => (
                <NewsInvite
                  key={poster.src}
                  src={poster.src}
                  width={poster.width}
                  height={poster.height}
                  title={poster.title}
                  caption={poster.caption}
                />
              ))}
            </div>
          ) : null}
          {hasRunRegister ? <RunRegisterInline /> : null}
        </div>
      </section>

      <section className="sec bg-bg2 py-[60px]">
        <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-5 px-16 max-lg:px-6 max-sm:px-5">
          <div>
            <div className="cs mb-2 font-mono text-[11px] tracking-[2px] text-mid uppercase">
              Další aktuality
            </div>
            <div className="en mb-2 font-mono text-[11px] tracking-[2px] text-mid uppercase">
              More news
            </div>
          </div>
          <Link to="/news" className="btn-g">
            <span className="cs">← Všechny aktuality</span>
            <span className="en">← All news</span>
          </Link>
        </div>
      </section>
    </RunRegisterFrame>
  );
}
