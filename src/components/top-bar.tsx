import { Logo } from "#/components/logo";
import { SectionTabs } from "#/components/section-tabs";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";
import Link from "fumadocs-core/link";
import { Menu, Search } from "lucide-react";

export function TopBar() {
  const { setOpenSearch } = useSearchContext();

  return (
    <header className="bg-fd-background fixed inset-x-0 top-0 z-30 flex h-(--fd-banner-height) border-b">
      <Link
        href="/"
        aria-label="Accueil"
        className="flex items-center px-4 max-md:flex-1 md:w-75 md:shrink-0 md:border-e"
      >
        <Logo className="h-3.5" />
      </Link>
      <SectionTabs className="flex-1 *:max-w-52 max-md:hidden" />
      <div className="flex items-center md:hidden">
        <button
          type="button"
          aria-label="Rechercher"
          onClick={() => setOpenSearch(true)}
          className="inline-flex size-11 items-center justify-center border-s"
        >
          <Search className="size-4" />
        </button>
        <SidebarTrigger
          aria-label="Ouvrir le menu"
          className="inline-flex size-11 items-center justify-center border-s"
        >
          <Menu className="size-4" />
        </SidebarTrigger>
      </div>
    </header>
  );
}
