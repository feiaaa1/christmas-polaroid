export interface PolaroidPhoto {
	id: string; // UUID
	imageData: string; // Base64图片
	caption: string; // 随机标题
	timestamp: number; // Date.now()
	rotation: number; // (Math.random() - 0.5) * 20
	x: number; // 屏幕X坐标
	y: number; // 屏幕Y坐标
	isDeveloping: boolean; // 显影状态
}
