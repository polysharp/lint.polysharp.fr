import { SectionTabs } from "#/components/section-tabs";
import { SidebarSection } from "#/components/sidebar-section";
import { ThemeToggle } from "#/components/theme-toggle";
import { getSidebarSections } from "#/lib/sidebar-sections";
import {
  SidebarDrawerContent,
  SidebarDrawerOverlay,
} from "fumadocs-ui/components/sidebar/base";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import { SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";
import { Search, X } from "lucide-react";

export function Sidebar() {
  return (
    <>
      <div className="md:layout:[--fd-sidebar-width:--spacing(75)] sticky top-(--fd-docs-row-1) z-20 h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] [grid-area:sidebar] max-md:hidden">
        <aside className="bg-fd-background flex size-full flex-col border-e">
          <SearchRow />
          <SidebarSections />
          <SidebarFooter />
        </aside>
      </div>

      <SidebarDrawerOverlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs" />
      <SidebarDrawerContent className="bg-fd-background fixed inset-y-0 inset-e-0 z-40 flex w-[85%] max-w-95 flex-col border-s">
        <div className="flex border-b">
          <SectionTabs className="flex-1" />
          <SidebarTrigger
            aria-label="Fermer le menu"
            className="inline-flex size-11 items-center justify-center"
          >
            <X className="size-4" />
          </SidebarTrigger>
        </div>
        <SidebarSections />
        <SidebarFooter />
      </SidebarDrawerContent>
    </>
  );
}

function SearchRow() {
  const { setOpenSearch, hotKey } = useSearchContext();

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="text-fd-muted-foreground hover:bg-fd-accent/50 hover:text-fd-foreground flex items-center gap-2 border-b px-4 py-2 text-sm transition-colors"
    >
      <Search className="size-3.5" />
      <span className="flex-1 text-start">Rechercher</span>
      <kbd className="flex gap-1 border px-1.5 py-0.5 font-mono text-[0.6875rem]">
        {hotKey.map((key, index) => (
          <span key={index}>{key.display}</span>
        ))}
      </kbd>
    </button>
  );
}

function SidebarSections() {
  const { root } = useTreeContext();

  return (
    <nav aria-label="Pages" className="flex-1 overflow-y-auto">
      {getSidebarSections(root.children).map((section) => (
        <SidebarSection key={section.id} {...section} />
      ))}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="flex items-center justify-between border-t px-2 py-1.5">
      <a
        href="https://polysharp.fr"
        className="text-fd-muted-foreground hover:text-fd-foreground px-2 font-mono text-xs transition-colors"
      >
        polysharp.fr
      </a>
      <ThemeToggle />
    </div>
  );
}
