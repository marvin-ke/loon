/**
 * 知乎去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (Array.isArray(obj.data)) {
    obj.data = obj.data.filter((item) => {
      if (!item) return false;
      if (item.type === "feed_advert" || item.adjson || item.ad) return false;
      if (item.card_type === "slot_event_card") return false;
      if (item.extra && item.extra.type === "ad") return false;
      return true;
    });
  }
  if (obj.ad_info) delete obj.ad_info;
  if (Array.isArray(obj.ad_list)) obj.ad_list = [];

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[zhihu_remove_ads] parse error: " + err);
}

$done({ body });
