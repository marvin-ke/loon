/**
 * 淘宝开屏去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  if (obj.data) {
    if (obj.data.containers) {
      for (const k of Object.keys(obj.data.containers)) {
        if (k.includes("splash") && obj.data.containers[k]) {
          obj.data.containers[k].sections = [];
        }
      }
    }
    if (Array.isArray(obj.data.splash)) obj.data.splash = [];
    if (Array.isArray(obj.data.ads)) obj.data.ads = [];
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[taobao_remove_ads] parse error: " + err);
}

$done({ body });
