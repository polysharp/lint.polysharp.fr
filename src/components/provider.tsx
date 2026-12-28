import { StaticSearchDialog } from "#/components/search";
import { translations } from "#/lib/i18n";
import { navigate } from "astro:transitions/client";
import { i18nProvider } from "fumadocs-ui/i18n";
import { RootProvider } from "fumadocs-ui/provider/astro";
import type { ReactNode } from "react";

export interface ProviderProps {
  /** `Astro.url.pathname`, static hosts may add a trailing slash */
  pathname: string;
  /** `Astro.params` */
  params: Record<string, string | undefined>;
  children?: ReactNode;
}

export function Provider({ pathname, params, children }: ProviderProps) {
  return (
    <RootProvider
      pathname={pathname.replace(/(.)\/$/, "$1")}
      params={params}
      navigate={navigate}
      i18n={i18nProvider(translations)}
      search={{ SearchDialog: StaticSearchDialog }}
    >
      {children}
    </RootProvider>
  );
}
