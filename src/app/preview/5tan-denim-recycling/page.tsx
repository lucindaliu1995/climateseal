import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { fiveTanDenimRecycling } from '@/data/5tan-denim-recycling';
import { extractToc, renderMarkdown } from '@/lib/article-markdown';
import { resolveLanguage } from '@/lib/language';

type PreviewPageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PreviewPageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveLanguage(lang);
  const isZh = language === 'zh';

  return {
    title: `${isZh ? '草稿预览' : 'Draft Preview'}: ${isZh ? fiveTanDenimRecycling.titleZh : fiveTanDenimRecycling.title}`,
    description: isZh ? fiveTanDenimRecycling.excerptZh : fiveTanDenimRecycling.excerpt,
    robots: { index: false, follow: false },
  };
}

export default async function FiveTanDenimRecyclingPreviewPage({ searchParams }: PreviewPageProps) {
  const { lang } = await searchParams;
  const language = resolveLanguage(lang);
  const isZh = language === 'zh';
  const articleLanguage = isZh ? 'zh' : 'en';
  const copy = fiveTanDenimRecycling.previewUi[articleLanguage];
  const title = isZh ? fiveTanDenimRecycling.titleZh : fiveTanDenimRecycling.title;
  const excerpt = isZh ? fiveTanDenimRecycling.excerptZh : fiveTanDenimRecycling.excerpt;
  const content = isZh ? fiveTanDenimRecycling.contentZh : fiveTanDenimRecycling.content;
  const body = content.trimStart().replace(/^#\s+.+\n+/, '');
  const toc = extractToc(body);

  return (
    <main className="min-h-screen bg-white pt-20 text-slate-900 sm:pt-24" lang={isZh ? 'zh-CN' : 'en'}>
      <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-900">
        {copy.draft}
      </div>

      <section className="px-4 pb-10 pt-10 sm:pb-12 sm:pt-14">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link href="/resources" className="text-sm text-emerald-700 underline underline-offset-4 hover:text-emerald-800">
              {copy.back}
            </Link>
            <nav aria-label="Language" className="inline-flex border border-slate-300 text-sm">
              <Link href="?lang=en" aria-current={!isZh ? 'page' : undefined} className={`px-3 py-2 ${!isZh ? 'bg-[#123f3d] text-white' : 'text-slate-700 hover:bg-slate-50'}`}>
                English
              </Link>
              <Link href="?lang=zh" aria-current={isZh ? 'page' : undefined} className={`border-l border-slate-300 px-3 py-2 ${isZh ? 'bg-[#123f3d] text-white' : 'text-slate-700 hover:bg-slate-50'}`}>
                中文
              </Link>
            </nav>
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#58716d]">{copy.category}</p>
          <h1 className="mb-6 max-w-4xl font-lora text-4xl font-semibold leading-tight text-[#123f3d] sm:text-5xl">
            {title}
          </h1>
          <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-600">{excerpt}</p>
          <div className="relative aspect-[1200/630] overflow-hidden bg-slate-100">
            <Image
              src={fiveTanDenimRecycling.coverImage}
              alt={fiveTanDenimRecycling.imageAlt}
              fill
              sizes="(min-width: 928px) 896px, calc(100vw - 32px)"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="px-4 pb-16">
        <div className="mx-auto max-w-4xl border-y border-slate-200 py-10 md:py-14">
          {toc.length > 0 && (
            <nav aria-label={copy.contents} className="mb-12 border-l-2 border-[#8eb4a7] bg-[#f6f9f7] px-6 py-6">
              <h2 className="mb-4 text-lg font-semibold text-slate-800">{copy.contents}</h2>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-sm leading-6 text-[#356d64] underline decoration-[#b8cec5] underline-offset-4 hover:text-[#174d47]">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="mx-auto max-w-[760px]" dangerouslySetInnerHTML={{ __html: renderMarkdown(body, { editorialFormatting: true }) }} />
        </div>
      </section>
    </main>
  );
}
