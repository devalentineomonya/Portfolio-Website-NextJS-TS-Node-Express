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

    if (url.hostname === APEX_HOST) {
      url.protocol = "https:";
      url.hostname = WWW_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    if (response.ok && !response.headers.has("content-type")) {
      let contentType: string | null = null;
      if (url.pathname.endsWith("/opengraph-image")) {
        contentType = "image/png";
      } else if (url.pathname === "/me" || url.pathname === "/search") {
        contentType = "application/json; charset=utf-8";
      }
      if (contentType) {
        const headers = new Headers(response.headers);
        headers.set("content-type", contentType);
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      }
    }

    return response;
  },
};

export default worker;
