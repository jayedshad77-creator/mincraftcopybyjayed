import * as THREE from 'three';

function createPixelTexture(baseColor, noiseColor, pattern = 'noise', isTransparent = false) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 16, 16); ctx.fillStyle = noiseColor;
    
    if (pattern === 'stone') {
        for(let i=0; i<40; i++) ctx.fillRect(Math.random()*16, Math.random()*16, 2, 2);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(0, 0, 16, 1); ctx.fillRect(0, 8, 16, 1); ctx.fillRect(0, 0, 1, 8);  ctx.fillRect(8, 8, 1, 8);
    } else if (pattern === 'wood') {
        for(let y=0; y<16; y++) { if(Math.random() > 0.3) ctx.fillRect(Math.random()*16, y, 1, Math.random()*4+2); }
    } else if (pattern === 'planks') {
        ctx.fillStyle = noiseColor; for(let i=0; i<30; i++) ctx.fillRect(Math.random()*16, Math.random()*16, 3, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.4)'; 
        ctx.fillRect(0, 3, 16, 1); ctx.fillRect(0, 7, 16, 1); ctx.fillRect(0, 11, 16, 1); ctx.fillRect(0, 15, 16, 1);
    } else if (pattern === 'leaves') {
        for(let i=0; i<60; i++) ctx.fillRect(Math.random()*16, Math.random()*16, 2, 2);
        ctx.clearRect(Math.random()*16, Math.random()*16, 2, 2); ctx.clearRect(Math.random()*16, Math.random()*16, 2, 2); ctx.clearRect(Math.random()*16, Math.random()*16, 2, 2);
    } else if (pattern === 'cactus') {
        for(let i=0; i<30; i++) ctx.fillRect(Math.random()*16, Math.random()*16, 1, 2); 
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; 
        ctx.fillRect(0,0,1,16); ctx.fillRect(4,0,1,16); ctx.fillRect(8,0,1,16); ctx.fillRect(12,0,1,16);
    } else if (pattern === 'water') {
        ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 16, 16); ctx.fillStyle = noiseColor;
        for(let i=0; i<15; i++) ctx.fillRect(Math.random()*16, Math.random()*16, Math.random()*4+2, 1);
    } else if (pattern === 'farmland') {
        ctx.fillStyle = '#4a2d18'; ctx.fillRect(0, 0, 16, 16); ctx.fillStyle = '#38200f'; 
        ctx.fillRect(0, 2, 16, 2); ctx.fillRect(0, 6, 16, 2); ctx.fillRect(0, 10, 16, 2); ctx.fillRect(0, 14, 16, 2);
    } else if (pattern === 'path') {
        ctx.fillStyle = '#c2a077'; ctx.fillRect(0, 0, 16, 16); ctx.fillStyle = '#a6855e';
        for(let i = 0; i < 40; i++) ctx.fillRect(Math.random() * 16, Math.random() * 16, 2, 2);
    } else {
        for(let i = 0; i < 50; i++) ctx.fillRect(Math.random() * 16, Math.random() * 16, Math.random() * 2 + 1, Math.random() * 2 + 1);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter; texture.minFilter = THREE.NearestFilter;
    texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping;
    return { texture, iconURI: canvas.toDataURL('image/png') };
}

function createItemIcon(typeColor) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#6b4226'; for(let i=4; i<12; i++) ctx.fillRect(i, 15-i, 2, 2);
    if(typeColor) { ctx.fillStyle = typeColor; ctx.fillRect(10, 2, 4, 4); ctx.fillRect(8, 0, 8, 4); }
    return { texture: null, iconURI: canvas.toDataURL('image/png') };
}

function createToolIcon(type, materialColor) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#6b4226'; 
    if (type === 'sword') {
        for(let i=3; i<12; i++) ctx.fillRect(i, 15-i, 2, 2);
        ctx.fillStyle = '#4a2d18'; ctx.fillRect(4, 11, 4, 2); ctx.fillRect(3, 10, 2, 4); 
        ctx.fillStyle = materialColor;
        for(let i=5; i<15; i++) ctx.fillRect(i, 14-i, 2, 2); 
    } else {
        for(let i=3; i<10; i++) ctx.fillRect(i, 15-i, 2, 2); 
        ctx.fillStyle = materialColor;
        if (type === 'pickaxe') { ctx.fillRect(8, 2, 6, 2); ctx.fillRect(6, 4, 2, 6); ctx.fillRect(10, 0, 4, 4); }
        if (type === 'axe') { ctx.fillRect(8, 2, 5, 5); ctx.fillRect(10, 0, 4, 4); }
        if (type === 'shovel') { ctx.fillRect(10, 2, 4, 4); ctx.fillRect(12, 0, 4, 2); }
        if (type === 'hoe') { ctx.fillRect(8, 2, 6, 2); ctx.fillRect(6, 4, 2, 2); } 
    }
    return { texture: null, iconURI: canvas.toDataURL('image/png') };
}

function createFoodIcon(color, isBread = false) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    if (isBread) {
        ctx.fillStyle = '#cda87c'; ctx.fillRect(2, 6, 12, 6); ctx.fillStyle = '#855e42'; ctx.fillRect(3, 5, 10, 1); ctx.fillRect(2, 12, 12, 1);
    } else {
        ctx.fillStyle = color; ctx.fillRect(4, 5, 8, 8); ctx.fillStyle = '#2d7a2d'; ctx.fillRect(7, 2, 2, 3); 
    }
    return { texture: null, iconURI: canvas.toDataURL('image/png') };
}

function createSeedIcon() {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#55aa55'; ctx.fillRect(6, 8, 2, 2); ctx.fillRect(9, 10, 2, 2); ctx.fillRect(5, 11, 2, 2);
    return { texture: null, iconURI: canvas.toDataURL('image/png') };
}

function createCropBlockTexture(stage, color) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 16, 16); ctx.fillStyle = color;
    const height = stage === 1 ? 4 : (stage === 2 ? 8 : 14);
    for(let i=0; i<20 + (stage*10); i++) ctx.fillRect(Math.random()*16, 16 - Math.random()*height, 1, Math.random()*3+1);
    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter; texture.minFilter = THREE.NearestFilter;
    texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping;
    return { texture, iconURI: canvas.toDataURL('image/png') };
}

function createOreTexture(stoneColor, fleckColor) {
    const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
    ctx.fillStyle = stoneColor; ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#696969'; for(let i=0; i<40; i++) ctx.fillRect(Math.random()*16, Math.random()*16, 2, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, 16, 1); ctx.fillRect(0, 8, 16, 1); ctx.fillRect(0, 0, 1, 8); ctx.fillRect(8, 8, 1, 8);
    ctx.fillStyle = fleckColor; for(let i=0; i<15; i++) ctx.fillRect(Math.random()*14+1, Math.random()*14+1, 2, 2);
    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter; texture.minFilter = THREE.NearestFilter;
    texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping;
    return { texture, iconURI: canvas.toDataURL('image/png') };
}

export const BLOCK = { 
    GRASS: 0, DIRT: 1, STONE: 2, WOOD: 3, LEAVES: 4, PLANKS: 5, STICKS: 6, APPLE: 10,
    SAND: 11, CACTUS: 12, SNOW: 13, SNOWY_LEAVES: 14, JUNGLE_WOOD: 15, JUNGLE_LEAVES: 16, WATER: 17,
    LAVA: 18, ORE_COAL: 19, ORE_IRON: 20, ORE_GOLD: 21, ORE_DIAMOND: 22, BEDROCK: 23,
    
    W_PICK: 30, W_AXE: 31, W_SHOVEL: 32, W_SWORD: 33,
    S_PICK: 34, S_AXE: 35, S_SHOVEL: 36, S_SWORD: 37,
    I_PICK: 38, I_AXE: 39, I_SHOVEL: 40, I_SWORD: 41,
    G_PICK: 42, G_AXE: 43, G_SHOVEL: 44, G_SWORD: 45,
    D_PICK: 46, D_AXE: 47, D_SHOVEL: 48, D_SWORD: 49,

    W_HOE: 50, S_HOE: 51, I_HOE: 52, G_HOE: 53, D_HOE: 54,
    FARMLAND: 55,
    WHEAT_1: 56, WHEAT_2: 57, WHEAT_3: 58, WHEAT_ITEM: 59, SEEDS_WHEAT: 60, BREAD: 61,
    CARROT_1: 62, CARROT_2: 63, CARROT_3: 64, CARROT_ITEM: 65,
    POTATO_1: 66, POTATO_2: 67, POTATO_3: 68, POTATO_ITEM: 69,
    
    PATH: 70, EMERALD: 71
};

export const CROP_BLOCKS = [BLOCK.WHEAT_1, BLOCK.WHEAT_2, BLOCK.WHEAT_3, BLOCK.CARROT_1, BLOCK.CARROT_2, BLOCK.CARROT_3, BLOCK.POTATO_1, BLOCK.POTATO_2, BLOCK.POTATO_3];
export const PLACEABLE_BLOCKS = [
    BLOCK.GRASS, BLOCK.DIRT, BLOCK.STONE, BLOCK.WOOD, BLOCK.LEAVES, BLOCK.PLANKS, BLOCK.SAND, BLOCK.CACTUS, 
    BLOCK.SNOW, BLOCK.SNOWY_LEAVES, BLOCK.JUNGLE_WOOD, BLOCK.JUNGLE_LEAVES, BLOCK.WATER, BLOCK.LAVA,
    BLOCK.ORE_COAL, BLOCK.ORE_IRON, BLOCK.ORE_GOLD, BLOCK.ORE_DIAMOND, BLOCK.BEDROCK, BLOCK.FARMLAND, ...CROP_BLOCKS,
    BLOCK.PATH
];

const BLOCK_COLORS = { 
    [BLOCK.GRASS]: 0x55aa55, [BLOCK.DIRT]: 0x8B4513, [BLOCK.STONE]: 0x808080, [BLOCK.WOOD]: 0x4a2d18, [BLOCK.LEAVES]: 0x2d7a2d, [BLOCK.PLANKS]: 0xcda87c,
    [BLOCK.SAND]: 0xeedd88, [BLOCK.CACTUS]: 0x228822, [BLOCK.SNOW]: 0xffffff, [BLOCK.SNOWY_LEAVES]: 0x88ccaa, [BLOCK.JUNGLE_WOOD]: 0x3a200a, [BLOCK.JUNGLE_LEAVES]: 0x1a5a1a, 
    [BLOCK.WATER]: 0x3366cc, [BLOCK.LAVA]: 0xff5500, [BLOCK.ORE_COAL]: 0x222222, [BLOCK.ORE_IRON]: 0xffddaa, [BLOCK.ORE_GOLD]: 0xffdd00, [BLOCK.ORE_DIAMOND]: 0x00ffff, [BLOCK.BEDROCK]: 0x222222,
    [BLOCK.FARMLAND]: 0x4a2d18, [BLOCK.PATH]: 0xc2a077
};

const generatedAssets = {
    [BLOCK.GRASS]: createPixelTexture('#55aa55', '#449944', 'noise'),
    [BLOCK.DIRT]: createPixelTexture('#8B4513', '#70380f', 'noise'),
    [BLOCK.STONE]: createPixelTexture('#808080', '#696969', 'stone'),
    [BLOCK.WOOD]: createPixelTexture('#4a2d18', '#38200f', 'wood'),
    [BLOCK.LEAVES]: createPixelTexture('#2d7a2d', '#1e541e', 'leaves', true),
    [BLOCK.PLANKS]: createPixelTexture('#cda87c', '#b38d5f', 'planks'),
    [BLOCK.SAND]: createPixelTexture('#eedd88', '#ccbb66', 'noise'),
    [BLOCK.CACTUS]: createPixelTexture('#228822', '#115511', 'cactus'),
    [BLOCK.SNOW]: createPixelTexture('#ffffff', '#eeeeee', 'noise'),
    [BLOCK.SNOWY_LEAVES]: createPixelTexture('#ffffff', '#2d7a2d', 'leaves', true),
    [BLOCK.JUNGLE_WOOD]: createPixelTexture('#3a200a', '#251505', 'wood'),
    [BLOCK.JUNGLE_LEAVES]: createPixelTexture('#1a5a1a', '#103a10', 'leaves', true),
    [BLOCK.WATER]: createPixelTexture('rgba(50, 100, 200, 0.7)', 'rgba(255, 255, 255, 0.3)', 'water', true),
    [BLOCK.LAVA]: createPixelTexture('#ff4400', '#ff8800', 'water', false),
    [BLOCK.ORE_COAL]: createOreTexture('#808080', '#111111'),
    [BLOCK.ORE_IRON]: createOreTexture('#808080', '#eebbaa'),
    [BLOCK.ORE_GOLD]: createOreTexture('#808080', '#ffcc00'),
    [BLOCK.ORE_DIAMOND]: createOreTexture('#808080', '#33ffff'),
    [BLOCK.BEDROCK]: createPixelTexture('#222222', '#111111', 'stone'), 
    [BLOCK.APPLE]: createFoodIcon('#ff3333'),
    [BLOCK.STICKS]: createItemIcon(null),
    
    [BLOCK.W_PICK]: createToolIcon('pickaxe', '#855e42'), [BLOCK.W_AXE]: createToolIcon('axe', '#855e42'), [BLOCK.W_SHOVEL]: createToolIcon('shovel', '#855e42'), [BLOCK.W_SWORD]: createToolIcon('sword', '#855e42'),
    [BLOCK.S_PICK]: createToolIcon('pickaxe', '#808080'), [BLOCK.S_AXE]: createToolIcon('axe', '#808080'), [BLOCK.S_SHOVEL]: createToolIcon('shovel', '#808080'), [BLOCK.S_SWORD]: createToolIcon('sword', '#808080'),
    [BLOCK.I_PICK]: createToolIcon('pickaxe', '#ced4da'), [BLOCK.I_AXE]: createToolIcon('axe', '#ced4da'), [BLOCK.I_SHOVEL]: createToolIcon('shovel', '#ced4da'), [BLOCK.I_SWORD]: createToolIcon('sword', '#ced4da'),
    [BLOCK.G_PICK]: createToolIcon('pickaxe', '#ffd700'), [BLOCK.G_AXE]: createToolIcon('axe', '#ffd700'), [BLOCK.G_SHOVEL]: createToolIcon('shovel', '#ffd700'), [BLOCK.G_SWORD]: createToolIcon('sword', '#ffd700'),
    [BLOCK.D_PICK]: createToolIcon('pickaxe', '#00f5ff'), [BLOCK.D_AXE]: createToolIcon('axe', '#00f5ff'), [BLOCK.D_SHOVEL]: createToolIcon('shovel', '#00f5ff'), [BLOCK.D_SWORD]: createToolIcon('sword', '#00f5ff'),
    
    [BLOCK.W_HOE]: createToolIcon('hoe', '#855e42'), [BLOCK.S_HOE]: createToolIcon('hoe', '#808080'), [BLOCK.I_HOE]: createToolIcon('hoe', '#ced4da'), [BLOCK.G_HOE]: createToolIcon('hoe', '#ffd700'), [BLOCK.D_HOE]: createToolIcon('hoe', '#00f5ff'),
    [BLOCK.FARMLAND]: createPixelTexture('#4a2d18', '#38200f', 'farmland'),
    
    [BLOCK.WHEAT_1]: createCropBlockTexture(1, '#55aa55'), [BLOCK.WHEAT_2]: createCropBlockTexture(2, '#99cc55'), [BLOCK.WHEAT_3]: createCropBlockTexture(3, '#ddcc55'),
    [BLOCK.CARROT_1]: createCropBlockTexture(1, '#55aa55'), [BLOCK.CARROT_2]: createCropBlockTexture(2, '#2d7a2d'), [BLOCK.CARROT_3]: createCropBlockTexture(3, '#ffaa00'),
    [BLOCK.POTATO_1]: createCropBlockTexture(1, '#55aa55'), [BLOCK.POTATO_2]: createCropBlockTexture(2, '#2d7a2d'), [BLOCK.POTATO_3]: createCropBlockTexture(3, '#ccbb99'),
    
    [BLOCK.WHEAT_ITEM]: createItemIcon('#ddcc55'), [BLOCK.SEEDS_WHEAT]: createSeedIcon(), [BLOCK.BREAD]: createFoodIcon(null, true),
    [BLOCK.CARROT_ITEM]: createFoodIcon('#ffaa00'), [BLOCK.POTATO_ITEM]: createFoodIcon('#ccbb99'),
    
    [BLOCK.PATH]: createPixelTexture('#c2a077', '#a6855e', 'path'),
    [BLOCK.EMERALD]: createItemIcon('#00ff55')
};

const TEXTURES = {};
export const ICONS = {};
Object.keys(generatedAssets).forEach(key => {
    if(generatedAssets[key].texture) TEXTURES[key] = generatedAssets[key].texture;
    ICONS[key] = generatedAssets[key].iconURI;
});

class SimpleNoise {
    static random(x, z) { return Math.sin(x * 12.9898 + z * 78.233) * 43758.5453123 - Math.floor(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453123); }
    static get(x, z) {
        const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
        const ux = fx * fx * (3.0 - 2.0 * fx), uz = fz * fz * (3.0 - 2.0 * fz);
        return SimpleNoise.random(ix, iz) + ux * (SimpleNoise.random(ix+1, iz) - SimpleNoise.random(ix, iz)) + uz * (SimpleNoise.random(ix, iz+1) - SimpleNoise.random(ix, iz)) + ux * uz * (SimpleNoise.random(ix, iz) - SimpleNoise.random(ix+1, iz) - SimpleNoise.random(ix, iz+1) + SimpleNoise.random(ix+1, iz+1));
    }
    static random3D(x, y, z) { const val = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return val - Math.floor(val); }
    static get3D(x, y, z) {
        const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
        const fx = x - ix, fy = y - iy, fz = z - iz;
        const ux = fx * fx * (3.0 - 2.0 * fx); const uy = fy * fy * (3.0 - 2.0 * fy); const uz = fz * fz * (3.0 - 2.0 * fz);
        const r = SimpleNoise.random3D;
        const mix1 = r(ix, iy, iz) * (1-ux) + r(ix+1, iy, iz) * ux; const mix2 = r(ix, iy+1, iz) * (1-ux) + r(ix+1, iy+1, iz) * ux;
        const mix3 = r(ix, iy, iz+1) * (1-ux) + r(ix+1, iy, iz+1) * ux; const mix4 = r(ix, iy+1, iz+1) * (1-ux) + r(ix+1, iy+1, iz+1) * ux;
        const mix5 = mix1 * (1-uy) + mix2 * uy; const mix6 = mix3 * (1-uy) + mix4 * uy;
        return mix5 * (1-uz) + mix6 * uz;
    }
}

const CHUNK_SIZE = 16;
const WATER_LEVEL = -5; 

class Chunk {
    constructor(scene, cx, cz, geometry, world) {
        this.scene = scene; this.cx = cx; this.cz = cz; this.geometry = geometry; this.world = world;
        this.blocks = new Map(); this.meshes = {}; this.isDirty = false;
        
        this.generate(); 
        this.applyModifications(); 
        this.buildMeshes();
    }

    generate() {
        const startX = this.cx * CHUNK_SIZE; const startZ = this.cz * CHUNK_SIZE;
        let isVillageChunk = false;
        let villageY = 0;

        for (let x = 0; x < CHUNK_SIZE; x++) {
            for (let z = 0; z < CHUNK_SIZE; z++) {
                const worldX = startX + x; const worldZ = startZ + z;
                const temp = SimpleNoise.get(worldX * 0.003, worldZ * 0.003);
                const moist = SimpleNoise.get(worldX * 0.003 + 100, worldZ * 0.003 + 100);
                const mountE = SimpleNoise.get(worldX * 0.005 + 500, worldZ * 0.005 + 500);
                const baseE = SimpleNoise.get(worldX * 0.01, worldZ * 0.01);
                
                const riverNoise = Math.abs(SimpleNoise.get(worldX * 0.004 + 300, worldZ * 0.004 + 300));
                const lakeNoise = SimpleNoise.get(worldX * 0.01 + 600, worldZ * 0.01 + 600);

                let elevation = baseE * 15; 
                if (mountE > 0.6) elevation += Math.pow((mountE - 0.6) * 2.5, 2) * 20; 
                if (temp > 0.6 && moist < 0.4 && mountE <= 0.6) elevation = baseE * 8; 

                if (riverNoise < 0.05) elevation -= (0.05 - riverNoise) * 200; 
                if (lakeNoise > 0.7) elevation -= (lakeNoise - 0.7) * 50;

                const surfaceY = Math.floor(elevation - 10); 
                
                let biome = 'plains';
                if (mountE > 0.75) biome = 'mountain';
                else if (temp < 0.3) biome = 'snowy';
                else if (temp > 0.6) {
                    if (moist < 0.4) biome = 'desert';
                    else biome = 'jungle';
                } else if (moist > 0.5) biome = 'forest';

                if (x === 8 && z === 8 && surfaceY > WATER_LEVEL + 1 && (biome === 'plains' || biome === 'desert')) {
                    if (Math.random() < 1.0) { 
                        isVillageChunk = true; 
                        villageY = surfaceY; 
                    }
                }

                let topBlock = BLOCK.GRASS; let subBlock = BLOCK.DIRT;
                if (surfaceY < WATER_LEVEL + 2 && biome !== 'snowy') { topBlock = BLOCK.SAND; subBlock = BLOCK.SAND; } 
                else if (biome === 'desert') { topBlock = BLOCK.SAND; subBlock = BLOCK.SAND; }
                else if (biome === 'snowy') { topBlock = BLOCK.SNOW; subBlock = BLOCK.DIRT; }
                else if (biome === 'mountain' && surfaceY > 20) { topBlock = BLOCK.SNOW; subBlock = BLOCK.STONE; }
                else if (biome === 'mountain') { topBlock = BLOCK.STONE; subBlock = BLOCK.STONE; }

                for (let y = -64; y <= surfaceY; y++) {
                    if (y === surfaceY) {
                        this.setBlock(worldX, y, worldZ, topBlock);
                        
                        if (y >= WATER_LEVEL && x > 2 && x < 13 && z > 2 && z < 13 && !isVillageChunk) {
                            const r = Math.random();
                            if (topBlock === BLOCK.GRASS && biome === 'forest' && r < 0.06) this.generateTree(worldX, y + 1, worldZ, 'normal');
                            else if (topBlock === BLOCK.GRASS && biome === 'jungle' && r < 0.1) this.generateTree(worldX, y + 1, worldZ, 'jungle');
                            else if (topBlock === BLOCK.GRASS && biome === 'plains' && r < 0.005) this.generateTree(worldX, y + 1, worldZ, 'normal');
                            else if (topBlock === BLOCK.SAND && biome === 'desert' && y > WATER_LEVEL + 2 && r < 0.02) this.generateCactus(worldX, y + 1, worldZ);
                            else if (topBlock === BLOCK.SNOW && biome === 'snowy' && r < 0.03) this.generateTree(worldX, y + 1, worldZ, 'snowy');
                        }
                    } else if (y > surfaceY - 4) {
                        this.setBlock(worldX, y, worldZ, subBlock);
                    } else {
                        let blockType = BLOCK.STONE;
                        if (y === -64) { blockType = BLOCK.BEDROCK; } 
                        else if (y < -60 && Math.random() < 0.5) { blockType = BLOCK.BEDROCK; } 
                        else {
                            const rand = Math.random();
                            if (rand < 0.02) blockType = BLOCK.ORE_COAL;
                            else if (y < -10 && rand < 0.03) blockType = BLOCK.ORE_IRON;
                            else if (y < -30 && rand < 0.035) blockType = BLOCK.ORE_GOLD;
                            else if (y < -45 && rand < 0.037) blockType = BLOCK.ORE_DIAMOND;
                        }

                        const tunnelNoise = Math.abs(SimpleNoise.get3D(worldX * 0.08, y * 0.08, worldZ * 0.08) - 0.5);
                        const cavernNoise = SimpleNoise.get3D(worldX * 0.04, y * 0.04, worldZ * 0.04);
                        
                        let isCave = false;
                        if (blockType !== BLOCK.BEDROCK) {
                            if (tunnelNoise < 0.08) isCave = true; 
                            if (cavernNoise > 0.65) isCave = true; 
                        }

                        if (isCave) {
                            if (y <= -54) { this.setBlock(worldX, y, worldZ, BLOCK.LAVA); } 
                            else if (y <= -30 && cavernNoise > 0.75) { this.setBlock(worldX, y, worldZ, BLOCK.WATER); }
                        } else {
                            this.setBlock(worldX, y, worldZ, blockType);
                        }
                    }
                }

                if (surfaceY < WATER_LEVEL) {
                    for (let y = surfaceY + 1; y <= WATER_LEVEL; y++) { this.setBlock(worldX, y, worldZ, BLOCK.WATER); }
                }

                const islandNoise = SimpleNoise.get(worldX * 0.03 + 800, worldZ * 0.03 + 800);
                if (islandNoise > 0.82) {
                    const thickness = Math.floor((islandNoise - 0.82) * 40);
                    const islandCenterY = 45 + Math.floor(SimpleNoise.get(worldX * 0.01, worldZ * 0.01) * 10);
                    const bottomY = islandCenterY - Math.floor(thickness / 2);
                    const topY = islandCenterY + Math.floor(thickness / 2);
                    for (let y = bottomY; y <= topY; y++) {
                        if (y === topY) {
                            this.setBlock(worldX, y, worldZ, BLOCK.GRASS);
                            if (Math.random() < 0.05 && x > 2 && x < 13 && z > 2 && z < 13) this.generateTree(worldX, y + 1, worldZ, 'normal');
                        } else if (y > topY - 2) { this.setBlock(worldX, y, worldZ, BLOCK.DIRT); } 
                        else { this.setBlock(worldX, y, worldZ, BLOCK.STONE); }
                    }
                }
            }
        }

        if (isVillageChunk) {
            const vx = startX + 8; const vz = startZ + 8;
            
            for (let i=-2; i<=2; i++) {
                for (let j=-2; j<=2; j++) {
                    this.setBlock(vx+i, villageY, vz+j, BLOCK.STONE);
                    if (Math.abs(i) === 2 || Math.abs(j) === 2) this.setBlock(vx+i, villageY+1, vz+j, BLOCK.STONE);
                    else this.setBlock(vx+i, villageY+1, vz+j, BLOCK.WATER);
                }
            }

            for(let i=-6; i<=6; i++) {
                this.setBlock(vx+i, villageY, vz-3, BLOCK.PATH);
                this.setBlock(vx-3, villageY, vz+i, BLOCK.PATH);
            }

            this.generateHouse(vx+3, villageY, vz+3);
            if (this.world.entityManager) this.world.entityManager.spawnVillager(vx+4, villageY+1, vz+4, 'blacksmith', {x: vx+4, y: villageY+1, z: vz+4});
            
            this.generateHouse(vx-7, villageY, vz+3);
            if (this.world.entityManager) this.world.entityManager.spawnVillager(vx-6, villageY+1, vz+4, 'librarian', {x: vx-6, y: villageY+1, z: vz+4});

            for(let fX=vx+3; fX<=vx+6; fX++) {
                for(let fZ=vz-7; fZ<=vz-4; fZ++) {
                    this.setBlock(fX, villageY, fZ, BLOCK.FARMLAND);
                    this.setBlock(fX, villageY+1, fZ, BLOCK.WHEAT_3);
                }
            }
            this.setBlock(vx+4, villageY, vz-5, BLOCK.WATER); 
            if (this.world.entityManager) this.world.entityManager.spawnVillager(vx+5, villageY+1, vz-6, 'farmer', {x: vx+5, y: villageY+1, z: vz-6});
        }

        for (let x = 0; x < CHUNK_SIZE; x++) {
            for (let z = 0; z < CHUNK_SIZE; z++) {
                const worldX = startX + x; const worldZ = startZ + z;
                for (let y = -63; y <= 0; y++) {
                    if (!this.getBlock(worldX, y, worldZ)) { 
                        if (this.getBlock(worldX, y + 1, worldZ) === BLOCK.STONE && Math.random() < 0.05) {
                            this.setBlock(worldX, y, worldZ, BLOCK.STONE); 
                        }
                        if (this.getBlock(worldX, y - 1, worldZ) === BLOCK.STONE && Math.random() < 0.05) {
                            this.setBlock(worldX, y, worldZ, BLOCK.STONE); 
                        }
                    }
                }
            }
        }
    }

    generateHouse(x, y, z) {
        for (let hx=0; hx<4; hx++) {
            for (let hz=0; hz<4; hz++) {
                for (let hy=1; hy<=4; hy++) {
                    if (hy === 4) {
                        this.setBlock(x+hx, y+hy, z+hz, BLOCK.WOOD); 
                    } else if (hx === 0 || hx === 3 || hz === 0 || hz === 3) {
                        if (hx === 1 && hz === 0 && hy === 1) continue; 
                        this.setBlock(x+hx, y+hy, z+hz, BLOCK.PLANKS); 
                    }
                }
                this.setBlock(x+hx, y, z+hz, BLOCK.PLANKS); 
            }
        }
    }

    generateTree(x, y, z, type) {
        if (type === 'jungle') {
            const height = Math.floor(Math.random() * 5) + 6; 
            for(let i = 0; i < height; i++) this.setBlock(x, y + i, z, BLOCK.JUNGLE_WOOD);
            const leafBottom = y + height - 3;
            for(let lx = x - 3; lx <= x + 3; lx++) {
                for(let lz = z - 3; lz <= z + 3; lz++) {
                    for(let ly = leafBottom; ly <= leafBottom + 4; ly++) {
                        if (Math.abs(lx - x) + Math.abs(ly - (leafBottom + 1)) + Math.abs(lz - z) <= 4) {
                            if (!this.getBlock(lx, ly, lz)) this.setBlock(lx, ly, lz, BLOCK.JUNGLE_LEAVES);
                        }
                    }
                }
            }
        } else if (type === 'snowy') {
            const height = Math.floor(Math.random() * 3) + 4; 
            for(let i = 0; i < height; i++) this.setBlock(x, y + i, z, BLOCK.WOOD);
            const leafBottom = y + height - 2;
            for(let lx = x - 2; lx <= x + 2; lx++) {
                for(let lz = z - 2; lz <= z + 2; lz++) {
                    for(let ly = leafBottom; ly <= leafBottom + 3; ly++) {
                        if (Math.abs(lx - x) + Math.abs(ly - (leafBottom + 1)) + Math.abs(lz - z) <= 3) {
                            if (!this.getBlock(lx, ly, lz)) this.setBlock(lx, ly, lz, BLOCK.SNOWY_LEAVES);
                        }
                    }
                }
            }
        } else {
            const height = Math.floor(Math.random() * 2) + 4; 
            for(let i = 0; i < height; i++) this.setBlock(x, y + i, z, BLOCK.WOOD);
            const leafBottom = y + height - 2;
            for(let lx = x - 2; lx <= x + 2; lx++) {
                for(let lz = z - 2; lz <= z + 2; lz++) {
                    for(let ly = leafBottom; ly <= leafBottom + 3; ly++) {
                        if (Math.abs(lx - x) + Math.abs(ly - (leafBottom + 1)) + Math.abs(lz - z) <= 3) {
                            if (!this.getBlock(lx, ly, lz)) this.setBlock(lx, ly, lz, BLOCK.LEAVES);
                        }
                    }
                }
            }
        }
    }

    generateCactus(x, y, z) {
        const height = Math.floor(Math.random() * 2) + 2; 
        for(let i = 0; i < height; i++) this.setBlock(x, y + i, z, BLOCK.CACTUS);
    }

    applyModifications() {
        const startX = this.cx * CHUNK_SIZE; const endX = startX + CHUNK_SIZE - 1;
        const startZ = this.cz * CHUNK_SIZE; const endZ = startZ + CHUNK_SIZE - 1;
        if (this.world && this.world.modifiedBlocks) {
            for (const [key, type] of this.world.modifiedBlocks.entries()) {
                const [bx, by, bz] = key.split(',').map(Number);
                if (bx >= startX && bx <= endX && bz >= startZ && bz <= endZ) {
                    if (type === -1) this.blocks.delete(key); 
                    else this.blocks.set(key, type); 
                }
            }
        }
    }

    setBlock(x, y, z, type) { this.blocks.set(`${Math.round(x)},${Math.round(y)},${Math.round(z)}`, type); this.isDirty = true; }
    getBlock(x, y, z) { const key = `${Math.round(x)},${Math.round(y)},${Math.round(z)}`; return this.blocks.has(key) ? this.blocks.get(key) : null; }
    removeBlock(x, y, z) {
        const key = `${Math.round(x)},${Math.round(y)},${Math.round(z)}`;
        if (this.blocks.has(key)) { const type = this.blocks.get(key); this.blocks.delete(key); this.isDirty = true; return type; } return null;
    }

    buildMeshes() {
        Object.values(this.meshes).forEach(mesh => { this.scene.remove(mesh); mesh.dispose(); });
        this.meshes = {};
        const typeCounts = {}; PLACEABLE_BLOCKS.forEach(t => typeCounts[t] = 0);
        this.blocks.forEach(type => { if(typeCounts[type] !== undefined) typeCounts[type]++; });

        PLACEABLE_BLOCKS.forEach(type => {
            if (typeCounts[type] > 0) {
                const isTransparent = [BLOCK.LEAVES, BLOCK.SNOWY_LEAVES, BLOCK.JUNGLE_LEAVES, BLOCK.WATER, ...CROP_BLOCKS].includes(type);
                const isWater = type === BLOCK.WATER;
                const isLava = type === BLOCK.LAVA;
                
                const material = new THREE.MeshLambertMaterial({ 
                    map: TEXTURES[type], 
                    transparent: isTransparent, 
                    opacity: isWater ? 0.7 : 1.0,
                    alphaTest: isTransparent && !isWater ? 0.5 : 0,
                    emissive: isLava ? new THREE.Color(0x441100) : new THREE.Color(0x000000) 
                });
                
                const mesh = new THREE.InstancedMesh(this.geometry, material, typeCounts[type]);
                mesh.count = 0; this.scene.add(mesh); this.meshes[type] = mesh;
            }
        });

        const dummy = new THREE.Object3D();
        const dummyColor = new THREE.Color();
        
        this.blocks.forEach((type, key) => {
            if(this.meshes[type]) {
                const [bx, by, bz] = key.split(',').map(Number);
                dummy.position.set(bx, by, bz); dummy.updateMatrix();
                
                if (type === BLOCK.GRASS || type === BLOCK.LEAVES || type === BLOCK.JUNGLE_LEAVES) {
                    const temp = SimpleNoise.get(bx * 0.003, bz * 0.003);
                    const moist = SimpleNoise.get(bx * 0.003 + 100, bz * 0.003 + 100);
                    const hue = 0.25 + (moist * 0.1) + (temp < 0.3 ? 0.05 : 0);
                    const sat = temp < 0.3 ? 0.2 : 0.4 + (moist * 0.4);
                    const lit = 0.4 + (temp > 0.6 && moist < 0.4 ? 0.1 : 0);
                    dummyColor.setHSL(hue, sat, lit);
                    this.meshes[type].setColorAt(this.meshes[type].count, dummyColor);
                } else {
                    dummyColor.setHex(0xffffff);
                    this.meshes[type].setColorAt(this.meshes[type].count, dummyColor);
                }

                this.meshes[type].setMatrixAt(this.meshes[type].count, dummy.matrix);
                this.meshes[type].count++;
            }
        });
        
        Object.values(this.meshes).forEach(mesh => {
            mesh.instanceMatrix.needsUpdate = true;
            if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        });
        this.isDirty = false;
    }

    dispose() { Object.values(this.meshes).forEach(mesh => { this.scene.remove(mesh); mesh.dispose(); }); this.blocks.clear(); }
}

export class WeatherManager {
    constructor(scene, world) {
        this.scene = scene;
        this.world = world;
        this.currentWeather = 'clear'; 
        this.timer = 0;
        this.weatherDuration = 60; 

        const rainGeo = new THREE.BoxGeometry(0.05, 1.0, 0.05);
        const rainMat = new THREE.MeshBasicMaterial({ color: 0x55aaff, transparent: true, opacity: 0.6 });
        this.rainMesh = new THREE.InstancedMesh(rainGeo, rainMat, 2000);
        this.rainMesh.visible = false;
        this.rainMesh.frustumCulled = false;
        this.scene.add(this.rainMesh);

        const snowGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const snowMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 });
        this.snowMesh = new THREE.InstancedMesh(snowGeo, snowMat, 2000);
        this.snowMesh.visible = false;
        this.snowMesh.frustumCulled = false;
        this.scene.add(this.snowMesh);

        this.particleData = [];
        for (let i = 0; i < 2000; i++) {
            this.particleData.push({ x: 0, y: 0, z: 0, speed: 0, offset: Math.random() * Math.PI * 2 });
        }
        this.dummy = new THREE.Object3D();
    }

    update(delta, player) {
        this.timer -= delta;
        if (this.timer <= 0) this.changeWeather();

        const px = player.camera.position.x;
        const py = player.camera.position.y;
        const pz = player.camera.position.z;

        if (this.currentWeather === 'rain' || this.currentWeather === 'storm') {
            this.rainMesh.visible = true;
            this.snowMesh.visible = false;
            this.animateParticles(this.rainMesh, this.particleData, px, py, pz, delta, true);
        } else if (this.currentWeather === 'snow') {
            this.rainMesh.visible = false;
            this.snowMesh.visible = true;
            this.animateParticles(this.snowMesh, this.particleData, px, py, pz, delta, false);
            this.accumulateSnow(px, pz);
        } else {
            this.rainMesh.visible = false;
            this.snowMesh.visible = false;
        }
    }

    changeWeather() {
        const r = Math.random();
        if (r < 0.5) this.currentWeather = 'clear';
        else if (r < 0.7) this.currentWeather = 'rain';
        else if (r < 0.85) this.currentWeather = 'snow';
        else this.currentWeather = 'storm';
        
        this.weatherDuration = 60 + Math.random() * 60; 
        this.timer = this.weatherDuration;

        for (let i = 0; i < 2000; i++) {
            this.particleData[i].x = (Math.random() - 0.5) * 40;
            this.particleData[i].y = Math.random() * 30;
            this.particleData[i].z = (Math.random() - 0.5) * 40;
            this.particleData[i].speed = this.currentWeather === 'snow' ? 2 + Math.random() * 2 : 15 + Math.random() * 5;
        }
    }

    animateParticles(mesh, data, px, py, pz, delta, isRain) {
        for (let i = 0; i < 2000; i++) {
            let p = data[i];
            p.y -= p.speed * delta;
            if (!isRain) {
                p.x += Math.sin(p.offset + Date.now() * 0.001) * delta;
            }

            if (p.y < -15 || p.y < py - 10) {
                p.y = py + 20 + Math.random() * 10;
                p.x = (Math.random() - 0.5) * 40;
                p.z = (Math.random() - 0.5) * 40;
            }

            this.dummy.position.set(px + p.x, p.y, pz + p.z);
            this.dummy.updateMatrix();
            mesh.setMatrixAt(i, this.dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
    }

    accumulateSnow(px, pz) {
        if (Math.random() < 0.05) { 
            const rx = Math.floor(px + (Math.random() - 0.5) * 30);
            const rz = Math.floor(pz + (Math.random() - 0.5) * 30);
            
            let highestY = -100;
            for (let y = 30; y >= -20; y--) {
                if (this.world.getBlock(rx, y, rz)) { highestY = y; break; }
            }
            if (highestY > -100) {
                const topBlock = this.world.getBlock(rx, highestY, rz);
                if (topBlock !== BLOCK.WATER && topBlock !== BLOCK.LAVA && topBlock !== BLOCK.SNOW && !CROP_BLOCKS.includes(topBlock)) {
                    if (!this.world.getBlock(rx, highestY + 1, rz)) {
                        this.world.setBlock(rx, highestY + 1, rz, BLOCK.SNOW);
                    }
                }
            }
        }
    }
}

export class World {
    constructor(scene) {
        this.scene = scene; this.chunks = new Map(); this.particles = []; this.drops = [];
        this.geometry = new THREE.BoxGeometry(1, 1, 1);
        this.renderDistance = 3; 
        this.modifiedBlocks = new Map(); 
        
        this.activeCrops = new Set();
        this.cropTickTimer = 0;
        this.entityManager = null; 

        this.weatherManager = new WeatherManager(scene, this);

        const previewGeo = new THREE.BoxGeometry(1.02, 1.02, 1.02);
        const previewMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, wireframe: true });
        this.previewMesh = new THREE.Mesh(previewGeo, previewMat);
        this.previewMesh.visible = false;
        this.scene.add(this.previewMesh);
    }

    exportData() { return { modifiedBlocks: Array.from(this.modifiedBlocks.entries()) }; }
    
    importData(data) { 
        if (data && data.modifiedBlocks) {
            this.modifiedBlocks = new Map(data.modifiedBlocks); 
            this.activeCrops = new Set();
            for (const [key, type] of this.modifiedBlocks.entries()) {
                if (CROP_BLOCKS.includes(type)) this.activeCrops.add(key);
            }
        }
    }

    getChunkKey(cx, cz) { return `${cx},${cz}`; }
    getChunkFromPos(x, z) { return this.chunks.get(this.getChunkKey(Math.floor(x / CHUNK_SIZE), Math.floor(z / CHUNK_SIZE))); }
    getBlock(x, y, z) { const chunk = this.getChunkFromPos(x, z); return chunk ? chunk.getBlock(x, y, z) : null; }
    
    setBlock(x, y, z, type) { 
        const key = `${Math.round(x)},${Math.round(y)},${Math.round(z)}`;
        this.modifiedBlocks.set(key, type); 
        
        if (CROP_BLOCKS.includes(type)) this.activeCrops.add(key);
        else this.activeCrops.delete(key);

        const chunk = this.getChunkFromPos(x, z); 
        if (chunk) { chunk.setBlock(x, y, z, type); chunk.buildMeshes(); } 
    }
    
    removeBlock(x, y, z) {
        const key = `${Math.round(x)},${Math.round(y)},${Math.round(z)}`;
        this.modifiedBlocks.set(key, -1); 
        this.activeCrops.delete(key);
        
        const chunk = this.getChunkFromPos(x, z);
        if (chunk) {
            const type = chunk.removeBlock(x, y, z);
            if (type !== null) { 
                chunk.buildMeshes(); 
                this.spawnParticles(x, y, z, type); 
                
                let dropType = type;
                if (type === BLOCK.GRASS && Math.random() < 0.15) {
                    const wildDrops = [BLOCK.SEEDS_WHEAT, BLOCK.CARROT_ITEM, BLOCK.POTATO_ITEM];
                    this.spawnDrop(x, y, z, wildDrops[Math.floor(Math.random() * wildDrops.length)]);
                }
                
                if (type === BLOCK.WHEAT_3) { this.spawnDrop(x, y, z, BLOCK.WHEAT_ITEM); this.spawnDrop(x, y, z, BLOCK.SEEDS_WHEAT); dropType = null; }
                else if (type === BLOCK.WHEAT_1 || type === BLOCK.WHEAT_2) { dropType = BLOCK.SEEDS_WHEAT; }
                else if (type === BLOCK.CARROT_3) { this.spawnDrop(x, y, z, BLOCK.CARROT_ITEM); dropType = BLOCK.CARROT_ITEM; }
                else if (type === BLOCK.CARROT_1 || type === BLOCK.CARROT_2) { dropType = BLOCK.CARROT_ITEM; }
                else if (type === BLOCK.POTATO_3) { this.spawnDrop(x, y, z, BLOCK.POTATO_ITEM); dropType = BLOCK.POTATO_ITEM; }
                else if (type === BLOCK.POTATO_1 || type === BLOCK.POTATO_2) { dropType = BLOCK.POTATO_ITEM; }
                
                if (dropType !== null) this.spawnDrop(x, y, z, dropType);
                if ([BLOCK.LEAVES, BLOCK.JUNGLE_LEAVES].includes(type) && Math.random() < 0.20) {
                    this.spawnDrop(x, y, z, BLOCK.APPLE);
                }
            }
            return type;
        }
        return null;
    }

    spawnParticles(x, y, z, type) {
        if(!BLOCK_COLORS[type]) return;
        const mat = new THREE.MeshBasicMaterial({ color: BLOCK_COLORS[type] });
        for(let i = 0; i < 8; i++) {
            const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), mat);
            mesh.position.set(x + (Math.random() - 0.5), y + (Math.random() - 0.5), z + (Math.random() - 0.5));
            mesh.velocity = new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 4, (Math.random() - 0.5) * 4);
            mesh.life = 1.0; this.scene.add(mesh); this.particles.push(mesh);
        }
    }

    spawnDrop(x, y, z, type) {
        let mat;
        if(TEXTURES[type]) { mat = new THREE.MeshLambertMaterial({ map: TEXTURES[type], transparent: [BLOCK.LEAVES, BLOCK.JUNGLE_LEAVES, BLOCK.WATER, ...CROP_BLOCKS].includes(type) }); } 
        else { mat = new THREE.MeshLambertMaterial({ color: type === BLOCK.APPLE ? 0xff3333 : 0x6b4226 }); }
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), mat);
        mesh.position.set(x, y, z); mesh.blockType = type; this.scene.add(mesh); this.drops.push(mesh);
    }

    setPreviewPosition(x, y, z, visible) { this.previewMesh.position.set(x, y, z); this.previewMesh.visible = visible; }

    update(delta, player) {
        if (this.weatherManager) this.weatherManager.update(delta, player);

        if (TEXTURES[BLOCK.WATER]) { TEXTURES[BLOCK.WATER].offset.x += delta * 0.05; TEXTURES[BLOCK.WATER].offset.y += delta * 0.05; }
        if (TEXTURES[BLOCK.LAVA]) { TEXTURES[BLOCK.LAVA].offset.x -= delta * 0.02; TEXTURES[BLOCK.LAVA].offset.y += delta * 0.02; }

        this.cropTickTimer += delta;
        if (this.cropTickTimer > 5.0) { 
            this.cropTickTimer = 0;
            const upgrades = [];
            for (const key of this.activeCrops) {
                if (Math.random() < 0.4) { 
                    const [x, y, z] = key.split(',').map(Number);
                    
                    let hasWater = false;
                    for (let wx = -4; wx <= 4 && !hasWater; wx++) {
                        for (let wz = -4; wz <= 4 && !hasWater; wz++) {
                            for (let wy = -1; wy <= 1 && !hasWater; wy++) {
                                if (this.getBlock(x+wx, y+wy, z+wz) === BLOCK.WATER) hasWater = true;
                            }
                        }
                    }
                    
                    const growthChance = hasWater ? 0.9 : 0.15; 
                    if (Math.random() < growthChance) {
                        const type = this.getBlock(x, y, z);
                        if (type === BLOCK.WHEAT_1) upgrades.push({x,y,z, t: BLOCK.WHEAT_2});
                        else if (type === BLOCK.WHEAT_2) upgrades.push({x,y,z, t: BLOCK.WHEAT_3});
                        else if (type === BLOCK.CARROT_1) upgrades.push({x,y,z, t: BLOCK.CARROT_2});
                        else if (type === BLOCK.CARROT_2) upgrades.push({x,y,z, t: BLOCK.CARROT_3});
                        else if (type === BLOCK.POTATO_1) upgrades.push({x,y,z, t: BLOCK.POTATO_2});
                        else if (type === BLOCK.POTATO_2) upgrades.push({x,y,z, t: BLOCK.POTATO_3});
                    }
                }
            }
            for (const u of upgrades) this.setBlock(u.x, u.y, u.z, u.t);
        }

        const px = player.camera.position.x, pz = player.camera.position.z;
        const playerCx = Math.floor(px / CHUNK_SIZE), playerCz = Math.floor(pz / CHUNK_SIZE);
        const activeChunks = new Set();

        for (let x = -this.renderDistance; x <= this.renderDistance; x++) {
            for (let z = -this.renderDistance; z <= this.renderDistance; z++) {
                const cx = playerCx + x, cz = playerCz + z;
                const key = this.getChunkKey(cx, cz);
                activeChunks.add(key);
                if (!this.chunks.has(key)) this.chunks.set(key, new Chunk(this.scene, cx, cz, this.geometry, this)); 
            }
        }

        for (const [key, chunk] of this.chunks.entries()) {
            if (!activeChunks.has(key)) { chunk.dispose(); this.chunks.delete(key); }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i]; p.life -= delta; p.velocity.y -= 10 * delta; 
            p.position.addScaledVector(p.velocity, delta); p.scale.setScalar(p.life); 
            if (p.life <= 0) { this.scene.remove(p); this.particles.splice(i, 1); }
        }
        for (let i = this.drops.length - 1; i >= 0; i--) {
            const drop = this.drops[i]; drop.rotation.y += delta; drop.rotation.x += delta * 0.5; drop.position.y += Math.sin(Date.now() * 0.005) * 0.002; 
            if (drop.position.distanceTo(player.camera.position) < 2.0) {
                if (player.addItem(drop.blockType) === 0) { this.scene.remove(drop); this.drops.splice(i, 1); player.playActionSound(400, 600); }
            }
        }
    }
}

export class EntityManager {
    constructor(scene) {
        this.scene = scene;
        this.mobs = [];
        this.spawnTimer = 0;
    }

    update(delta, player, world, isNight) {
        this.spawnTimer -= delta;
        const isStorm = world.weatherManager && world.weatherManager.currentWeather === 'storm';
        
        if (this.spawnTimer <= 0) {
            this.spawnTimer = isStorm ? 0.5 : 2.0; 
            let wildMobCount = this.mobs.filter(m => !(m instanceof Villager)).length;
            if (wildMobCount < (isStorm ? 30 : 15)) {
                this.trySpawnWild(player, world, isNight || isStorm); 
            }
        }

        for (let i = this.mobs.length - 1; i >= 0; i--) {
            const mob = this.mobs[i];
            mob.update(delta, player, world, isNight, this.mobs);
            if (mob.isDead) {
                this.scene.remove(mob.mesh);
                this.mobs.splice(i, 1);
            }
        }
    }

    trySpawnWild(player, world, isDarkEnough) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 15 + Math.random() * 20; 
        const x = player.camera.position.x + Math.cos(angle) * dist;
        const z = player.camera.position.z + Math.sin(angle) * dist;

        let highestY = -64;
        for (let y = 30; y >= -64; y--) {
            if (world.getBlock(x, y, z) && world.getBlock(x, y, z) !== BLOCK.WATER && world.getBlock(x, y, z) !== BLOCK.LAVA) {
                highestY = y; break;
            }
        }

        if (isDarkEnough && Math.random() < 0.5) {
            this.mobs.push(new Monster(this.scene, x, highestY + 1.5, z)); 
        }
    }

    spawnVillager(x, y, z, profession, homeCoords) {
        for (let m of this.mobs) {
            if (m instanceof Villager && Math.abs(m.mesh.position.x - x) < 2 && Math.abs(m.mesh.position.z - z) < 2) return;
        }
        this.mobs.push(new Villager(this.scene, x, y, z, profession, homeCoords));
    }
}

class Mob {
    constructor(scene, x, y, z) {
        this.scene = scene; this.mesh = new THREE.Group();
        this.mesh.position.set(x, y, z); this.mesh.userData.mob = this; 
        this.scene.add(this.mesh);
        this.velocity = new THREE.Vector3(); this.isDead = false; this.health = 20;
    }
    update(delta, player, world, isNight, allMobs) {}
    takeDamage(amount, knockbackDir = null) {
        this.health -= amount;
        if (knockbackDir) { this.velocity.x = knockbackDir.x * 5; this.velocity.z = knockbackDir.z * 5; this.velocity.y = 5; }
        if (this.health <= 0) this.isDead = true;
    }
}

class Monster extends Mob {
    constructor(scene, x, y, z) {
        super(scene, x, y, z); this.health = 30;
        const geo = new THREE.BoxGeometry(0.8, 1.6, 0.8); const mat = new THREE.MeshLambertMaterial({ color: 0x330000 }); 
        this.body = new THREE.Mesh(geo, mat); this.body.position.y = 0.8; this.mesh.add(this.body);
        
        const eyeGeo = new THREE.BoxGeometry(0.1, 0.1, 0.1); const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff0000 }); 
        const eyeL = new THREE.Mesh(eyeGeo, eyeMat); eyeL.position.set(-0.2, 1.3, 0.41);
        const eyeR = new THREE.Mesh(eyeGeo, eyeMat); eyeR.position.set(0.2, 1.3, 0.41);
        this.mesh.add(eyeL); this.mesh.add(eyeR);
        this.speed = 3.5; this.attackTimer = 0;
    }

    update(delta, player, world) {
        this.velocity.y -= 20 * delta; 
        const px = player.camera.position.x, py = player.camera.position.y, pz = player.camera.position.z;
        const dx = px - this.mesh.position.x, dz = pz - this.mesh.position.z;
        const distSq = dx*dx + dz*dz;
        
        if (distSq < 400) { 
            const dist = Math.sqrt(distSq); 
            this.velocity.x = (dx / dist) * this.speed; 
            this.velocity.z = (dz / dist) * this.speed; 
            this.mesh.rotation.y = Math.atan2(dx, dz);
        } else { this.velocity.x = 0; this.velocity.z = 0; }

        this.mesh.position.x += this.velocity.x * delta; this.mesh.position.z += this.velocity.z * delta;

        const footY = Math.round(this.mesh.position.y - 0.1);
        if (world.getBlock(this.mesh.position.x, footY, this.mesh.position.z)) {
            this.velocity.y = 0; this.mesh.position.y = footY + 1.0;
            if (world.getBlock(this.mesh.position.x + (this.velocity.x > 0 ? 0.6 : -0.6), footY + 1, this.mesh.position.z) || world.getBlock(this.mesh.position.x, footY + 1, this.mesh.position.z + (this.velocity.z > 0 ? 0.6 : -0.6))) {
                this.velocity.y = 8.5; 
            }
        }
        this.mesh.position.y += this.velocity.y * delta;
        this.attackTimer -= delta;
        if (distSq < 5 && Math.abs(this.mesh.position.y - py) < 2.5 && this.attackTimer <= 0) { player.takeDamage(15); this.attackTimer = 1.0; }
        if (this.mesh.position.y < -80) this.isDead = true;
    }
}

class Villager extends Mob {
    constructor(scene, x, y, z, profession, homeCoords) {
        super(scene, x, y, z);
        this.health = 20;
        this.profession = profession;
        this.homeCoords = homeCoords;
        this.mesh.userData.isVillager = true;
        this.mesh.userData.villagerRef = this;

        const skinColor = 0xd8ad88;
        const robeColors = { 'farmer': 0xcca65a, 'blacksmith': 0x222222, 'librarian': 0xffffff };
        const robeColor = robeColors[profession];

        const bodyGeo = new THREE.BoxGeometry(0.5, 0.75, 0.375);
        bodyGeo.translate(0, 0.375, 0); 
        this.body = new THREE.Mesh(bodyGeo, new THREE.MeshLambertMaterial({ color: robeColor }));
        this.body.position.y = 0.75; 
        this.mesh.add(this.body);

        const armGeo = new THREE.BoxGeometry(0.6, 0.25, 0.25);
        this.arms = new THREE.Mesh(armGeo, new THREE.MeshLambertMaterial({ color: robeColor }));
        this.arms.position.set(0, 0.3, 0.2); 
        this.body.add(this.arms);

        this.headGroup = new THREE.Group();
        this.headGroup.position.set(0, 0.75, 0); 
        this.body.add(this.headGroup);

        const headGeo = new THREE.BoxGeometry(0.5, 0.625, 0.5);
        headGeo.translate(0, 0.3125, 0);
        this.head = new THREE.Mesh(headGeo, new THREE.MeshLambertMaterial({ color: skinColor }));
        this.headGroup.add(this.head);

        const noseGeo = new THREE.BoxGeometry(0.125, 0.25, 0.125);
        this.nose = new THREE.Mesh(noseGeo, new THREE.MeshLambertMaterial({ color: skinColor }));
        this.nose.position.set(0, 0.2, 0.3125);
        this.headGroup.add(this.nose);

        const legGeo = new THREE.BoxGeometry(0.25, 0.75, 0.25);
        legGeo.translate(0, -0.375, 0); 

        this.legL = new THREE.Mesh(legGeo, new THREE.MeshLambertMaterial({ color: robeColor }));
        this.legL.position.set(-0.125, 0.75, 0);
        this.mesh.add(this.legL);

        this.legR = new THREE.Mesh(legGeo, new THREE.MeshLambertMaterial({ color: robeColor }));
        this.legR.position.set(0.125, 0.75, 0);
        this.mesh.add(this.legR);

        this.speed = 2.0;
        this.wanderTimer = 0;
        this.targetPoint = null;
        this.animTime = 0;
        this.state = 'idle';

        if (profession === 'farmer') {
            this.tradeCost = { type: BLOCK.WHEAT_ITEM, amount: 5 };
            this.tradeResult = { type: BLOCK.EMERALD, amount: 1 };
        } else if (profession === 'blacksmith') {
            this.tradeCost = { type: BLOCK.ORE_COAL, amount: 5 };
            this.tradeResult = { type: BLOCK.I_PICK, amount: 1 };
        } else if (profession === 'librarian') {
            this.tradeCost = { type: BLOCK.PLANKS, amount: 10 };
            this.tradeResult = { type: BLOCK.EMERALD, amount: 1 };
        }
    }

    takeDamage(amount, knockbackDir = null) {
        super.takeDamage(amount, knockbackDir);
        this.state = 'panic'; 
        this.wanderTimer = 5.0; 
    }

    update(delta, player, world, isNight, allMobs) {
        this.velocity.y -= 20 * delta; 
        
        let destX = this.mesh.position.x;
        let destZ = this.mesh.position.z;
        let isMoving = false;

        let nearestThreat = null;
        let minDistSq = 250; 
        for (let m of allMobs) {
            if (m instanceof Monster && !m.isDead) {
                let distSq = m.mesh.position.distanceToSquared(this.mesh.position);
                if (distSq < minDistSq) { minDistSq = distSq; nearestThreat = m; }
            }
        }

        if (this.state === 'panic') {
            this.speed = 5.0; 
            this.wanderTimer -= delta;
            if (this.wanderTimer <= 0) this.state = 'idle';
            if (Math.random() < 0.05) {
                this.targetPoint = {
                    x: this.mesh.position.x + (Math.random() - 0.5) * 20,
                    z: this.mesh.position.z + (Math.random() - 0.5) * 20
                };
            }
            if (this.targetPoint) { destX = this.targetPoint.x; destZ = this.targetPoint.z; isMoving = true; }
        }
        else if (nearestThreat) {
            this.state = 'flee';
            this.speed = 4.5; 
            destX = this.mesh.position.x + (this.mesh.position.x - nearestThreat.mesh.position.x);
            destZ = this.mesh.position.z + (this.mesh.position.z - nearestThreat.mesh.position.z);
            isMoving = true;
        } 
        else if (isNight) {
            this.state = 'home';
            this.speed = 3.0; 
            destX = this.homeCoords.x;
            destZ = this.homeCoords.z;
            isMoving = true;
            
            if (Math.abs(this.mesh.position.x - destX) < 1 && Math.abs(this.mesh.position.z - destZ) < 1) {
                isMoving = false;
            }
        } 
        else {
            this.state = 'wander';
            this.speed = 1.5; 
            this.wanderTimer -= delta;
            
            if (this.wanderTimer <= 0) {
                if (Math.random() < 0.5) {
                    this.wanderTimer = 2 + Math.random() * 4;
                    this.targetPoint = {
                        x: this.homeCoords.x + (Math.random() - 0.5) * 15,
                        z: this.homeCoords.z + (Math.random() - 0.5) * 15
                    };
                } else {
                    this.wanderTimer = 2 + Math.random() * 3;
                    this.targetPoint = null; 
                }
            }
            
            if (this.targetPoint) {
                destX = this.targetPoint.x; destZ = this.targetPoint.z;
                isMoving = true;
            }
        }

        const distToPlayerSq = player.camera.position.distanceToSquared(this.mesh.position);
        if (!isMoving && this.state !== 'panic' && distToPlayerSq < 64) {
            const dx = player.camera.position.x - this.mesh.position.x;
            const dz = player.camera.position.z - this.mesh.position.z;
            
            const targetBodyRot = Math.atan2(dx, dz);
            let bDiff = targetBodyRot - this.mesh.rotation.y;
            while (bDiff < -Math.PI) bDiff += Math.PI * 2;
            while (bDiff > Math.PI) bDiff -= Math.PI * 2;
            this.mesh.rotation.y += bDiff * delta * 3;

            const dy = player.camera.position.y - (this.mesh.position.y + 1.5);
            const distXZ = Math.sqrt(dx*dx + dz*dz);
            const targetHeadRotX = -Math.atan2(dy, distXZ);
            
            this.headGroup.rotation.x += (targetHeadRotX - this.headGroup.rotation.x) * delta * 5;
            this.headGroup.rotation.y = 0; 
        } else {
            this.headGroup.rotation.x += (0 - this.headGroup.rotation.x) * delta * 5;
            this.headGroup.rotation.y += (0 - this.headGroup.rotation.y) * delta * 5;
        }

        if (isMoving) { 
            const dx = destX - this.mesh.position.x;
            const dz = destZ - this.mesh.position.z;
            const distSq = dx*dx + dz*dz;

            if (distSq > 0.5) {
                const dist = Math.sqrt(distSq);
                this.velocity.x = (dx / dist) * this.speed;
                this.velocity.z = (dz / dist) * this.speed;
                
                const targetRotation = Math.atan2(dx, dz);
                let diff = targetRotation - this.mesh.rotation.y;
                while (diff < -Math.PI) diff += Math.PI * 2;
                while (diff > Math.PI) diff -= Math.PI * 2;
                this.mesh.rotation.y += diff * delta * 8;
            } else {
                this.velocity.x = 0; this.velocity.z = 0;
                if (this.state === 'wander') this.targetPoint = null; 
            }
        } else {
            this.velocity.x = 0; this.velocity.z = 0;
        }

        this.mesh.position.x += this.velocity.x * delta;
        this.mesh.position.z += this.velocity.z * delta;

        const footY = Math.round(this.mesh.position.y - 0.1);
        if (world.getBlock(this.mesh.position.x, footY, this.mesh.position.z)) {
            this.velocity.y = 0;
            this.mesh.position.y = footY + 1.0;
            
            if (this.velocity.x !== 0 || this.velocity.z !== 0) {
                if (world.getBlock(this.mesh.position.x + (this.velocity.x > 0 ? 0.6 : -0.6), footY + 1, this.mesh.position.z) ||
                    world.getBlock(this.mesh.position.x, footY + 1, this.mesh.position.z + (this.velocity.z > 0 ? 0.6 : -0.6))) {
                    this.velocity.y = 8.5; 
                }
            }
        }
        
        this.mesh.position.y += this.velocity.y * delta;
        if (this.mesh.position.y < -80) this.isDead = true;

        const isActuallyMoving = Math.abs(this.velocity.x) > 0.1 || Math.abs(this.velocity.z) > 0.1;
        if (isActuallyMoving && this.velocity.y === 0) {
            this.animTime += delta * this.speed * 3;
            this.legL.rotation.x = Math.sin(this.animTime);
            this.legR.rotation.x = -Math.sin(this.animTime);
        } else {
            this.legL.rotation.x += (0 - this.legL.rotation.x) * delta * 10;
            this.legR.rotation.x += (0 - this.legR.rotation.x) * delta * 10;
        }
    }
}