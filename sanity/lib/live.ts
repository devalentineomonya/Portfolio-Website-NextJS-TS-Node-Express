import { client } from "./client";

export const defineQuery = <T extends string>(query: T): T => query;

export async function sanityFetch({
  query,
  params,
}: {
  query: string;
  params?: Record<string, unknown>;
}) {
  const data = await client.fetch(query, params ?? {});
  return { data };
}

export function SanityLive() {
  return null;
}
