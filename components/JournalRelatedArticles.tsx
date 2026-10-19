import Link from "next/link";

type RelatedArticle = {
  category: string;
  title: string;
  href: string;
};

export function JournalRelatedArticles({ articles }: { articles: RelatedArticle[] }) {
  return (
    <aside className="mt-14 border-t border-[#e3e1ff] pt-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7568e8]">Читайте также</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.href}
            href={article.href}
            className="group rounded-3xl border border-[#e3e1ff] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#b9a7ff]"
          >
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#7568e8]">{article.category}</p>
            <p className="mt-3 text-lg font-semibold leading-tight tracking-[-0.025em] text-[#15131e]">{article.title}</p>
            <p className="mt-4 text-sm font-semibold text-[#5e52ce]">Читать →</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
