/**
 * 快手去广告响应体清洗脚本 (Loon)
 */
const url = $request.url || "";
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  if (url.includes("/splash")) {
    if (Array.isArray(obj.splash)) obj.splash = [];
    if (Array.isArray(obj.ads)) obj.ads = [];
  } else if (Array.isArray(obj.feeds)) {
    obj.feeds = obj.feeds.filter(
      (item) => item && !item.ad && !item.isAd && !(item.ext_params && item.ext_params.ad)
    );
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[kuaishou_remove_ads] parse error: " + err);
}

$done({ body });
