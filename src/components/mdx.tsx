import { Card } from "#/components/card";
import { DocsBody } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";

/** Components available in every MDX page, `wrapper` adds the prose styles */
export default {
  ...defaultMdxComponents,
  Card,
  wrapper: DocsBody,
};
