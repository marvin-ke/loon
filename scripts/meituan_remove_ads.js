/**
 * 美团去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  if (Array.isArray(obj.data)) {
    obj.data = [];
  } else if (obj.data && typeof obj.data === "object") {
    for (const key of ["ads", "splashes", "launch", "popup", "popups", "list"]) {
      if (Array.isArray(obj.data[key])) obj.data[key] = [];
    }
    if (obj.data.countdown !== undefined) obj.data.countdown = 0;
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[meituan_remove_ads] parse error: " + err);
}

$done({ body });
