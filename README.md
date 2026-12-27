<div align="center">

# 映存

**鸿蒙原生视频下载工具**

[**安装映存**](https://dososo.github.io/harmonyos-yingcun/#install)　·　[**▶ 看 60 秒宣传片**](https://dososo.github.io/harmonyos-yingcun/#film)

<a href="https://dososo.github.io/harmonyos-yingcun/"><img src="https://dososo.github.io/harmonyos-yingcun/media/cover.jpg" width="100%" alt="映存。视频、封面、文案，一页就够了。点开产品介绍和安装图解。"></a>

**七个平台，一个用法。**

微信视频号 · 抖音 · 哔哩哔哩 · 小红书 · 微博 · X · YouTube

</div>

把作品链接粘贴到映存，先看视频，再挑画质。只想保存一张封面，或者复制标题和正文，也可以直接在同一页完成。

[首次安装](#第一次安装)　·　[怎么用](#保存第一条视频)　·　[更新](#有新版怎么更新)　·　[关于作者](#关于作者)

## 第一次安装

映存目前没有上架华为应用市场。先用电脑或安卓设备帮鸿蒙手机装好「轻启商店」，再用轻启把映存装到桌面。

<a href="https://dososo.github.io/harmonyos-yingcun/#install"><img src="https://dososo.github.io/harmonyos-yingcun/media/route.svg" width="100%" alt="第一步，电脑或安卓设备帮助安装轻启。第二步，在鸿蒙手机用轻启安装映存。第三步，粘贴作品链接，保存视频到图库。"></a>

| 你现在的情况 | 从这里开始 |
| --- | --- |
| 还没有轻启 | [准备手机，选电脑或安卓设备帮忙](https://dososo.github.io/harmonyos-yingcun/#prepare) |
| 已有轻启 | [复制映存地址，跟着三张图装好](https://dososo.github.io/harmonyos-yingcun/#subscribe) |
| 朋友发来一个 .hap 文件 | [保存文件，在轻启里打开](https://dososo.github.io/harmonyos-yingcun/#download) |
| 已经装好映存 | [试存第一条视频](https://dososo.github.io/harmonyos-yingcun/#use) · [检查更新](https://dososo.github.io/harmonyos-yingcun/#update) · [快到期了](https://dososo.github.io/harmonyos-yingcun/#renew) |

**第一次用轻启**，请准备鸿蒙 6.1.1 或更高版本的手机、支持的电脑或安卓设备，以及本人的华为开发者账号。需要开启开发者模式并授权。映存本身支持鸿蒙 6.0 起，本指南所用的轻启 0.5.2 对系统要求更高。

<details>
<summary><b>我还没有轻启，具体怎么装？</b></summary>

1. **准备手机。** 在鸿蒙手机「设置」搜「关于本机」，连续点「软件版本」7 次，出现提示就停。按提示验证、重启，再看「设置 → 系统 → 开发者选项」。[华为操作图解](https://consumer.huawei.com/cn/support/content/zh-cn16125049/) · [注册华为开发者账号](https://developer.huawei.com/consumer/cn/doc/app/hdc-registration-0000002723008096)
2. **选一个帮手。** 用电脑或另一部安卓手机打开[轻启下载页](https://quietstart.store/#download)。给帮忙的设备安装对应版本的轻启，再下载 **HarmonyOS 版轻启**，先保存在这台设备上。
3. **把轻启装到鸿蒙手机。** 电脑可用数据线连接，安卓可用同一 Wi-Fi 连接。只允许自己信任的设备。按图登录授权，选择刚下载的鸿蒙版轻启，点「签装」。[跟着电脑图解做](https://quietstart.store/guide#guide-mac) · [跟着安卓图解做](https://quietstart.store/guide#guide-android)
4. **回到鸿蒙手机。** 打开轻启，点「发现」右上角的人像进入「我的」。完成华为开发者账号登录和授权。在开发者选项打开「无线调试」，回「我的」查看「设备连接」。显示「已连接」就可以装映存了。[看手机授权图解](https://dososo.github.io/harmonyos-yingcun/#connect)

</details>

### 已有轻启，安装映存

在手机上[打开安装图解](https://dososo.github.io/harmonyos-yingcun/#subscribe)，点「复制订阅地址」，也可以复制下面这一行。这个地址能让轻启找到映存，以后也用它检查更新。

```text
https://github.com/dososo/harmonyos-yingcun
```

1. **粘贴地址。** 打开轻启「管理 → 关注 → 添加订阅」，粘贴，点「订阅」。
2. **取回文件。** 点开 `harmonyos-yingcun`（窄屏可能只显示 harmonyos-…），在「发行文件」找到 .hap，点右侧「安装」。
3. **确认安装。** 看清黑底橙点的图标、名称「映存」和版本 **0.0.25**，再点一次「安装」。完成后点「打开应用」，看到「粘贴视频链接」就装好了。

<table>
<tr><th width="33%">① 粘贴地址</th><th width="34%">② 取回文件</th><th width="33%">③ 确认安装</th></tr>
<tr><td><img src="https://dososo.github.io/harmonyos-yingcun/media/subscribe.jpg" alt="轻启中添加订阅的窗口"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/release.jpg" alt="在发行文件找到映存安装包"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/confirm.jpg" alt="映存图标、版本和安装按钮"></td></tr>
</table>

上图为轻启 0.5.2 在鸿蒙模拟器中的操作画面。按钮位置可能随版本变化。[等待登录或其他问题](https://dososo.github.io/harmonyos-yingcun/#help)

### 朋友发来了安装包

1. 把收到的 .hap 文件保存到手机，记住文件夹。只有链接时可以[下载映存 0.0.25 原包](https://github.com/dososo/harmonyos-yingcun/releases/download/v0.0.25/yingcun-0.0.25-unsigned.hap)。请只使用可信来源的文件。
2. 打开轻启，点「管理」右上角的工具图标，选「本地安装」。点「浏览」，到刚才的文件夹选中映存，点「完成」。从浏览器下载的可查「下载」或「下载与接收 → 下载管理器」。
3. 核对名称、图标和版本后点「安装」。如果看到的是绿色对勾的「安装验证」，请先退出，重新获取映存。[看本地安装图解](https://dososo.github.io/harmonyos-yingcun/#download)

## 保存第一条视频

<table>
<tr><th width="33%">① 粘贴分享链接</th><th width="34%">② 预览并选画质</th><th width="33%">③ 保存至图库</th></tr>
<tr><td><img src="https://dososo.github.io/harmonyos-yingcun/media/home.jpg" alt="映存首页和粘贴按钮"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/bili.jpg" alt="同一页预览视频、选择封面和复制全文"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/save.jpg" alt="下载完成后点保存至图库"></td></tr>
</table>

- **视频**　在作品的「分享」菜单点「复制链接」，回映存点「粘贴」。轻点画面预览。按可选画质点「下载视频」，保持映存在前台，完成后再点「保存至图库」。打开图库播放。
- **封面**　点缩略图查看，点「保存图片」。有两种尺寸时，选需要的那张。
- **文案**　点「复制全文」「复制标题」或「复制文案」。正文收起时也能复制。

以上为实机录屏画面。画质、封面数量和文案因作品而异。[播放 60 秒宣传片](https://dososo.github.io/harmonyos-yingcun/#film)

## 有新版怎么更新

1. **保留原应用。** 用上次的华为开发者账号，在轻启「管理 → 关注」找到 `harmonyos-yingcun`，点「检查更新」。用文件装的，或只看到旧的 `yingcun` 时，先[加上新地址](https://dososo.github.io/harmonyos-yingcun/#subscribe)。
2. **只装更高的版本。** 进入「发行文件」选新 .hap，核对名称与版本，再点安装。也可从[新版下载页](https://github.com/dososo/harmonyos-yingcun/releases/latest)取文件，在轻启本地安装。
3. **看是否更新成功。** 到「管理 → 已装」核对版本，再打开映存，试存一个自己的作品。遇到签名冲突、卸载或清数据提示时先停下。

<details>
<summary><b>没有新版，轻启却说快到期了？</b></summary>

这时需要给已安装的版本续签。提前保留同版安装文件。

1. 到「管理 → 已装」点映存，记下版本和到期日。若显示为 r1，可通过包名 `com.blcaptain.yingcun.r1` 核对。
2. 回到列表，将映存卡片从右往左滑到底，点「续签」，留意旁边还有「卸载」。
3. 点「选择安装包」，选与手机上**相同版本**的 .hap。找不到就从[历史版本](https://github.com/dososo/harmonyos-yingcun/releases)取回。点「完成 → 开始续签」。
4. 完成后看实际到期日是否更晚，并重新打开映存。日期没变请勿反复续签。出现删除证书或名额不足时请停下。

[详细续签步骤与验证范围](https://dososo.github.io/harmonyos-yingcun/#renew)

</details>

## 分享给朋友

[打开分享页](https://dososo.github.io/harmonyos-yingcun/#share)，点「复制分享链接」。朋友拿到后可以按自己的情况选择安装方式。即使你已经把文件发给对方，对方仍需用自己的账号授权安装。

**使用与隐私**　仅供个人学习，请只处理自己有权保存且平台允许下载的公开作品。映存无需登录视频平台。粘贴单条有效链接会立即联网，可能向第三方传送作品链接、编号或必要的媒体地址。不要提交私密链接和账号信息。[查看服务和数据去向](https://dososo.github.io/harmonyos-yingcun/#privacy)

[文件与校验值](https://github.com/dososo/harmonyos-yingcun/releases/tag/v0.0.25)　·　[安装和更新的验证记录](VERIFICATION.md)　·　[反馈问题](https://github.com/dososo/harmonyos-yingcun/issues)

此仓库提供映存安装包与使用资料。应用源码未公开。

## 关于作者

**映存 Yingcun** 由 **爆裂队长NEXT（BLCaptain）** 独立创作与维护。一款鸿蒙原生视频下载工具，让你粘贴一次链接，就能在同一页预览视频、保存封面、复制文案。

- GitHub　[@dososo](https://github.com/dososo)
- X / Twitter　[@thinkszyg](https://x.com/thinkszyg)
- 邮箱　[blteam2026@outlook.com](mailto:blteam2026@outlook.com)
