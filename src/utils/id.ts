/**
 * 生成唯一 ID。基于浏览器原生 crypto.randomUUID()，
 * 无需引入 nanoid 等第三方库。
 */
export function generateId(): string {
  return crypto.randomUUID();
}
