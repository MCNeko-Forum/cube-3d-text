// 3D 文字生成器入口：只负责引用各功能模块，具体实现按功能分目录存放。
// 目录约定：
//   app/      启动运行时、对外门面（cubeApp / cubeSceneApi / cubePanelApi）与页面控制器
//   core/     状态 store、事件、消息、预设、工作区等通用模块
//   i18n/     界面词典与翻译
//   panels/   参数面板组件（按需加载）
//   scene/    Three.js 场景与字体渲染
//   vendor/   本地第三方库

import './app/runtime.js';
import './meme-credit.js';
import './app/scene-api.js';
import './app/panels-api.js';
import './app/shell.js';
