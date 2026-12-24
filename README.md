# Loon Plugins

个人自用 Loon 去广告与增强插件仓库。

## 插件列表

| 插件 | 说明 | 订阅地址（GitHub Raw） | 订阅地址（jsDelivr CDN） |
| --- | --- | --- | --- |
| 京东商城去广告 | 去除开屏广告、首页弹窗/浮层、部分推荐与个人中心/订单页推广，屏蔽 HTTPDNS | `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_remove_ads.plugin` | `https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_remove_ads.plugin` |
| 1号会员店去广告 | 去除开屏广告、首页弹窗/浮层及京东系共用推广位，屏蔽 HTTPDNS | `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/yhd_remove_ads.plugin` | `https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/yhd_remove_ads.plugin` |

## 使用说明

1. 打开 **Loon** → **插件** → 右上角 **+** → 粘贴上方任意订阅地址安装。
2. 确保已开启 **MITM** 并安装信任 Loon 证书（否则无法清洗 `api.m.jd.com` 响应体内的广告字段）。
3. 如遇到某个页面出现异常或漏网广告，可开启 Loon 抓包将对应 `functionId` 与返回结构反馈后继续补充。
