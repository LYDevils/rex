# Mia 首页包

纯引用版：包内只有 `rex-manifest.json`（version 2）+ `rex-home.json`（isIndependent false）+ `rex-layout.json`，不带任何模块脚本。layout 按 widgetId/widgetBundleId（模块 metadata id，com.mia.*）+ widgetURL（模块 raw 地址）+ functionId（合集模块入口的显式 id，如 kawakita-saika-b1 / search-b1）引用合集订阅里的 21 站模块，模块更新跟合集走、不用重新打包。欧美 8 站的日韩国产入口已加进合集模块本身。

注意（2026-12-29 真机全分区无法加载后查明）：functionId 不能用入口标题 MD5——MD5 只是 Rex 给无 id 入口派生的 id（打包版样本），合集模块入口都带显式 id，用 MD5 对不上任何入口。manifest version 1 + isIndependent true 是带脚本打包版的形态，纯引用版须用 version 2 + isIndependent false（对照 q1azq1a/catpaw 的 dmghg/makk/yingshi 首页包逐字段核对）。

导入顺序：先刷新合集订阅，删旧首页，再导入首页包（两种 .rex 不同：合集用订阅链接添加，首页包下载后导入）。

`home/` 是源文件，源 layout 保留打包版键（widgetId=rex-* 文件名、functionId=入口标题 MD5），`build-home.py` 打包时按 `collection.rex` 与模块文件翻译成引用版键并校验 49 项全部命中真实入口；`mia-home.rex.b64` 是打包结果的 base64 文本版（连接器推不了二进制）。仓库根目录 `mia-home.rex` 导入链接：

https://raw.githubusercontent.com/LYDevils/rex/main/mia-home.rex

`rex-scripts/` 是旧打包版的脚本副本，纯引用版不再使用。
