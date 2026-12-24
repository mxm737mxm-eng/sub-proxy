export default async (request) => {
  const url = new URL(request.url);
  const targetUrl = "https://hrz-key.site" + url.pathname + url.search;

  const headers = new Headers(request.headers);
  headers.set("Host", "hrz-key.site");
  headers.delete("x-forwarded-for");
  headers.delete("x-real-ip");
  headers.delete("x-nf-client-connection-ip");

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    redirect: "follow",
  });

  const newHeaders = new Headers(response.headers);
  newHeaders.set("Access-Control-Allow-Origin", "*");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
};

export const config = {
  path: "/*",
};
