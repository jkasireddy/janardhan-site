import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Professional Recognition &amp; Impact</title>
    <link rel="canonical" href="/recognition/">
    <meta http-equiv="refresh" content="0;url=/recognition/">
  </head>
  <body>
    <a href="/recognition/">Professional Recognition &amp; Impact</a>
  </body>
</html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
