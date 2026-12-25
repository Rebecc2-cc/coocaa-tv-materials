/* 酷开电视素材库 · 素材清单
   新增图片时在数组末尾追加一条即可，页面无需改动。
   字段说明：
     id      唯一标识（不可重复）
     product 产品名（卡片主标题）
     series  产品系列（用于筛选，取值：K3 / K6 / K6 + / K6 Pro / K6 Ultra / 百吋 / 其他）
     style   风格（用于筛选，同时作为卡片副标题）
     w, h    原图像素宽高（决定卡片真实比例，务必填真实值）
     size    原图文件大小（展示用）
     tags    搜索标签
     thumb   缩略图路径（列表展示用，长边 600px）
     src     原图路径（点击查看与下载用）
*/
window.MATERIALS = [
  { id: 'k6p01', product: 'K6 Pro', series: 'K6 Pro', style: '原木风', w: 900,  h: 1600, size: '114KB', ext: 'JPG', tags: ['K6 Pro', '客厅场景', '挂墙'], thumb: 'assets/k6pro/p01_t.jpg', src: 'assets/k6pro/p01.jpg' },
  { id: 'k6p02', product: 'K6 Pro', series: 'K6 Pro', style: '原木风', w: 900,  h: 1600, size: '124KB', ext: 'JPG', tags: ['K6 Pro', '主图', '电视柜'], thumb: 'assets/k6pro/p02_t.jpg', src: 'assets/k6pro/p02.jpg' },
  { id: 'k6p03', product: 'K6 Pro', series: 'K6 Pro', style: '原木风', w: 960,  h: 1279, size: '123KB', ext: 'JPG', tags: ['K6 Pro', '原木地板'], thumb: 'assets/k6pro/p03_t.jpg', src: 'assets/k6pro/p03.jpg' },
  { id: 'k6p04', product: 'K6 Pro', series: 'K6 Pro', style: '轻奢风', w: 1263, h: 1600, size: '185KB', ext: 'JPG', tags: ['K6 Pro', '深色墙面'], thumb: 'assets/k6pro/p04_t.jpg', src: 'assets/k6pro/p04.jpg' },
  { id: 'k6p05', product: 'K6 Pro', series: 'K6 Pro', style: '极简风', w: 1201, h: 1600, size: '251KB', ext: 'JPG', tags: ['K6 Pro', '挂墙', '斜拍'], thumb: 'assets/k6pro/p05_t.jpg', src: 'assets/k6pro/p05.jpg' },
  { id: 'k6p06', product: 'K6 Pro', series: 'K6 Pro', style: '极简风', w: 1201, h: 1600, size: '241KB', ext: 'JPG', tags: ['K6 Pro', '特写'], thumb: 'assets/k6pro/p06_t.jpg', src: 'assets/k6pro/p06.jpg' },
  { id: 'k6p07', product: 'K6 Pro', series: 'K6 Pro', style: '极简风', w: 1201, h: 1600, size: '270KB', ext: 'JPG', tags: ['K6 Pro', '客厅一角'], thumb: 'assets/k6pro/p07_t.jpg', src: 'assets/k6pro/p07.jpg' },
  { id: 'k6p08', product: 'K6 Pro', series: 'K6 Pro', style: '极简风', w: 892,  h: 1190, size: '150KB', ext: 'JPG', tags: ['K6 Pro', '客厅全景'], thumb: 'assets/k6pro/p08_t.jpg', src: 'assets/k6pro/p08.jpg' },
  { id: 'k6p09', product: 'K6 Pro', series: 'K6 Pro', style: '原木风', w: 1200, h: 1600, size: '309KB', ext: 'JPG', tags: ['K6 Pro', '落地支架'], thumb: 'assets/k6pro/p09_t.jpg', src: 'assets/k6pro/p09.jpg' },
  { id: 'k6p10', product: 'K6 Pro', series: 'K6 Pro', style: '极简风', w: 1200, h: 1600, size: '198KB', ext: 'JPG', tags: ['K6 Pro', '大客厅'], thumb: 'assets/k6pro/p10_t.jpg', src: 'assets/k6pro/p10.jpg' }
];
