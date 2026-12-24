/**
 * 拼多多去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  for (const key of ["splash_list", "splashes", "ads", "popup_list", "floating_window"]) {
    if (Array.isArray(obj[key])) obj[key] = [];
    else if (obj[key] && typeof obj[key] === "object") delete obj[key];
  }
  if (obj.result && typeof obj.result === "object") {
    for (const key of ["splash_list", "splashes", "ads", "popup_list"]) {
      if (Array.isArray(obj.result[key])) obj.result[key] = [];
    }
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[pdd_remove_ads] parse error: " + err);
}

$done({ body });
