import { Toaster } from "sonner";
import { Link } from "@/i18n/navigation";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Cursor } from "./Cursor";
import { ScrollProgress } from "./ScrollProgress";
import { ChatWidget } from "./ChatWidget";
import { breadcrumbJsonLd, type BreadcrumbItem, type SeoLocale } from "@/lib/seo";

type SubpageShellProps = {
  locale: SeoLocale;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
};

export function SubpageShell({ locale, breadcrumbs, children }: SubpageShellProps) {
  const jsonLd = breadcrumbJsonLd(locale, breadcrumbs);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Cursor />
      <Nav />

      <div className="mx-auto max-w-[1400px] px-6 pt-28 md:px-10 md:pt-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.href} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {isLast ? (
                    <span className="text-foreground" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="transition hover:text-primary">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <main>{children}</main>

      <Footer />
      <ChatWidget />
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}
