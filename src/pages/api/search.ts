import { source } from "#/lib/source";
import { TOKENIZER } from "#/lib/tokenizer";
import type { APIRoute } from "astro";
import { createFromSource } from "fumadocs-core/search/server";

const server = createFromSource(source, { tokenizer: TOKENIZER });

export const GET: APIRoute = () => server.staticGET();
