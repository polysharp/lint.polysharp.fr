import { stemmer } from "@zbsearch/stemmers/french";

/** The server index and the browser search must split words the same way */
export const TOKENIZER = {
  language: "french",
  stemming: true,
  stemmer,
};
