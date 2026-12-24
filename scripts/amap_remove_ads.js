/**
 * 高德地图去广告响应体清洗脚本 (Loon)
 */
const url = $request.url || "";
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (url.includes("splash_screen")) {
    if (obj.data && obj.data.ad) obj.data.ad = [];
    if (obj.data && Array.isArray(obj.data.list)) obj.data.list = [];
  } else if (url.includes("card-service-plan-home")) {
    if (obj.data && Array.isArray(obj.data.cardList)) {
      obj.data.cardList = obj.data.cardList.filter(
        (c) => c && c.dataType !== "AdCard" && !String(c.cardType || "").includes("Ad")
      );
    }
  } else if (url.includes("nodefaasv")) {
    if (obj.data && Array.isArray(obj.data.cardList)) {
      const blocked = new Set(["ActivityCard", "BannerCard", "AdCard"]);
      obj.data.cardList = obj.data.cardList.filter(
        (c) => c && !blocked.has(c.dataType)
      );
    }
  }

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[amap_remove_ads] parse error: " + err);
}

$done({ body });
