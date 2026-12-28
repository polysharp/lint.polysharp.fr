import { Provider, type ProviderProps } from "#/components/provider";
import { Sidebar } from "#/components/sidebar";
import { TopBar } from "#/components/top-bar";
import {
  type SerializedPageTree,
  useFumadocsLoader,
} from "fumadocs-core/source/client";
import type { TOCItemType } from "fumadocs-core/toc";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import {
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "fumadocs-ui/layouts/docs/slots/sidebar";

interface DocsProps extends ProviderProps {
  tree: SerializedPageTree;
  title: string;
  description?: string;
  toc: TOCItemType[];
  /** Text version of the page */
  markdownUrl: string;
}

const LAYOUT_SLOTS = {
  header: TopBar,
  sidebar: {
    provider: SidebarProvider,
    root: Sidebar,
    trigger: SidebarTrigger,
    useSidebar,
  },
};

const ACTION_CLASS_NAME =
  "border-0 bg-transparent font-mono text-[0.6875rem] font-normal uppercase text-fd-muted-foreground shadow-none hover:text-fd-foreground";

/** The React island of a page, its content is passed as children */
export function Docs({
  tree,
  title,
  description,
  toc,
  markdownUrl,
  children,
  ...props
}: DocsProps) {
  const data = useFumadocsLoader({ tree });

  return (
    <Provider {...props}>
      <DocsLayout
        tree={data.tree}
        slots={LAYOUT_SLOTS}
        sidebar={{ collapsible: false }}
        containerProps={{
          className:
            "mt-(--fd-banner-height) min-h-[calc(var(--fd-docs-height)-var(--fd-banner-height))] [--fd-layout-width:999rem]",
        }}
      >
        <DocsPage toc={toc} breadcrumb={{ enabled: false }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DocsTitle>{title}</DocsTitle>
            <div className="flex items-center max-sm:-ms-2">
              <MarkdownCopyButton
                markdownUrl={markdownUrl}
                className={ACTION_CLASS_NAME}
              />
              <ViewOptionsPopover
                markdownUrl={markdownUrl}
                className={ACTION_CLASS_NAME}
              />
            </div>
          </div>
          <DocsDescription className="-mt-2 mb-4">
            {description}
          </DocsDescription>
          {children}
        </DocsPage>
      </DocsLayout>
    </Provider>
  );
}
