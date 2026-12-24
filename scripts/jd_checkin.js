/**
 * 京东每日签到 + 自动捕获 Cookie (Loon)
 * 1) http-request 触发：提取 Cookie 中的 pt_key 与 pt_pin 并持久化保存
 * 2) cron / 手动运行触发：请求 signBeanAct 签到并查询当前京豆余额
 */
const COOKIE_KEY = "JD_CHECKIN_COOKIE";
const UA =
  "jdapp;iPhone;12.3.4;;;M/5.0;hasUPPay/0;pushNoticeIsOpen/0;lang/zh_CN;hasOCPay/0;appBuild/169031;supportBestPay/0;jdSupportDarkMode/0;ef/1;Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148;supportJDSHWK/1;";

if (typeof $request !== "undefined") {
  captureCookie();
} else {
  runCheckin();
}

function captureCookie() {
  try {
    const headers = $request.headers || {};
    const rawCookie = headers.Cookie || headers.cookie || "";
    const ptKey = rawCookie.match(/pt_key=([^;]+)/);
    const ptPin = rawCookie.match(/pt_pin=([^;]+)/);
    if (ptKey && ptPin) {
      const nextCookie = `pt_key=${ptKey[1]};pt_pin=${ptPin[1]};`;
      const prevCookie = $persistentStore.read(COOKIE_KEY) || "";
      if (nextCookie !== prevCookie) {
        $persistentStore.write(nextCookie, COOKIE_KEY);
        const pinName = decodeURIComponent(ptPin[1]);
        $notification.post(
          "京东签到",
          `Cookie 获取成功 (${pinName})`,
          "已保存登录凭证，后续将自动执行每日签到"
        );
        console.log(`[jd_checkin] Cookie updated for ${pinName}`);
      }
    }
  } catch (err) {
    console.log("[jd_checkin] captureCookie error: " + err);
  }
  $done({});
}

function runCheckin() {
  const cookie = $persistentStore.read(COOKIE_KEY);
  if (!cookie) {
    $notification.post(
      "京东签到",
      "未检测到京东 Cookie",
      "请先打开京东 App 进入「领京豆」或「我的」页面一次以自动捕获 Cookie"
    );
    $done();
    return;
  }

  const signUrl =
    "https://api.m.jd.com/client.action?functionId=signBeanAct&body=%7B%22fp%22%3A%22-1%22%2C%22shshshfp%22%3A%22-1%22%2C%22shshshfpa%22%3A%22-1%22%2C%22referUrl%22%3A%22-1%22%2C%22userAgent%22%3A%22-1%22%2C%22jda%22%3A%22-1%22%2C%22rnVersion%22%3A%223.9%22%7D&appid=ld&client=apple&clientVersion=12.3.4";

  $httpClient.post(
    {
      url: signUrl,
      headers: {
        Cookie: cookie,
        "User-Agent": UA,
        Referer: "https://bean.m.jd.com/bean/signIndex.action",
      },
    },
    (err, resp, data) => {
      if (err) {
        $notification.post("京东签到", "请求失败", String(err));
        $done();
        return;
      }

      let signStatus = "签到结果未知";
      let needRelogin = false;
      try {
        const res = JSON.parse(data || "{}");
        if (res.code === "3") {
          signStatus = "Cookie 已过期，请重新打开京东更新";
          needRelogin = true;
        } else if (res.data && res.data.dailyAward) {
          const award = res.data.dailyAward;
          const beanCount =
            (award.beanAward && award.beanAward.beanCount) || "0";
          signStatus = `${award.title || "签到成功"}：+${beanCount} 京豆`;
        } else if (res.data && res.data.continuityAward) {
          const award = res.data.continuityAward;
          const beanCount =
            (award.beanAward && award.beanAward.beanCount) || "0";
          signStatus = `${award.title || "连签奖励"}：+${beanCount} 京豆`;
        } else if (res.data && res.data.status === "2") {
          signStatus = "今日已签到";
        } else {
          signStatus = res.errorMessage || res.msg || "已完成请求";
        }
      } catch (e) {
        signStatus = "响应解析失败: " + e;
      }

      if (needRelogin) {
        $notification.post("京东签到", "Cookie 已失效", signStatus);
        $done();
        return;
      }

      fetchBeanBalance(cookie, signStatus);
    }
  );
}

function fetchBeanBalance(cookie, signStatus) {
  $httpClient.get(
    {
      url: "https://me-api.jd.com/user_new/info/GetJDUserInfoUnion",
      headers: {
        Cookie: cookie,
        "User-Agent": UA,
        Referer: "https://home.m.jd.com/myJd/newhome.action",
      },
    },
    (err, resp, data) => {
      let detail = signStatus;
      let subtitle = "签到完成";
      if (!err && data) {
        try {
          const info = JSON.parse(data);
          if (info.retcode === "0" && info.data && info.data.userInfo) {
            const name =
              (info.data.userInfo.baseInfo &&
                info.data.userInfo.baseInfo.nickname) ||
              "";
            const bean =
              (info.data.assetInfo && info.data.assetInfo.beanNum) || "";
            if (name) subtitle = name;
            if (bean !== "") detail = `${signStatus}\n当前京豆：${bean}`;
          }
        } catch (e) {
          console.log("[jd_checkin] balance parse error: " + e);
        }
      }
      $notification.post("京东签到", subtitle, detail);
      $done();
    }
  );
}
