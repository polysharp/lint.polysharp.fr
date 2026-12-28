import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
} from "fumadocs-ui/components/dialog/search";
import type { SharedProps } from "fumadocs-ui/contexts/search";
import { useStaticSearch } from "fumadocs-core/search/client";
import { TOKENIZER } from "#/lib/tokenizer";
import { create } from "zbsearch";

function initDB() {
  return create({
    schema: { _: "string" },
    components: { tokenizer: TOKENIZER },
  });
}

export function StaticSearchDialog(props: SharedProps) {
  const search = useStaticSearch({ initDB });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
