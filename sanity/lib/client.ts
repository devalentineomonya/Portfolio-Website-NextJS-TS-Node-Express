import { apiVersion, dataset, projectId } from "../env";

export const client = {
  async fetch<T = unknown>(
    query: string,
    params?: Record<string, unknown>,
  ): Promise<T> {
    const version = apiVersion.startsWith("v") ? apiVersion : `v${apiVersion}`;
    const url = new URL(
      `https://${projectId}.api.sanity.io/${version}/data/query/${dataset}`,
    );
    url.searchParams.set("query", query);
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        url.searchParams.set(`$${key}`, JSON.stringify(value));
      }
    }
    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`Sanity query failed (${res.status}): ${await res.text()}`);
    }
    const json = (await res.json()) as { result: T };
    return json.result;
  },
};
