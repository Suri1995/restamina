import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { wellnessGuides, type WellnessSlug } from "@/components/wellness-content";

function WellnessFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="wellness-skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}

export function WellnessOverviewPage() {
  return (
    <WellnessFrame>
      <section className="wellness-hero">
        <div className="w wellness-hero-grid">
          <div className="wellness-hero-copy">
            <p className="wellness-eyebrow">Restamina <span aria-hidden="true">/</span> The wellness library</p>
            <h1>Care for the whole of you.</h1>
            <p className="wellness-lead">Explore thoughtful guides for everyday routines, nourishment, movement, and rest. Start with what feels useful today.</p>
            <div className="wellness-hero-links">
              <a className="btn" href="#guide-library">Browse the guides <span aria-hidden="true">↓</span></a>
              <Link className="wellness-text-link" href="/#methods">Visit the fasting guide <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="wellness-photo">
            <Image
              src="/images/clock-water-fruit.jpg"
              alt="A clock, a glass of water, and fresh fruit arranged together"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 48vw"
            />
            <p className="wellness-photo-caption">Small, steady habits add up.</p>
          </div>
        </div>
      </section>

      <section className="wellness-library" id="guide-library">
        <div className="w">
          <div className="wellness-section-heading">
            <div>
              <p className="wellness-overline">A practical place to begin</p>
              <h2>Find your next small step.</h2>
            </div>
            <p>These pages are static guides for general information. They do not track progress, send reminders, or replace advice from a qualified professional.</p>
          </div>
          <div className="wellness-card-grid">
            {wellnessGuides.map((guide) => (
              <article className="wellness-card" key={guide.slug}>
                <p className="wellness-card-category">{guide.category}</p>
                <h3>{guide.cardTitle}</h3>
                <p>{guide.summary}</p>
                <Link href={guide.href} aria-label={`Read the ${guide.cardTitle} guide`}>
                  Read the guide <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wellness-note-band">
        <div className="w wellness-note-inner">
          <p className="wellness-overline">A note on care</p>
          <h2>Keep your own needs at the center.</h2>
          <p>Health needs are personal. If you have questions about medicines, fasting, food, fluids, or exercise, check with a qualified healthcare professional who understands your situation.</p>
          <Link className="wellness-outline-link" href="/medication-alarm">Medication routine guide <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </WellnessFrame>
  );
}

export function WellnessGuidePage({ slug }: { slug: WellnessSlug }) {
  const guide = wellnessGuides.find((item) => item.slug === slug);

  if (!guide) {
    return null;
  }

  const relatedGuides = wellnessGuides.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <WellnessFrame>
      <section className="guide-hero">
        <div className="w">
          <div className="guide-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/wellness">Wellness library</Link><span aria-hidden="true">/</span><span aria-current="page">{guide.cardTitle}</span>
          </div>
          <p className="wellness-eyebrow">{guide.category}</p>
          <h1>{guide.title}</h1>
          <p className="wellness-lead">{guide.intro}</p>
        </div>
      </section>

      <section className="guide-content-section">
        <div className="w guide-layout">
          <div className="guide-article">
            {guide.sections.map((section) => (
              <article className="guide-section" key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <aside className="guide-note" aria-labelledby="guide-note-title">
            <p className="wellness-overline">Keep in mind</p>
            <h2 id="guide-note-title">Your care is personal.</h2>
            <p>{guide.takeaway}</p>
            <Link href="/wellness">Back to all guides <span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </section>

      <section className="wellness-related">
        <div className="w">
          <div className="wellness-section-heading">
            <div>
              <p className="wellness-overline">Keep exploring</p>
              <h2>More ways to feel well.</h2>
            </div>
            <Link className="wellness-text-link" href="/wellness">See all guides <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="wellness-card-grid wellness-related-grid">
            {relatedGuides.map((item) => (
              <article className="wellness-card" key={item.slug}>
                <p className="wellness-card-category">{item.category}</p>
                <h3>{item.cardTitle}</h3>
                <p>{item.summary}</p>
                <Link href={item.href} aria-label={`Read the ${item.cardTitle} guide`}>
                  Read the guide <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </WellnessFrame>
  );
}
