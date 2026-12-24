/**
 * 1号会员店去广告响应体清洗脚本 (Loon)
 * 覆盖京东系共用接口及 1 号会员店专属开屏/弹窗/浮层字段，保留正常购物与会员功能。
 */
const url = $request.url || "";
let body = $response.body;

if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (url.includes("functionId=start")) {
    if (Array.isArray(obj.images)) obj.images = [];
    if (obj.showTimes !== undefined) obj.showTimes = 0;
    if (obj.showTimesDaily !== undefined) obj.showTimesDaily = 0;
    if (obj.maxShowTimes !== undefined) obj.maxShowTimes = 0;
    if (obj.countdown !== undefined) obj.countdown = 0;
    if (obj.startAd) delete obj.startAd;
    if (obj.splash) delete obj.splash;
    if (obj.data) {
      if (Array.isArray(obj.data.images)) obj.data.images = [];
      if (Array.isArray(obj.data.ads)) obj.data.ads = [];
      if (obj.data.showTimes !== undefined) obj.data.showTimes = 0;
      if (obj.data.showTimesDaily !== undefined) obj.data.showTimesDaily = 0;
      if (obj.data.countdown !== undefined) obj.data.countdown = 0;
      if (obj.data.launchAd) delete obj.data.launchAd;
    }
  } else if (url.includes("functionId=welcomeHome")) {
    if (obj.webViewFloorList) obj.webViewFloorList = [];
    if (Array.isArray(obj.floorList)) {
      const blockedTypes = new Set([
        "float",
        "photoBuy",
        "ruleFloat",
        "topRotate",
        "tabBarAtmosphere",
        "searchBoxAtmosphere",
      ]);
      obj.floorList = obj.floorList.filter(
        (floor) => floor && !blockedTypes.has(floor.type)
      );
    }
    if (obj.topBgImgBig) delete obj.topBgImgBig;
    if (obj.topBgImg) delete obj.topBgImg;
  } else if (url.includes("functionId=getTabHomeInfo")) {
    if (obj.result) {
      if (obj.result.tabBar) delete obj.result.tabBar;
      if (Array.isArray(obj.result.iconList)) {
        obj.result.iconList.forEach((item) => {
          if (item && item.bubble) delete item.bubble;
        });
      }
    }
  } else if (url.includes("functionId=personinfoBusiness")) {
    if (Array.isArray(obj.floors)) {
      const blockedIds = new Set([
        "newUserBanner",
        "orderReminder",
        "gameBanner",
        "activityBanner",
      ]);
      obj.floors = obj.floors.filter(
        (f) => f && !blockedIds.has(f.mId) && !blockedIds.has(f.refId)
      );
    }
  } else if (
    url.includes("functionId=myOrderInfo") ||
    url.includes("functionId=orderTrackBusiness") ||
    url.includes("functionId=deliverLayer")
  ) {
    if (obj.banner) delete obj.banner;
    if (obj.adInfo) delete obj.adInfo;
    if (obj.floatLayer) delete obj.floatLayer;
    if (Array.isArray(obj.banners)) obj.banners = [];
  } else if (url.includes("functionId=uniformRecommend")) {
    if (Array.isArray(obj.wareInfoList)) {
      obj.wareInfoList = obj.wareInfoList.filter(
        (item) => item && !item.sourceValue?.includes("ad") && !item.isAd
      );
    }
  } else if (/functionId=yhd/i.test(url)) {
    // 1号会员店专属接口通用广告字段清理
    for (const key of ["launchAd", "splash", "popup", "popups", "floatLayer", "adInfo"]) {
      if (obj[key]) delete obj[key];
      if (obj.data && obj.data[key]) delete obj.data[key];
      if (obj.result && obj.result[key]) delete obj.result[key];
    }
    if (obj.data && Array.isArray(obj.data.ads)) obj.data.ads = [];
    if (obj.result && Array.isArray(obj.result.ads)) obj.result.ads = [];
  }

  body = JSON.stringify(obj);
} catch (err) {
  console.log("[yhd_remove_ads] parse error: " + err);
}

$done({ body });
