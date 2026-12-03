# 小工具箱 · 孙新奥的个人主页

一个纯静态的个人网站，包含自我介绍、项目展示和一组浏览器本地运行的小工具。

## 在线地址

https://sun666-market.github.io/

## 工具

| 工具 | 说明 |
| --- | --- |
| 二维码生成 | 文字 / 链接生成二维码，支持中文（UTF-8），可下载 PNG |
| 图片取色器 | 上传或粘贴图片，点击取色，显示 HEX / RGB / HSL，并提取 8 色主色板 |
| 时间戳转换 | 时间戳与日期时间互转，支持秒 / 毫秒、本地时间与 UTC |
| 猜数字 | 电脑生成 1–100 的整数，每次猜一个并提示大了 / 小了，自动收窄范围，看几次能猜中 |
| 二选一 | 轮流出题的两难选择，每题必须选 A 或 B，不能跳过，适合两个人边聊边玩 |
| 塔罗抽牌 | 78 张韦特塔罗随机抽取，单张或过去 / 现在 / 未来三张牌阵，含正逆位解读；可填入自己的 DeepSeek API Key 生成 AI 个性化解读（Key 只存本机浏览器，仅供娱乐） |
| 周易算卦 | 三枚铜钱摇六爻得本卦、动爻与变卦，或梅花易数报数 / 时间起卦；附卦意解读和可选 AI 详解（仅供娱乐） |
| 真心话大冒险 | 投骰子后选择真心话或大冒险，每次推荐 5 条问题或轻松任务，支持换一批和标记选中（聚会暖场） |
| 作品集 | 摄影图片（可看大图）、视频（直链播放或嵌入）、文件和外部链接的集合页，当前为占位结构，待填内容 |

## 本地打开

直接双击 `index.html` 即可，无需安装任何东西。

也可以起一个本地服务器（可选）：

```bash
python -m http.server 8765
# 然后访问 http://127.0.0.1:8765/
```

## 技术说明

- 纯 HTML / CSS / JavaScript，无构建步骤、无框架、无后端。
- 所有计算和图片处理都在浏览器本地完成，**不会上传任何数据**。
- 二维码生成使用 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（MIT），并加载 UTF-8 补丁以正确编码中文。
- 支持亮色 / 暗色主题，主题偏好保存在浏览器 localStorage。

## 目录结构

```
.
├── index.html              个人主页
├── css/style.css           共用样式
├── js/common.js            主题切换、复制、Toast
├── js/qrcode.js            二维码生成库
├── js/qrcode_UTF8.js       中文 UTF-8 补丁
└── general/
    ├── qrcode.html
    ├── color.html
    ├── timestamp.html
    ├── guess.html
    ├── wouldrather.html
    ├── tarot.html
    ├── yijing.html
    ├── dice.html
    └── portfolio.html
```

## 许可

页面代码可自由参考。第三方库版权归原作者所有，见 `js/qrcode.js` 文件头。
