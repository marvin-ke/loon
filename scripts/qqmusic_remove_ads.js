/**
 * QQ音乐去广告响应体清洗脚本 (Loon)
 */
let body = $response.body;
if (!body) {
  $done({});
}

try {
  const obj = JSON.parse(body);
  for (const key of ["splash", "ads", "ad_list", "focus", "banner"]) {
    if (Array.isArray(obj[key])) obj[key] = [];
  }
  if (obj.data && typeof obj.data === "object") {
    for (const key of ["splash", "ads", "ad_list", "list"]) {
      if (Array.isArray(obj.data[key])) obj.data[key] = [];
    }
  }
  body = JSON.stringify(obj);
} catch (err) {
  console.log("[qqmusic_remove_ads] parse error: " + err);
}

$done({ body });
