// 原生渐变材质预设：移植 src/presetMaterials.ts。
export const materialGradientMediumYellow = {
    front: { mode: 'gradient', colorGradualStart: '#ffd07b', colorGradualEnd: '#ffaa00', repeat: 1, offset: 0 },
    back: { mode: 'gradient', colorGradualStart: '#ffd07b', colorGradualEnd: '#ffaa00', repeat: 1, offset: 0 },
    up: { mode: 'color', color: '#553800' },
    down: { mode: 'gradient', colorGradualStart: '#a56c00', colorGradualEnd: '#553800', repeat: 1, offset: 0 },
    left: { mode: 'color', color: '#553800' },
    right: { mode: 'color', color: '#553800' },
    outline: { mode: 'color', color: '#291a00' },
};

export const materialGradientLightBlue = {
    front: { mode: 'gradient', colorGradualStart: '#9ae5ff', colorGradualEnd: '#13b2ff', repeat: 1, offset: 0 },
    back: { mode: 'gradient', colorGradualStart: '#9ae5ff', colorGradualEnd: '#13b2ff', repeat: 1, offset: 0 },
    up: { mode: 'color', color: '#003855' },
    down: { mode: 'gradient', colorGradualStart: '#00649a', colorGradualEnd: '#003855', repeat: 1, offset: 0 },
    left: { mode: 'color', color: '#003855' },
    right: { mode: 'color', color: '#003855' },
    outline: { mode: 'color', color: '#001e2b' },
};

export const presetMaterials = [
    materialGradientMediumYellow,
    materialGradientLightBlue,
];
