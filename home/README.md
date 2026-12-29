# Mia 首页包

纯引用版：包内只有 `rex-manifest.json`（version 1）+ `rex-home.json`（isIndependent false）+ `rex-layout.json`，不带任何模块脚本。layout 按 widgetId/widgetBundleId（模块 metadata id，com.mia.*）+ widgetURL（模块 raw 地址）+ functionId（合集模块入口的 functionName，如 load_kawakita_saika / search）引用合集订阅里的 21 站模块，模块更新跟合集走、不用重新打包。欧美 8 站的日韩国产入口已加进合集模块本身。

注意（2026-12-29 真机两轮全分区无法加载后查明）：functionId 既不能用入口标题 MD5，也不能用入口显式 id，要用入口 functionName。证据：catpaw dmghg 入口 id 是 ch21/ch20 等、functionName 是 loadList，其首页 layout 的 functionId 是 loadList；yingshi 入口无 id，首页 functionId 同样是 functionName（loadTodayHotTV 等）。MD5 只出现在 makka/打包样本那种入口无 id 的包里。两轮失败时 Loon 日志均无目标站请求，模块函数根本没被调用。打包同时换新 section/item ID，避免真机缓存失败分区。manifest version 2 是 Rex 3.6.0 起的新格式（q1azq1a/catpaw 的 dmghg/makk/yingshi 包都是 v2），Mia 的 Rex 导入 v2 报「格式标识无效」（2026-12-29 真机 cbdb8a1；v1 的 a10cc5f 能导入）。v1 纯引用形态是 version 1 + isIndependent false + functionId=functionName（capy-rex fwd.js 与 TaoHua-cc rex-charts 的 v1 模板都是这样打的）。zip 内顺序 manifest→layout→home，与 v1 样本一致。

导入顺序：先刷新合集订阅，删旧首页，再导入首页包（两种 .rex 不同：合集用订阅链接添加，首页包下载后导入）。

`home/` 是源文件，源 layout 保留打包版键（widgetId=rex-* 文件名、functionId=入口标题 MD5），`build-home.py` 打包时按 `collection.rex` 与模块文件翻译成引用版键并校验 49 项全部命中真实入口；`mia-home.rex.b64` 是打包结果的 base64 文本版（连接器推不了二进制）。仓库根目录 `mia-home.rex` 导入链接：

https://raw.githubusercontent.com/LYDevils/rex/main/mia-home.rex

`rex-scripts/` 是旧打包版的脚本副本，纯引用版不再使用。
