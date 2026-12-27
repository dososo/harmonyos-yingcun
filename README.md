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

1. **先检查条件。** 在鸿蒙手机「设置」搜「关于本机」，看系统版本。用本人的华为账号[检查开发者认证](https://developer.huawei.com/consumer/cn/verified/enrollment)。只有这一部手机，或不愿开启调试，可以先收藏本页。
2. **把教程留在鸿蒙手机上。** 在帮忙的电脑或安卓手机上输入 [quietstart.store](https://quietstart.store/#download)，点「下载轻启商店」。先下载 HarmonyOS 版 .hap，留在这台设备里。再下载并打开对应的助手。Windows x64 选 .exe，Apple 芯片 Mac 选 .zip，安卓设备选 .apk。[电脑步骤](https://dososo.github.io/harmonyos-yingcun/#computer) · [安卓步骤](https://dososo.github.io/harmonyos-yingcun/#android) · [助手下不来或打不开](https://dososo.github.io/harmonyos-yingcun/#helper-help)
3. **连接手机。** 在「关于本机」连续点「软件版本」7 次，看到提示就停，按提示验证、重启。回「设置 → 系统 → 开发者选项」，电脑接线选「USB 调试」，安卓帮忙选「无线调试」，只允许自己信任的设备。[华为图解](https://consumer.huawei.com/cn/support/content/zh-cn16125049/)
4. **在助手里装轻启。** 选中鸿蒙手机，登录开发者账号并授权。选择刚下载的鸿蒙版轻启，点「签装」。在鸿蒙手机桌面看见「轻启商店」后继续。
5. **回到鸿蒙手机。** 打开轻启，阅读首次使用说明。点「发现」右上角人像进入「我的」，完成华为授权。开启「无线调试」，确认「设备连接」显示「已连接」。等映存装好能打开后再关闭调试。[看手机授权图解](https://dososo.github.io/harmonyos-yingcun/#connect)

</details>

### 已有轻启，安装映存

在手机上[打开安装图解](https://dososo.github.io/harmonyos-yingcun/#subscribe)，点「复制订阅地址」，不想授权剪贴板，可以长按图解里的订阅网址，选「复制链接」。粘贴到轻启的地址是下面这一行。

```text
https://github.com/dososo/harmonyos-yingcun
```

1. **粘贴地址。** 打开轻启「管理 → 关注 → 添加订阅」，长按输入框选「粘贴」，核对地址，点「订阅」。**已经装过映存，直接去[比较版本](#有新版怎么更新)。**
2. **取回文件。** 若显示「尚未检查」，点「检查更新」。点左侧 `harmonyos-yingcun`（可能缩成 harmonyos-…），认准作者 dososo，打开「仅正式版」。在「发行文件」点 .hap 旁的「安装」，等待下载。
3. **确认安装。** 看到「从本地签装」，核对黑底橙点图标、名称「映存」和版本 **0.0.25**，再点一次「安装」。完成后点「打开应用」，看到「粘贴视频链接」就装好了。

<table>
<tr><th width="33%">① 粘贴地址</th><th width="34%">② 取回文件</th><th width="33%">③ 确认安装</th></tr>
<tr><td><img src="https://dososo.github.io/harmonyos-yingcun/media/subscribe.jpg" alt="轻启中添加订阅的窗口"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/release.jpg" alt="在发行文件找到映存安装包"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/confirm.jpg" alt="映存图标、版本和安装按钮"></td></tr>
</table>

上图为轻启 0.5.2 在鸿蒙模拟器中的操作画面。按钮位置可能随版本变化。[等待登录或其他问题](https://dososo.github.io/harmonyos-yingcun/#help)

### 朋友发来了安装包

1. 把收到的 .hap 文件保存到手机，记住文件夹。只有链接时可以[下载映存 0.0.25 原包](https://github.com/dososo/harmonyos-yingcun/releases/download/v0.0.25/yingcun-0.0.25-unsigned.hap)。请只使用可信来源的文件。
2. 打开轻启，点「管理」右上角最右边的工具图标，选「从本地签装」。点「浏览 → 下载」或「浏览 → 华为分享」。选中映存文件，看到「已选 1/1」，点「完成」。
3. 核对名称、图标和版本后点「安装」。如果看到的是绿色对勾的「安装验证」，请先退出，重新获取映存。[看本地安装图解](https://dososo.github.io/harmonyos-yingcun/#download)

## 保存第一条视频

<table>
<tr><th width="33%">① 粘贴分享链接</th><th width="34%">② 预览并选画质</th><th width="33%">③ 保存至图库</th></tr>
<tr><td><img src="https://dososo.github.io/harmonyos-yingcun/media/home.jpg" alt="映存首页和粘贴按钮"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/bili.jpg" alt="同一页预览视频、选择封面和复制全文"></td><td><img src="https://dososo.github.io/harmonyos-yingcun/media/save.jpg" alt="下载完成后点保存至图库"></td></tr>
</table>

- **视频**　在作品的「分享」菜单点「复制链接」，回映存点「粘贴」。轻点画面预览。按可选画质点「下载视频」，保持映存在前台，看到「已下载」，再点「保存至图库」。等到「视频已保存到图库」，到图库最近项目播放。
- **封面**　点缩略图查看，点「保存图片」。有两种尺寸时，选需要的那张。
- **文案**　点「复制全文」「复制标题」或「复制文案」。正文收起时也能复制。

以上为实机录屏画面。画质、封面数量和文案因作品而异。[播放 60 秒宣传片](https://dososo.github.io/harmonyos-yingcun/#film)

## 有新版怎么更新

1. **先看手机里装的版本。** 轻启「管理 → 已装」里看映存旁的数字。找不到可去手机「设置 → 应用和元服务 → 应用 → 映存」，看名称下的版本。
2. **再看可下载的版本。** 到「管理 → 关注」，点 `harmonyos-yingcun` 右侧的「检查更新」。等「检查中」消失，看名称下的数字。两边都是 0.0.25 就不用再装。只有老订阅 `yingcun` 或之前用文件装的，先[添加新地址](https://dososo.github.io/harmonyos-yingcun/#subscribe)。
3. **有更高版本才安装。** 保留原应用，继续用上次的账号并连接手机。点左侧名称，打开「仅正式版」，确认版本更高。到「发行文件」点新 .hap 旁的「安装」，核对后再点「安装」。也可从[最新版本页](https://github.com/dososo/harmonyos-yingcun/releases/latest)的「Assets」取新版 .hap，[从本地签装](https://dososo.github.io/harmonyos-yingcun/#choose-file)。
4. **回到第 1 步确认版本已变。** 再打开映存，试存自己的作品。遇到签名冲突、卸载或清数据提示时请停下。[任务一直等待](https://dososo.github.io/harmonyos-yingcun/#waiting) · [看更新图解](https://dososo.github.io/harmonyos-yingcun/#update)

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
