/**
 * 小熊油耗去广告响应体清洗脚本 (Loon)
 * 清空 /api/zytg.php 返回的首页中间横幅轮播广告、抖音商城与优惠券推广入口。
 */
const body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);

  if (obj.channel_cspt_banner_1) {
    if (Array.isArray(obj.channel_cspt_banner_1.carousel_items)) {
      obj.channel_cspt_banner_1.carousel_items = [];
    } else {
      delete obj.channel_cspt_banner_1;
    }
  }

  if (obj.my_entries) {
    if (obj.my_entries.douyin_shop) {
      obj.my_entries.douyin_shop.show = false;
    }
    if (obj.my_entries.coupons) {
      obj.my_entries.coupons.show = false;
    }
  }

  $done({ body: JSON.stringify(obj) });
} catch (err) {
  console.log("[xiaoxiong_remove_ads] parse error: " + err);
  $done({});
}
