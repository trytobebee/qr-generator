# QR Code Generator

带 Logo 的二维码生成工具。

## 技术栈

| 依赖 | 用途 |
|------|------|
| Node.js | 运行环境 |
| [qrcode](https://github.com/soldair/node-qrcode) | 生成二维码矩阵并渲染为 PNG |
| [jimp](https://github.com/jimp-dev/jimp) | 图像处理：缩放 logo、绘制圆形遮罩、图层合成 |

## 安装

```bash
cd /Users/taifeng/code/qr-generator
npm install
```

## 用法

```bash
node generate.cjs <URL> [输出文件名] [logo路径]
```

### 示例

**纯二维码（无 logo）**
```bash
node generate.cjs http://owenw.me:3000 qrcode.png
```

**带 logo 的二维码**
```bash
node generate.cjs http://owenw.me:3000 qrcode.png ../fitness-studio/public/icons/web-app-manifest-512x512.png
```

输出文件名支持相对路径和绝对路径，默认输出到当前目录的 `qrcode.png`。

## 代码结构

```
qr-generator/
├── generate.cjs   # 主脚本
├── package.json
└── README.md
```

`generate.cjs` 的执行流程：

```
1. 解析命令行参数（URL / 输出路径 / logo 路径）
2. 用 qrcode 生成高纠错率（H级）的 QR code PNG buffer
3. 如果提供了 logo：
   a. 读取 logo 图片，缩放到 QR code 宽度的 22%
   b. 用像素遍历绘制圆形白色背景（带内边距）
   c. 将 logo 合成到圆形背景中心
   d. 将整体叠加到 QR code 正中央
4. 输出 PNG 文件
```

## 参数说明

| 参数 | 必填 | 默认值 | 说明 |
|------|------|--------|------|
| URL | ✅ | — | 二维码编码的目标地址 |
| 输出文件名 | — | `qrcode.png` | 支持相对/绝对路径 |
| logo 路径 | — | 无 | 不传则生成纯二维码 |

## 注意事项

- 二维码纠错级别设为 **H（30%）**，即使 logo 遮挡中心区域也能正常扫码
- 二维码颜色默认为深蓝色 `#1e1b4b`，与 fitness-studio 主色调一致，可在脚本顶部修改 `QR_COLOR` 常量
- 输出尺寸固定为 600×600px
