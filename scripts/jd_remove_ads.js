/**
 * 京东去广告响应体清洗脚本 (Loon)
 * 仅移除开屏、弹窗、浮层及明确推广模块，保留正常购物/搜索/购物车/订单功能。
 * 兼容 functionId 在 URL query 或 POST Body 中的两种传参方式。
 */
const url = $request.url || "";
const reqBody = $request.body || "";
let body = $response.body;

if (!body) {
  $done({});
}

function hasFunctionId(name) {
  const re = new RegExp(`(?:^|[?&])functionId=${name}(?:&|$)`);
  return re.test(url) || re.test(reqBody);
}

const isTarget =
  hasFunctionId("start") ||
  hasFunctionId("welcomeHome") ||
  hasFunctionId("getTabHomeInfo") ||
  hasFunctionId("personinfoBusiness") ||
  hasFunctionId("myOrderInfo") ||
  hasFunctionId("deliverLayer") ||
  hasFunctionId("orderTrackBusiness") ||
  hasFunctionId("uniformRecommend") ||
  body.includes('"showTimesDaily"') ||
  body.includes('"launchAd"');

if (!isTarget) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (hasFunctionId("start") || obj.showTimesDaily !== undefined || (obj.data && obj.data.launchAd)) {
    // 开屏广告：清空图片、广告列表与展示次数/倒计时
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
  } else if (hasFunctionId("welcomeHome")) {
    // 首页弹窗、浮层、开屏活动与部分广告楼层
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
  } else if (hasFunctionId("getTabHomeInfo")) {
    // 底部导航栏活动角标/皮肤氛围
    if (obj.result) {
      if (obj.result.tabBar) delete obj.result.tabBar;
      if (obj.result.iconList && Array.isArray(obj.result.iconList)) {
        obj.result.iconList.forEach((item) => {
          if (item && item.bubble) delete item.bubble;
        });
      }
    }
  } else if (hasFunctionId("personinfoBusiness")) {
    // 我的页面推广横幅/弹窗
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
    hasFunctionId("myOrderInfo") ||
    hasFunctionId("orderTrackBusiness") ||
    hasFunctionId("deliverLayer")
  ) {
    // 订单/物流页推广Banner与浮层
    if (obj.banner) delete obj.banner;
    if (obj.adInfo) delete obj.adInfo;
    if (obj.floatLayer) delete obj.floatLayer;
    if (Array.isArray(obj.banners)) obj.banners = [];
  } else if (hasFunctionId("uniformRecommend")) {
    // 为你推荐流：过滤带广告标记的商品卡片
    if (Array.isArray(obj.wareInfoList)) {
      obj.wareInfoList = obj.wareInfoList.filter(
        (item) => item && !item.sourceValue?.includes("ad") && !item.isAd
      );
    }
  }

  body = JSON.stringify(obj);
  $done({ body });
} catch (err) {
  console.log("[jd_remove_ads] parse error: " + err);
  $done({});
}
