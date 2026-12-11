/**
 * 计算图片在容器内「等比适配」的缩放比例。
 *
 * - 返回 null 表示尺寸信息无效（图片未加载完 / 容器尚未布局）；
 * - 结果不会大于 1，小图保持原始尺寸、不放大；
 * - 向下取整到 4 位小数，避免浮点误差让内容比容器多出零点几像素而触发滚动条。
 */
export function computeImageFitScale(
  naturalW: number,
  naturalH: number,
  availableW: number,
  availableH: number,
): number | null {
  if (naturalW <= 0 || naturalH <= 0 || availableW <= 0 || availableH <= 0) return null
  const fit = Math.min(1, availableW / naturalW, availableH / naturalH)
  if (!Number.isFinite(fit) || fit <= 0) return null
  return Math.floor(fit * 10000) / 10000
}
