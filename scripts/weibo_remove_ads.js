/**
 * 微博去广告响应体清洗脚本 (Loon)
 */
const url = $request.url || "";
let body = $response.body;
if (!body) {
  $done({});
}

function isAdStatus(item) {
  if (!item || typeof item !== "object") return false;
  if (item.mblogtypename === "广告" || item.is_ad === 1) return true;
  if (item.promotion && item.promotion.type) return true;
  if (item.ad_state === 1) return true;
  return false;
}

try {
  const obj = JSON.parse(body);

  if (Array.isArray(obj.statuses)) {
    obj.statuses = obj.statuses.filter((s) => !isAdStatus(s));
  }
  if (Array.isArray(obj.advertises)) {
    obj.advertises = [];
  }
  if (Array.isArray(obj.ad)) {
    obj.ad = [];
  }
  if (Array.isArray(obj.cards)) {
    obj.cards = obj.cards.filter((card) => {
      if (!card) return false;
      if (card.card_type === 9 && isAdStatus(card.mblog)) return false;
      if (card.itemid && String(card.itemid).includes("ad_")) return false;
      return true;
    });
  }
  if (url.includes("build_comments") && Array.isArray(obj.datas)) {
    obj.datas = obj.datas.filter(
      (d) => d && d.type !== 1 && !(d.data && d.data.adType)
    );
  }

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[weibo_remove_ads] parse error: " + err);
}

$done({ body });
