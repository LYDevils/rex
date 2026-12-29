# Mia 合集 · Rex 模块合集

Rex 播放模块合集，共 **21 站**：日韩/国产站与欧美站，统一体验——各站分类第一位「河北彩花」入口、无码版优先（版本全部保留标清、自己选）、全部用 Rex 内置播放器、详情每档一季、同番号跨站聚合播放资源。

## 导入

合集订阅（Rex 里添加订阅/导入）：

```
https://raw.githubusercontent.com/LYDevils/rex/main/collection.rex
```

GitHub raw 有约 5 分钟缓存，更新后拿不到新版时在链接后加 `?v=<commit>` 绕开缓存，例如 `collection.rex?v=a5cc4cc0`，重新导入覆盖。

首页包（纯引用合集模块，先订阅合集再导入）：

```
https://raw.githubusercontent.com/LYDevils/rex/main/mia-home.rex
```

## 站点一览

| 站点 | 版本 | 域名 / 镜像 | 多源 | 备注 |
|---|---|---|---|---|
| MissAV | 1.4.34 | missav.media（missav.mrst.one 兜底） | 两镜像同流，单源 | 无码优先、跨站聚合主力 |
| JavRate | 1.4.38 | www.javrate.com | 单源 | 需 Loon 补签名插件（见下），外挂繁中字幕 |
| Pornhub | 1.0.17 | www.pornhub.com | 单源 | 日韩国产入口 |
| RedTube | 1.0.18 | www.redtube.com | 每档 HLS + MP4 双源 | 日韩国产入口 |
| xHamster | 1.0.15 | xhamster.com | 单源 | 日韩国产入口 |
| XVideos | 1.0.16 | www.xvideos.com | HLS 各档 + MP4 兜底源 | 日韩国产入口 |
| YouPorn | 1.0.18 | www.youporn.com | 每档 HLS + MP4 双源 | 日韩国产入口 |
| 123AV | 1.0.9 | 123av.online（24av.fans / 123av.com 兜底） | 双 CDN 域名两条源 | 无码优先 |
| Eporner | 1.0.9 | www.eporner.com | 单源 | 日韩国产入口 |
| Thumbzilla | 1.0.16 | www.thumbzilla.com | 每档 HLS + MP4 双源 | 日韩国产入口 |
| MissTV | 1.0.5 | misstv.mrst.one | 单源 | 英文字幕版标注保留 |
| Jable | 1.0.18 | jable.space（jable.tv 兜底） | 单源 | 中文字幕 |
| MissRun | 1.0.5 | missrun.mrst.one | 单源 | 只出正片，预告不冒充 |
| Hanime1 | 1.0.4 | hanime1.baby（镜像抓取容灾） | 单源 | 里番 |
| 麻豆社 | 1.0.17 | madou.club / madou.living / madou.study | **三源可切换**：club（默认）> living > study | 源站上限 720P；living 需 Loon 香港出口（见下） |
| erovi | 1.0.1 | erovi.jp | 目录站，靠跨站聚合出正片 | 样片不冒充正片 |
| JAVDay | 1.0.14 | javday.app | 单源 | 无码入口第二位 |
| RouVideo 肉视频 | 1.0.4 | rou.video | 单源 | 需 Loon 解包插件（见下） |
| iXXX | 1.0.10 | www.ixxx.com | 同档 HLS + MP4 双格式 | 日韩国产入口 |
| JavGG | 1.0.4 | javgg.net | 单源 | 站点较慢，靠缓存 |
| JavMost | 1.0.4 | www.javmost.ws | 单源 | 站点较慢，靠缓存 |

仓库里另有未入合集的模块文件（SpankBang、SupJav 禁用保留；91Porn、Tube8、TubeSafari 已删除），不随合集订阅下发。

## 使用说明

- **刷新合集**：模块更新后重新导入带 `?v=<commit>` 的合集链接覆盖；只刷新订阅可能被 raw 缓存挡住。
- **切换片源**：多源站（麻豆社、123AV、RedTube、YouPorn、Thumbzilla、XVideos、iXXX）在详情「播放资源」里同档多条源并排标清，默认第一条，卡了换另一条。麻豆三条源走不同出口：club 日本、living 香港、study 日本，速度看当时节点。
- **无码优先**：JAV 站列表/搜索/分类/相关推荐无码版排前、默认播无码，有码/中字/英字版本全部保留标注，自己选。
- **缓存分层**：列表/分类/搜索 300 秒、详情 60 秒、播放源 10 秒。回列表秒开，新片进列表最多晚 5 分钟。
- **跨站聚合**：MissAV、JavRate、123AV、Jable、MissTV、MissRun、Hanime1、麻豆社按番号互相补源，详情播放资源里能看到其他站的同片版本。

### 需要 Loon 配合的三处

插件在 [LYDevils/LOON](https://github.com/LYDevils/LOON) 仓库：

- **JavRate**：分片签名约 30 秒过期，装「JavRate 分片补签名」插件并启用 MITM 对应域名，否则播放会卡。
- **肉视频**：playlist/分片是 PNG 包装，装解包插件（`rouvideo-unwrap.plugin`）才能出画面、能快进。
- **麻豆 living 源**：dash.madou.living 对日本代理出口不下分片，Loon 里加本地规则单独走香港出口：

  ```
  DOMAIN-SUFFIX,madou.living,香港自动策略
  ```

  不加这条规则时 living 源播不了，用 club / study 源即可。

## 维护说明

- 改任何模块：版本号 +0.0.1，并同步 `collection.rex` 里对应 widget 的 version，推送后报新版本号。
- 改动先评估其他站是否合适再扩展，不默认全站硬套；同番号多版本全部保留标清，不合并去重。
- 首页包 `mia-home.rex` 是纯引用版（manifest version 1、0 脚本，引用合集模块），源文件在 `home/`，模块入口有增减时用 `home/build-home.py` 重新打包并覆盖上传二进制包；只改模块内部逻辑不用重打。
- 镜像/多源只接实测同片源、playlist 与分片能下的；假站、被 Cloudflare 挡的源不出，避免坏源混进播放资源。
