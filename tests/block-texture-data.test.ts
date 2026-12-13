import assert from "node:assert/strict";
import test from "node:test";
import {
    buildBlockCatalog,
    faceTextureCandidates,
    primaryTextureCandidates,
} from "../static/js/panels/block-texture-data.js";

test("block catalog localizes names and filters entity-only blocks", () => {
    const en = {
        "block.minecraft.stone": "Stone",
        "block.minecraft.oak_stairs": "Oak Stairs",
        "block.minecraft.white_banner": "White Banner",
        "block.minecraft.potted_oak_sapling": "Potted Oak Sapling",
        "item.minecraft.apple": "Apple",
    };
    const zh = {
        "block.minecraft.stone": "石头",
        "block.minecraft.oak_stairs": "橡木楼梯",
    };
    const catalog = buildBlockCatalog(en, zh, "zh_hans");
    assert.deepEqual(catalog, [
        { id: "stone", name: "石头", nameEn: "Stone" },
        { id: "oak_stairs", name: "橡木楼梯", nameEn: "Oak Stairs" },
    ]);
});

test("block catalog keeps only entries with a known texture", () => {
    const en = {
        "block.minecraft.stone": "Stone",
        "block.minecraft.oak_stairs": "Oak Stairs",
        "block.minecraft.white_banner": "White Banner",
        "block.minecraft.potted_oak_sapling": "Potted Oak Sapling",
    };
    const zh = {
        "block.minecraft.stone": "石头",
        "block.minecraft.oak_stairs": "橡木楼梯",
    };
    const catalog = buildBlockCatalog(en, zh, "zh_hans", new Set(["stone", "oak_planks"]));
    assert.deepEqual(catalog, [
        { id: "stone", name: "石头", nameEn: "Stone", texture: "stone" },
        { id: "oak_stairs", name: "橡木楼梯", nameEn: "Oak Stairs", texture: "oak_planks" },
    ]);
});

test("primary texture candidates put shared block textures first", () => {
    assert.deepEqual(primaryTextureCandidates("oak_stairs").slice(0, 2), [
        "oak_planks",
        "oak",
    ]);
    assert.deepEqual(primaryTextureCandidates("stone_brick_stairs").slice(0, 2), [
        "stone_bricks",
        "stone_brick",
    ]);
    assert.deepEqual(primaryTextureCandidates("stone_button").slice(0, 2), [
        "stone",
        "stone_button",
    ]);
    assert.deepEqual(primaryTextureCandidates("oak_door").slice(0, 2), [
        "oak_door_top",
        "oak_door_bottom",
    ]);
    assert.deepEqual(primaryTextureCandidates("white_carpet").slice(0, 2), [
        "white_wool",
        "white_carpet",
    ]);
    assert.deepEqual(primaryTextureCandidates("oak_wood").slice(0, 2), [
        "oak_log",
        "oak_wood",
    ]);
});

test("face texture candidates handle grass, logs and doors", () => {
    assert.equal(faceTextureCandidates("grass_block", "up")[0], "grass_block_top");
    assert.equal(faceTextureCandidates("grass_block", "down")[0], "dirt");
    assert.equal(faceTextureCandidates("grass_block", "front")[0], "grass_block_side");
    assert.equal(faceTextureCandidates("oak_log", "up")[0], "oak_log_top");
    assert.equal(faceTextureCandidates("oak_log", "front")[0], "oak_log");
    assert.equal(faceTextureCandidates("crafting_table", "front")[0], "crafting_table_front");
    assert.equal(faceTextureCandidates("sandstone_stairs", "up")[0], "sandstone_top");
    assert.equal(faceTextureCandidates("quartz_stairs", "down")[0], "quartz_block_bottom");
});
