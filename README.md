# Loon Plugins

个人自用 Loon 去广告与增强插件仓库。

> 🌐 **插件中心网页（手机端推荐）：[https://loon.833000.xyz](https://loon.833000.xyz)**（国内直连） · [GitHub Pages 备用](https://marvin-ke.github.io/loon/)

## 插件列表

| 插件 | 功能说明 | 一键导入 | 国内直连 |
| :--- | :--- | :--- | :--- |
| [**京东商城去广告**](plugins/jd_remove_ads.plugin) | 去除开屏、首页弹窗/浮层及个人中心/订单推广，屏蔽 HTTPDNS | [Raw](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_remove_ads.plugin) · [CDN](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_remove_ads.plugin) | [点击导入](https://www.nsloon.com/openloon/import?plugin=https://loon.833000.xyz/plugins/jd_remove_ads.plugin) |
| [**1号会员店去广告**](plugins/yhd_remove_ads.plugin) | 去除开屏、首页弹窗/浮层及京东系共用推广，屏蔽追踪域名 | [Raw](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/yhd_remove_ads.plugin) · [CDN](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/yhd_remove_ads.plugin) | [点击导入](https://www.nsloon.com/openloon/import?plugin=https://loon.833000.xyz/plugins/yhd_remove_ads.plugin) |
| [**京东每日签到**](plugins/jd_checkin.plugin) | 自动捕获京东 Cookie，每天 08:15 自动签到领京豆并推送通知 | [Raw](https://www.nsloon.com/openloon/import?plugin=https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_checkin.plugin) · [CDN](https://www.nsloon.com/openloon/import?plugin=https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_checkin.plugin) | [点击导入](https://www.nsloon.com/openloon/import?plugin=https://loon.833000.xyz/plugins/jd_checkin.plugin) |

<details>
<summary>📋 手动复制订阅地址（Raw / CDN）</summary>

- **京东商城去广告**
  - 直连: `https://loon.833000.xyz/plugins/jd_remove_ads.plugin`
  - Raw: `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_remove_ads.plugin`
  - CDN: `https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_remove_ads.plugin`
- **1号会员店去广告**
  - 直连: `https://loon.833000.xyz/plugins/yhd_remove_ads.plugin`
  - Raw: `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/yhd_remove_ads.plugin`
  - CDN: `https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/yhd_remove_ads.plugin`
- **京东每日签到**
  - 直连: `https://loon.833000.xyz/plugins/jd_checkin.plugin`
  - Raw: `https://raw.githubusercontent.com/marvin-ke/loon/main/plugins/jd_checkin.plugin`
  - CDN: `https://cdn.jsdelivr.net/gh/marvin-ke/loon@main/plugins/jd_checkin.plugin`

</details>

## 使用说明

1. 在 iPhone/iPad 上直接打开 **[插件中心](https://loon.833000.xyz)** 或点击上方表格中的 **Raw / CDN**，即可自动跳转 Loon 安装。
2. 确保已在 Loon 中开启 **MITM** 并安装信任 Loon 证书（否则无法清洗响应体内的广告字段与自动捕获签到 Cookie）。
3. 如遇到漏网广告或需要新增插件，可结合 Loon 抓包反馈对应请求与响应结构。
