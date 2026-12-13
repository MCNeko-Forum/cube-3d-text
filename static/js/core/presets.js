// 原生工作区预设：移植 src/presets.ts。材质仍按需加载，不初始化时批量拉取。
import { materialLoader } from './material-loader.js';

export const PRESET_FONT_ID = 'Minecraft Ten';

export const WORKSPACE_PRESETS = [
    {
        id: 'vanilla_main_menu',
        nameKey: 'presets.vanillaMainMenu',
        fontId: PRESET_FONT_ID,
        materialId: 'cracked',
        preview: ['#c2b7b3', '#6f6a68'],
        lines: [
            { content: 'MINECRAFT', size: 9, depth: 5, y: 8, outlineWidth: 0.6 },
            { content: 'JAVA EDITION', size: 3, depth: 2, y: -4, letterSpacing: 1.4, outlineWidth: 0.5 },
        ],
    },
    {
        id: 'vanilla_bedrock',
        nameKey: 'presets.vanillaBedrock',
        fontId: PRESET_FONT_ID,
        materialId: 'grass',
        preview: ['#8fce55', '#3f6b1f'],
        lines: [
            { content: 'MINECRAFT', size: 9, depth: 5, y: 7, outlineWidth: 0.6 },
            { content: 'BEDROCK EDITION', size: 2.8, depth: 2, y: -4.5, letterSpacing: 1.3, outlineWidth: 0.5 },
        ],
    },
    {
        id: 'golden_title',
        nameKey: 'presets.goldenTitle',
        fontId: PRESET_FONT_ID,
        materialId: 'gold',
        preview: ['#ffd168', '#b57b00'],
        lines: [
            { content: 'MINECRAFT', size: 10, depth: 6, y: 5, outlineWidth: 0.6 },
        ],
    },
    {
        id: 'deep_dark_title',
        nameKey: 'presets.deepDarkTitle',
        fontId: PRESET_FONT_ID,
        materialId: 'deepdark',
        preview: ['#0a6b6e', '#031617'],
        lines: [
            { content: 'MINECRAFT', size: 10, depth: 6, y: 5, outlineWidth: 0.6 },
        ],
    },
    {
        id: 'mcneko_logo',
        nameKey: 'presets.mcnekoLogo',
        fontId: '站酷快乐体',
        materialId: 'mcneko',
        preview: ['#fe6200', '#ffb066'],
        lines: [
            { content: 'MCNeko', size: 10, depth: 4, y: 4, outlineWidth: 0.9 },
        ],
    },
];

export function loadPresetMaterial(preset) {
    return materialLoader.loadMaterial(preset.materialId);
}

export function buildPresetTexts(preset, materials) {
    return preset.lines.map(line => ({
        content: line.content,
        opts: {
            size: line.size,
            depth: line.depth,
            x: 0,
            y: line.y,
            z: 0,
            rotY: 0,
            rotX: 0,
            rotZ: 0,
            materials,
            outlineWidth: line.outlineWidth ?? 0.4,
            letterSpacing: line.letterSpacing ?? 1,
            spacingWidth: 0.2,
        },
        position: [0, 0, 0],
        rotation: [0, 0, 0],
    }));
}
