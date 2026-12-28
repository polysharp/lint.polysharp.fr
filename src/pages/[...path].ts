import { docsLlms } from "#/lib/source";
import type { APIRoute, GetStaticPaths } from "astro";

/** Text versions for AI tools: `/llms.txt`, `/llms-full.txt` and `.md` pages */
export const getStaticPaths = (async () => {
  const files = await docsLlms.files();

  return files.map((path) => ({ params: { path: decodeURI(path.slice(1)) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const response = await docsLlms.serve(`/${params.path}`);

  return response ?? new Response(null, { status: 404 });
};
