// 本地静态资源统一按页面 URL 解析，支持部署在 /tools/3dtext/ 等子路径。
// 单元测试可能在没有 DOM 的 Node 环境导入相关模块，此时直接返回路径占位。
export const staticUrl = (path) =>
    typeof document === 'undefined' ? path : new URL(path, document.baseURI).href;
