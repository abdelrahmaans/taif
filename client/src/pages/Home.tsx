import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  ChevronDown,
  Menu,
  Medal,
  NotebookPen,
  PackageCheck,
  PenLine,
  Sparkles,
  X,
} from "lucide-react";

type Category = "الكل" | "Notebooks" | "Medallions";

type Product = {
  number: string;
  title: string;
  category: Exclude<Category, "الكل">;
  image: string;
  description: string;
  tint: string;
};

const products: Product[] = [
  {
    number: "01",
    title: "NoteBox",
    category: "Notebooks",
    image: "/images/product-01.svg",
    description: "مساحتك الخاصة للتدوين بحرية، من أول فكرة إلى آخر سطر.",
    tint: "sand",
  },
  {
    number: "02",
    title: "إنجازاتي",
    category: "Notebooks",
    image: "/images/product-02.svg",
    description: "صفحة للاحتفاء بما أنجزتِه وتسجيل ما تريدين تحقيقه.",
    tint: "paper",
  },
  {
    number: "03",
    title: "أفكاري",
    category: "Notebooks",
    image: "/images/product-03.svg",
    description: "مساحة لتفريغ الأفكار والتأمل والكتابة دون تقييد.",
    tint: "rose",
  },
  {
    number: "04",
    title: "توصيات طيف",
    category: "Notebooks",
    image: "/images/product-04.svg",
    description: "ترشيحات مرئية تساعد على ترتيب يومك والإلهام.",
    tint: "clay",
  },
];

const categories: Category[] = ["الكل", "Notebooks", "Medallions"];

function whatsappLink(message: string) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#top" aria-label="طيف — الصفحة الرئيسية">
      <img className="brand-logo" src="/images/taif-logo.png" alt="شعار طيف الأصلي" />
      <span className="brand-copy">
        <strong>دفاتر وميداليات</strong>
        <span>NOTEBOOKS & MEDALLIONS</span>
      </span>
    </a>
  );
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.77 9.77 0 0 0-8.4 14.76L2.25 22l5.38-1.41A9.77 9.77 0 1 0 12.04 2Zm0 17.77a8 8 0 0 1-4.08-1.12l-.29-.17-3.19.84.85-3.11-.19-.31a8.01 8.01 0 1 1 6.9 3.87Zm4.4-5.98c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.23-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.18-.7-.62-1.17-1.39-1.31-1.63-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.1 3.62.58.25 1.04.4 1.39.51.58.18 1.1.15 1.52.09.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("الكل");
  const [menuOpen, setMenuOpen] = useState(false);
  const shownProducts = products.filter(
    (product) => activeCategory === "الكل" || product.category === activeCategory,
  );
  const generalOrder = whatsappLink("مرحباً، أرغب في الاستفسار عن منتجات طيف.");

  return (
    <div className="site-shell" id="top" dir="rtl">
      <a className="skip-link" href="#main">انتقلي إلى المحتوى</a>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>مساحة هادئة لأفكارك، صُنعت بمحبة</span>
        <a href="#collection">اكتشفي المجموعة <ArrowLeft size={14} /></a>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="التنقل الرئيسي">
            <a href="#collection" onClick={() => setMenuOpen(false)}>المجموعة</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>حكاية طيف</a>
            <a href="#details" onClick={() => setMenuOpen(false)}>تفاصيلنا</a>
          </nav>
          <a className="header-cta" href={generalOrder} target="_blank" rel="noreferrer">
            تواصلي معنا <ArrowUpLeft size={16} />
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> ورق يحمل شيئًا منك</div>
            <h1 id="hero-title">أفكارك تستحقّ<br /><em>مساحتها.</em></h1>
            <p className="hero-intro">
              في طيف نصنع دفاتر وNoteBox لتكون أقرب إلى يومك؛ مساحة صغيرة لأفكار كبيرة،
              وتفاصيل تستحق أن تُكتب.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">تصفّحي المجموعة <ArrowLeft size={17} /></a>
              <a className="text-link" href="#story">تعرّفي على طيف <ArrowUpLeft size={16} /></a>
            </div>
            <div className="hero-note">
              <span className="note-star"><Sparkles size={17} /></span>
              <span>كل صفحة بداية،<br /><strong>وكل فكرة تستحق مساحة.</strong></span>
            </div>
          </div>

          <div className="hero-art" aria-label="تصميم من مجموعة طيف الورقية">
            <span className="art-orbit orbit-one" />
            <span className="art-orbit orbit-two" />
            <span className="art-sun" />
            <div className="hero-art-label"><span>مجموعة طيف</span><span>01 / 04</span></div>
            <div className="hero-product-shadow" />
            <img className="hero-product" src="/images/product-01.svg" alt="تصميم NoteBox من طيف" fetchPriority="high" />
            <div className="art-sticker"><span>لحظتك<br />على ورق</span><span className="sticker-spark">✳</span></div>
            <div className="art-caption"><span className="caption-dot" /> دفاتر من وحي يومك</div>
          </div>
          <a className="hero-scroll" href="#collection"><span>اكتشفي التفاصيل</span><ChevronDown size={15} /></a>
        </section>

        <section className="collection section-wrap" id="collection" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> أشياء نحبّ صنعها</div>
              <h2 id="collection-title">مساحات صغيرة،<br /><em>لأفكار كثيرة.</em></h2>
            </div>
            <p>اختاري القطعة الأقرب إليك، ودعي الكلمات تجد طريقها إلى الصفحة.</p>
          </div>

          <div className="collection-toolbar">
            <span className="collection-label">المجموعة <span className="collection-count">0{shownProducts.length}</span></span>
            <div className="category-tabs" role="group" aria-label="تصفية المنتجات حسب الفئة">
              {categories.map((category) => (
                <button
                  className={activeCategory === category ? "category-tab active" : "category-tab"}
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {shownProducts.length > 0 ? (
            <div className="product-grid" aria-live="polite">
              {shownProducts.map((product) => (
                <article className={`product-card tint-${product.tint}`} key={product.number}>
                  <a
                    className="product-image-wrap"
                    href={whatsappLink(`مرحباً، أرغب في الاستفسار عن ${product.title} من مجموعة طيف.`)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`استفسري عن ${product.title} عبر واتساب`}
                  >
                    <span className="product-index">{product.number}</span>
                    <img src={product.image} alt={`تصميم ${product.title} من مجموعة طيف`} loading="lazy" />
                    <span className="product-arrow"><ArrowUpLeft size={18} /></span>
                  </a>
                  <div className="product-meta"><span>{product.category}</span><span>طيف — 2026</span></div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-category" aria-live="polite">
              <div className="medallion-placeholder" aria-hidden="true"><Medal size={32} strokeWidth={1.2} /></div>
              <div className="empty-copy">
                <span className="empty-kicker">MEDALLIONS · قريبًا</span>
                <h3>مساحة جديدة قيد التحضير</h3>
                <p>ستجدين هنا الميداليات وتصاميمها الأولى. تواصلي معنا للاستفسار عن الفئة.</p>
              </div>
              <a className="empty-link" href={whatsappLink("مرحباً، أود معرفة المزيد عن Medallions من طيف.")} target="_blank" rel="noreferrer">
                استفسري عن Medallions <ArrowUpLeft size={16} />
              </a>
            </div>
          )}
          <div className="collection-footnote"><span>✳</span> الأسعار والتفاصيل متاحة عند الاستفسار عن القطعة.</div>
        </section>

        <section className="story" id="story" aria-labelledby="story-title">
          <div className="story-inner section-wrap">
            <div className="story-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> الفكرة وراء طيف</div>
              <h2 id="story-title">بعض الأفكار<br />لا يكفيها <em>داخلنا.</em></h2>
              <p>نؤمن أن الكتابة تمنح أفكارنا شكلًا، وتمنح أيامنا لحظات من الهدوء. لهذا نصنع مساحات ورقية ترافقك — من أول خاطر إلى آخر سطر.</p>
              <a className="story-link" href="#details">تفاصيل أكثر عنّا <ArrowLeft size={17} /></a>
            </div>
            <div className="story-composition" aria-hidden="true">
              <div className="story-circle circle-back" />
              <div className="story-paper paper-one"><span>مساحة<br />لما تفكرين به.</span><span className="paper-mark">ط</span></div>
              <div className="story-paper paper-two"><span>make room<br />for your thoughts</span><div className="paper-lines" /></div>
              <div className="story-stamp">TAIF<br /><small>STUDIO</small></div>
              <span className="story-flower">✳</span>
            </div>
          </div>
          <div className="story-bottom section-wrap"><span>01 — 03</span><span>اصنعي وقتًا لنفسك</span><span>طيف، ٢٠٢٦</span></div>
        </section>

        <section className="details section-wrap" id="details" aria-labelledby="details-title">
          <div className="details-heading">
            <div className="eyebrow"><span className="eyebrow-line" /> من الفكرة إلى الصفحة</div>
            <h2 id="details-title">لكل فكرة، <em>مكان.</em></h2>
          </div>
          <div className="details-grid">
            <article className="detail-item">
              <span className="detail-number">01</span>
              <span className="detail-icon"><PackageCheck size={21} /></span>
              <h3>اختاري مساحتك</h3>
              <p>NoteBox أو دفتر أو تفصيل ورقي آخر — ابدئي بما يشبه يومك.</p>
            </article>
            <article className="detail-item">
              <span className="detail-number">02</span>
              <span className="detail-icon"><PenLine size={21} /></span>
              <h3>اسألي عن التفاصيل</h3>
              <p>نتحدث معك عن التصميم والتوفّر والسعر عبر رسالة مباشرة.</p>
            </article>
            <article className="detail-item">
              <span className="detail-number">03</span>
              <span className="detail-icon"><NotebookPen size={21} /></span>
              <h3>امنحي الفكرة صفحة</h3>
              <p>تبدأ الحكاية حين تجد كلماتك مكانًا على الورق.</p>
            </article>
          </div>
        </section>

        <section className="contact-band section-wrap" aria-labelledby="contact-title">
          <div className="contact-decoration" aria-hidden="true">✳</div>
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> بابنا مفتوح</div>
            <h2 id="contact-title">وجدتِ ما يشبهك؟<br /><em>لنبدأ من هنا.</em></h2>
          </div>
          <a className="button button-cream" href={generalOrder} target="_blank" rel="noreferrer">
            اسألي عن المجموعة <WhatsAppGlyph />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand-block">
            <BrandMark light />
            <p>دفاتر وNoteBox لأفكارٍ تبحث عن مكان.</p>
          </div>
          <div className="footer-links">
            <a href="#collection">المجموعة</a>
            <a href="#story">حكاية طيف</a>
            <a href="#details">كيف نعمل</a>
          </div>
          <a className="footer-contact" href={generalOrder} target="_blank" rel="noreferrer">
            <span>للاستفسار والطلب</span><strong>اكتبي لنا على واتساب <ArrowUpLeft size={15} /></strong>
          </a>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© 2026 طيف — جميع الحقوق محفوظة</span>
          <span className="footer-note">صُنعت لتكون قريبة منك <span>✳</span></span>
          <a href="#top">إلى الأعلى ↑</a>
        </div>
      </footer>

      <a className="floating-contact" href={generalOrder} target="_blank" rel="noreferrer" aria-label="تواصلي معنا عبر واتساب">
        <WhatsAppGlyph /><span>تواصلي معنا</span>
      </a>
    </div>
  );
}
