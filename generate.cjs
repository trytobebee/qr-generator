#!/usr/bin/env node
/**
 * QR Code 生成器
 * 用法：node generate.cjs <URL> [输出文件名] [logo路径]
 *
 * 示例：
 *   node generate.cjs http://owenw.me:3000
 *   node generate.cjs http://owenw.me:3000 my-qrcode.png
 *   node generate.cjs http://owenw.me:3000 my-qrcode.png ./logo.png
 */

const QRCode = require('qrcode');
const { Jimp } = require('jimp');
const path = require('path');

const args = process.argv.slice(2);
if (!args[0]) {
  console.error('用法：node generate.cjs <URL> [输出文件名] [logo路径]');
  process.exit(1);
}

const url        = args[0];
const outputName = args[1] || 'qrcode.png';
const logoPath   = args[2] || null;
const outputPath = path.resolve(process.cwd(), outputName);

const SIZE       = 600;
const LOGO_RATIO = 0.22;
const QR_COLOR   = '#1e1b4b';

async function generate() {
  console.log(`生成中：${url}`);

  const qrBuffer = await QRCode.toBuffer(url, {
    width: SIZE,
    margin: 2,
    errorCorrectionLevel: 'H',
    color: { dark: QR_COLOR, light: '#ffffff' },
  });

  const qrImage = await Jimp.read(qrBuffer);

  if (logoPath) {
    const resolvedLogo = path.resolve(process.cwd(), logoPath);
    const logo = await Jimp.read(resolvedLogo);

    const logoSize = Math.floor(SIZE * LOGO_RATIO);
    const padding  = 12;
    const bgSize   = logoSize + padding * 2;

    logo.resize({ w: logoSize, h: logoSize });

    // 白色圆形背景
    const bg = new Jimp({ width: bgSize, height: bgSize, color: 0xffffffff });
    const r  = bgSize / 2;
    for (let x = 0; x < bgSize; x++) {
      for (let y = 0; y < bgSize; y++) {
        const dx = x - r;
        const dy = y - r;
        if (dx * dx + dy * dy > r * r) {
          bg.setPixelColor(0x00000000, x, y);
        }
      }
    }

    bg.composite(logo, padding, padding);

    const cx = Math.floor((SIZE - bgSize) / 2);
    const cy = Math.floor((SIZE - bgSize) / 2);
    qrImage.composite(bg, cx, cy);
  }

  await qrImage.write(outputPath);
  console.log(`完成：${outputPath}`);
}

generate().catch((err) => {
  console.error('生成失败：', err.message);
  process.exit(1);
});
