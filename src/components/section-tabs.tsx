import { cn } from "cn";
import { usePathname } from "fumadocs-core/framework";
import Link from "fumadocs-core/link";
import { useDocsLayout } from "fumadocs-ui/layouts/docs";

/** One tab for the home page, then one per root folder of `content/docs` */
export function SectionTabs({ className }: { className?: string }) {
  const pathname = usePathname();
  const { props } = useDocsLayout();

  const tabs = [{ title: "Accueil", url: "/" }, ...props.tabs];

  function getIsActive(url: string) {
    if (url === "/") {
      return pathname === "/";
    }

    return pathname === url || pathname.startsWith(`${url}/`);
  }

  return (
    <nav aria-label="Sections" className={cn("flex", className)}>
      {tabs.map((tab) => (
        <Link
          key={tab.url}
          href={tab.url}
          data-active={getIsActive(tab.url)}
          aria-current={getIsActive(tab.url) ? "true" : undefined}
          className="text-fd-muted-foreground hover:text-fd-foreground data-[active=true]:border-b-fd-foreground data-[active=true]:text-fd-foreground -mb-px flex h-11 flex-1 items-center justify-center border-e border-b border-b-transparent px-4 font-mono text-xs uppercase transition-colors"
        >
          <span>{tab.title}</span>
        </Link>
      ))}
    </nav>
  );
}
