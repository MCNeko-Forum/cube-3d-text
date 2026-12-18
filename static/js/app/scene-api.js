// 阶段 4：原生 Three.js 场景支持（按需加载，不阻塞首屏）
window.cubeSceneApi = {
  mount: async (container, options) => {
    const { mountCubeScene } = await import('../scene/cube-scene.js');
    return mountCubeScene(container, options);
  },
};
