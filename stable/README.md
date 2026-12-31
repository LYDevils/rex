# Rex 合集·正式版（stable）

给其他人导入的正式版链接：

```
https://raw.githubusercontent.com/LYDevils/rex/main/stable/collection.rex
```

## 机制

- `stable/` 是正式版快照：`stable/collection.rex` 里 20 个模块的 url 全部指向 `stable/rex-*.js` 副本，与根目录日常版完全隔离。
- 日常改动只改根目录 `rex-*.js` 与 `collection.rex`，**不要碰 `stable/`**，正式版不受影响。
- 只有 Mia 测试确认、说「推正式版」时，才把根目录当前 20 个模块与合集同步覆盖到 `stable/`（合集改名/标题/url 改写规则见下），一次推送完成；别人刷新正式版链接即拿到新版（GitHub raw 约 5 分钟缓存）。

## 同步正式版时的改写规则

- 20 个模块文件原样复制根目录 → `stable/`（模块 id、版本号不变）。
- 合集复制根目录 `collection.rex` → `stable/collection.rex`，只改三处：`name` 改 `mia-collection-stable`、`title` 改「Mia 合集·正式版」、`description` 前加正式版说明；每个 widget 的 url 由 `.../main/rex-*.js` 改为 `.../main/stable/rex-*.js`。icon 沿用。

## 版本标注

- 正式版版本号写在 `stable/collection.rex` 的 description 里（当前 **v1.0.0**），每次推正式版递增（v1.0.1、v1.1.0…），并给该 commit 打 tag `stable-vX.Y.Z`、建 Release 记录（tag/Release 只作版本记录与回退，冻不住合集内 url，所以 stable/ 快照照常同步）。
- v1.0.0 对应 tag `stable-v1.0.0`。

## 首个正式版快照

- 2027-01-01 以日常版 commit `cf6e5c9f`（20 站）为快照：MissAV 1.4.43、JavRate 1.4.45、Pornhub 1.0.24、RedTube 1.0.26、xHamster 1.0.22、XVideos 1.0.24、YouPorn 1.0.26、123AV 1.0.19、Eporner 1.0.16、Thumbzilla 1.0.25、MissTV 1.0.11、Jable 1.0.26、MissRun 1.0.12、Hanime1 1.0.11、麻豆社 1.0.27、JAVDay 1.0.22、RouVideo 1.0.12、iXXX 1.0.21、JavGG 1.0.12、JavMost 1.0.12。
