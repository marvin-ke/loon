# Loon Plugins

个人自用 Loon 去广告与增强插件仓库。

## 插件列表

| 插件 | 说明 | 一键导入 Loon（推荐） | 原始订阅地址 |
| --- | --- | --- | --- |
| 京东商城去广告 | 去除开屏广告、首页弹窗/浮层、部分推荐与个人中心/订单页推广，屏蔽 HTTPDNS | [点击导入（Raw）](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_remove_ads.plugin) / [点击导入（CDN）](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_remove_ads.plugin) | `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_remove_ads.plugin` |
| 1号会员店去广告 | 去除开屏广告、首页弹窗/浮层及京东系共用推广位，屏蔽 HTTPDNS | [点击导入（Raw）](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/yhd_remove_ads.plugin) / [点击导入（CDN）](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/yhd_remove_ads.plugin) | `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/yhd_remove_ads.plugin` |
| 京东每日签到 | 自动捕获京东 Cookie，每天 08:15 自动签到领京豆并推送通知 | [点击导入（Raw）](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_checkin.plugin) / [点击导入（CDN）](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_checkin.plugin) | `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_checkin.plugin` |

## 使用说明

1. 在 iPhone/iPad 上直接点击上方 **一键导入 Loon** 链接，即可自动跳转至 Loon 安装界面。
2. 确保已开启 **MITM** 并安装信任 Loon 证书（否则无法清洗 `api.m.jd.com` 响应体内的广告字段）。
3. 如遇到某个页面出现异常或漏网广告，可开启 Loon 抓包将对应 `functionId` 与返回结构反馈后继续补充。
