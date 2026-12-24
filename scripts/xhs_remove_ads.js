/**
 * 小红书去广告响应体清洗脚本 (Loon)
 */
const url = $request.url || "";
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (url.includes("splash_config")) {
    if (obj.data && Array.isArray(obj.data.ads_groups)) {
      obj.data.ads_groups = [];
    }
    if (obj.data && Array.isArray(obj.data.splashes)) {
      obj.data.splashes = [];
    }
  } else if (url.includes("homefeed")) {
    if (Array.isArray(obj.data)) {
      obj.data = obj.data.filter(
        (item) => item && !item.is_ads && !item.ads_info && item.model_type !== "ads"
      );
    }
  } else if (url.includes("search/notes")) {
    if (obj.data && Array.isArray(obj.data.items)) {
      obj.data.items = obj.data.items.filter(
        (item) => item && !item.ads && item.model_type !== "ads"
      );
    }
  }

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[xhs_remove_ads] parse error: " + err);
}

$done({ body });
