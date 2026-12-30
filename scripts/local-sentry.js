// STAND-IN for the Sentry service: prints what the SDK would have sent
const http = require("http");
const zlib = require("zlib");

http.createServer((req, res) => {
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    let body = Buffer.concat(chunks);
    if (req.headers["content-encoding"] === "gzip") body = zlib.gunzipSync(body);
    for (const line of body.toString().split("\n")) {
      if (!line.includes('"exception"')) continue;
      const e = JSON.parse(line);
      const x = e.exception.values.at(-1);
      console.log(`EVENT  ${x.type}: ${x.value}`);
      console.log(`  project ${req.url.split("/")[2]} · release ${e.release} · ${e.environment}`);
      if (e.request?.url) console.log(`  url ${e.request.url}`);
      if (e.request?.headers) console.log(`  authorization header sent: ${"authorization" in e.request.headers}`);
    }
    res.writeHead(200, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" });
    res.end("{}");
  });
}).listen(9000, () => console.log("local Sentry stand-in on :9000"));
