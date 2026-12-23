interface AssetsFetcher {
  fetch(request: Request | string): Promise<Response>;
}

interface Env {
  ASSETS: AssetsFetcher;
}

const APEX_HOST = "devalentine.com";
const WWW_HOST = "www.devalentine.com";

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Redirect apex domain to www (main); branch previews (<branch>.devalentine.com) serve directly.
    if (url.hostname === APEX_HOST) {
      url.protocol = "https:";
      url.hostname = WWW_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    // Next.js static export emits extensionless `opengraph-image` PNG files,
    // so ensure social crawlers receive the proper Content-Type header.
    if (
      response.ok &&
      url.pathname.endsWith("/opengraph-image") &&
      !response.headers.has("content-type")
    ) {
      const headers = new Headers(response.headers);
      headers.set("content-type", "image/png");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};

export default worker;
