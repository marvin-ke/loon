/**
 * 米家去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  if (obj.result && typeof obj.result === "object") {
    for (const key of ["splash", "ads", "banners", "popups"]) {
      if (Array.isArray(obj.result[key])) obj.result[key] = [];
    }
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[mijia_remove_ads] parse error: " + err);
}

$done({ body });
