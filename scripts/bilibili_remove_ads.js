/**
 * 哔哩哔哩去广告响应体清洗脚本 (Loon)
 */
const url = $request.url || "";
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (url.includes("/splash/")) {
    if (obj.data) {
      if (Array.isArray(obj.data.list)) obj.data.list = [];
      if (Array.isArray(obj.data.show)) obj.data.show = [];
      if (obj.data.max_time !== undefined) obj.data.max_time = 0;
      if (obj.data.min_interval !== undefined) obj.data.min_interval = 31536000;
      if (obj.data.pull_interval !== undefined) obj.data.pull_interval = 31536000;
    }
  } else if (url.includes("/feed/index")) {
    if (obj.data && Array.isArray(obj.data.items)) {
      obj.data.items = obj.data.items.filter((item) => {
        if (!item) return false;
        if (item.ad_info || item.banner_item) return false;
        if (item.card_goto && String(item.card_goto).includes("ad")) return false;
        if (item.card_type === "cm_v2" || item.card_type === "cm_v1") return false;
        return true;
      });
    }
  }

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[bilibili_remove_ads] parse error: " + err);
}

$done({ body });
