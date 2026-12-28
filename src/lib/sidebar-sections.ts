import type { Item, Node } from "fumadocs-core/page-tree";
import type { ReactNode } from "react";

interface SidebarSectionData {
  id: string;
  name: ReactNode;
  icon?: ReactNode;
  items: Item[];
}

/** Groups the pages under the `---Name---` separator that precedes them */
export function getSidebarSections(nodes: Node[]) {
  const sections: SidebarSectionData[] = [];

  function addPage(page: Item) {
    if (sections.length === 0) {
      sections.push({ id: "pages", name: "Pages", items: [] });
    }

    sections[sections.length - 1].items.push(page);
  }

  for (const node of nodes) {
    if (node.type === "separator") {
      sections.push({
        id: `section-${sections.length}`,
        name: node.name,
        icon: node.icon,
        items: [],
      });
    }

    if (node.type === "page") {
      addPage(node);
    }

    if (node.type === "folder" && node.index) {
      addPage({ ...node.index, name: node.name, icon: node.icon });
    }
  }

  return sections;
}
