import { usePathname } from "fumadocs-core/framework";
import Link from "fumadocs-core/link";
import type { Item } from "fumadocs-core/page-tree";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "fumadocs-ui/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

interface SidebarSectionProps {
  name: ReactNode;
  icon?: ReactNode;
  items: Item[];
}

export function SidebarSection({ name, icon, items }: SidebarSectionProps) {
  const pathname = usePathname();

  return (
    <Collapsible defaultOpen className="border-b">
      <CollapsibleTrigger className="group text-fd-foreground/80 hover:bg-fd-accent/50 hover:text-fd-foreground flex w-full items-center gap-2 px-4 py-2.5 text-start text-sm font-medium tracking-wide transition-colors [&_svg]:size-4 [&_svg]:shrink-0">
        {icon}
        <span className="flex-1">{name}</span>
        <ChevronDown className="text-fd-muted-foreground transition-transform group-data-panel-open:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col pb-2">
          {items.map((item) => (
            <Link
              key={item.url}
              href={item.url}
              data-active={pathname === item.url}
              aria-current={pathname === item.url ? "page" : undefined}
              className="text-fd-muted-foreground hover:bg-fd-accent/50 hover:text-fd-foreground data-[active=true]:bg-fd-accent data-[active=true]:text-fd-foreground flex items-center gap-2.5 px-4 py-1 text-sm transition-colors [&_svg]:mx-px [&_svg]:size-3.5 [&_svg]:shrink-0"
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
