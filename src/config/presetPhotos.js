/**
 * 默认预置照片列表（图片放在 public/photos/ 目录下，部署到公网后所有设备打开都会自动加载）
 * 如需替换或新增照片：
 * 1. 将照片文件放到 public/photos/ 目录
 * 2. 在下方数组中修改或追加 { id, dataUrl }（最多支持 25 张）
 */
export const PRESET_PHOTOS = [
  { id: 'user-photo-1', dataUrl: './photos/memory-1.jpg' },
  { id: 'user-photo-2', dataUrl: './photos/memory-2.jpg' },
  { id: 'user-photo-3', dataUrl: './photos/memory-3.jpg' },
  { id: 'user-photo-4', dataUrl: './photos/memory-4.jpg' },
  { id: 'user-photo-5', dataUrl: './photos/memory-5.jpg' },
  { id: 'user-photo-6', dataUrl: './photos/memory-6.jpg' },
  { id: 'user-photo-7', dataUrl: './photos/memory-7.jpg' },
];
