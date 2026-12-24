export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.searchParams.get("path") || "";
  url.searchParams.delete("path");
  const search = url.search ? url.search : "";
  const targetUrl = "https://hrz-key.site/" + path + search;

  const headers = { ...req.headers, host: "hrz-key.site" };
  delete headers["x-forwarded-for"];
  delete headers["x-real-ip"];
  delete headers["x-vercel-id"];

  const response = await fetch(targetUrl, {
    method: req.method,
    headers,
    redirect: "follow",
  });

  const body = await response.text();
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(response.status).send(body);
}
