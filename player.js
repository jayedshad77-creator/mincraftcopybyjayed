import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { BLOCK, ICONS, PLACEABLE_BLOCKS, CROP_BLOCKS } from './world.js';

const TOOL_STATS = {
    [BLOCK.W_PICK]: { type: 'pickaxe', tier: 1, speed: 2, damage: 2, durability: 59 },
    [BLOCK.S_PICK]: { type: 'pickaxe', tier: 2, speed: 4, damage: 3, durability: 131 },
    [BLOCK.I_PICK]: { type: 'pickaxe', tier: 3, speed: 6, damage: 4, durability: 250 },
    [BLOCK.G_PICK]: { type: 'pickaxe', tier: 1, speed: 12, damage: 2, durability: 32 },
    [BLOCK.D_PICK]: { type: 'pickaxe', tier: 4, speed: 8, damage: 5, durability: 1561 },

    [BLOCK.W_AXE]: { type: 'axe', tier: 1, speed: 2, damage: 3, durability: 59 },
    [BLOCK.S_AXE]: { type: 'axe', tier: 2, speed: 4, damage: 4, durability: 131 },
    [BLOCK.I_AXE]: { type: 'axe', tier: 3, speed: 6, damage: 5, durability: 250 },
    [BLOCK.G_AXE]: { type: 'axe', tier: 1, speed: 12, damage: 3, durability: 32 },
    [BLOCK.D_AXE]: { type: 'axe', tier: 4, speed: 8, damage: 6, durability: 1561 },

    [BLOCK.W_SHOVEL]: { type: 'shovel', tier: 1, speed: 2, damage: 1, durability: 59 },
    [BLOCK.S_SHOVEL]: { type: 'shovel', tier: 2, speed: 4, damage: 2, durability: 131 },
    [BLOCK.I_SHOVEL]: { type: 'shovel', tier: 3, speed: 6, damage: 3, durability: 250 },
    [BLOCK.G_SHOVEL]: { type: 'shovel', tier: 1, speed: 12, damage: 1, durability: 32 },
    [BLOCK.D_SHOVEL]: { type: 'shovel', tier: 4, speed: 8, damage: 4, durability: 1561 },

    [BLOCK.W_SWORD]: { type: 'sword', tier: 1, speed: 1, damage: 4, durability: 59 },
    [BLOCK.S_SWORD]: { type: 'sword', tier: 2, speed: 1, damage: 5, durability: 131 },
    [BLOCK.I_SWORD]: { type: 'sword', tier: 3, speed: 1, damage: 6, durability: 250 },
    [BLOCK.G_SWORD]: { type: 'sword', tier: 1, speed: 1, damage: 4, durability: 32 },
    [BLOCK.D_SWORD]: { type: 'sword', tier: 4, speed: 1, damage: 7, durability: 1561 },
    
    [BLOCK.W_HOE]: { type: 'hoe', tier: 1, speed: 1, damage: 1, durability: 59 },
    [BLOCK.S_HOE]: { type: 'hoe', tier: 2, speed: 1, damage: 1, durability: 131 },
    [BLOCK.I_HOE]: { type: 'hoe', tier: 3, speed: 1, damage: 1, durability: 250 },
    [BLOCK.G_HOE]: { type: 'hoe', tier: 1, speed: 1, damage: 1, durability: 32 },
    [BLOCK.D_HOE]: { type: 'hoe', tier: 4, speed: 1, damage: 1, durability: 1561 },
};

const BLOCK_PROPS = {
    [BLOCK.STONE]: { hardness: 1.5, tool: 'pickaxe', tier: 1 },
    [BLOCK.ORE_COAL]: { hardness: 3.0, tool: 'pickaxe', tier: 1 },
    [BLOCK.ORE_IRON]: { hardness: 3.0, tool: 'pickaxe', tier: 2 },
    [BLOCK.ORE_GOLD]: { hardness: 3.0, tool: 'pickaxe', tier: 3 },
    [BLOCK.ORE_DIAMOND]: { hardness: 3.0, tool: 'pickaxe', tier: 3 },
    [BLOCK.WOOD]: { hardness: 2.0, tool: 'axe', tier: 0 },
    [BLOCK.JUNGLE_WOOD]: { hardness: 2.0, tool: 'axe', tier: 0 },
    [BLOCK.PLANKS]: { hardness: 2.0, tool: 'axe', tier: 0 },
    [BLOCK.DIRT]: { hardness: 0.5, tool: 'shovel', tier: 0 },
    [BLOCK.GRASS]: { hardness: 0.6, tool: 'shovel', tier: 0 },
    [BLOCK.SAND]: { hardness: 0.5, tool: 'shovel', tier: 0 },
    [BLOCK.SNOW]: { hardness: 0.2, tool: 'shovel', tier: 0 },
    [BLOCK.LEAVES]: { hardness: 0.2, tool: 'sword', tier: 0 },
    [BLOCK.JUNGLE_LEAVES]: { hardness: 0.2, tool: 'sword', tier: 0 },
    [BLOCK.SNOWY_LEAVES]: { hardness: 0.2, tool: 'sword', tier: 0 },
    [BLOCK.CACTUS]: { hardness: 0.4, tool: 'sword', tier: 0 },
    [BLOCK.FARMLAND]: { hardness: 0.6, tool: 'shovel', tier: 0 },
    [BLOCK.BEDROCK]: { hardness: 999999, tool: 'pickaxe', tier: 99 },
    [BLOCK.WHEAT_1]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.WHEAT_2]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.WHEAT_3]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.CARROT_1]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.CARROT_2]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.CARROT_3]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.POTATO_1]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.POTATO_2]: { hardness: 0, tool: 'none', tier: 0 },
    [BLOCK.POTATO_3]: { hardness: 0, tool: 'none', tier: 0 },
};

const CRAFTING_RECIPES = [
    { result: BLOCK.PLANKS, yieldAmt: 4, shape: ["W"], keys: { "W": BLOCK.WOOD } },
    { result: BLOCK.PLANKS, yieldAmt: 4, shape: ["W"], keys: { "W": BLOCK.JUNGLE_WOOD } },
    { result: BLOCK.STICKS, yieldAmt: 4, shape: ["P", "P"], keys: { "P": BLOCK.PLANKS } },
    { result: BLOCK.BREAD, yieldAmt: 1, shape: ["WWW"], keys: { "W": BLOCK.WHEAT_ITEM } }
];

const MATERIALS = [
    { key: BLOCK.PLANKS, prefix: 'W' },
    { key: BLOCK.STONE, prefix: 'S' },
    { key: BLOCK.ORE_IRON, prefix: 'I' },
    { key: BLOCK.ORE_GOLD, prefix: 'G' },
    { key: BLOCK.ORE_DIAMOND, prefix: 'D' }
];

for (const mat of MATERIALS) {
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_PICK'], yieldAmt: 1, shape: ["MMM", " S ", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_AXE'], yieldAmt: 1, shape: ["MM ", "MS ", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_AXE'], yieldAmt: 1, shape: [" MM", " SM", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_SHOVEL'], yieldAmt: 1, shape: [" M ", " S ", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_SWORD'], yieldAmt: 1, shape: [" M ", " M ", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
    CRAFTING_RECIPES.push({ result: BLOCK[mat.prefix + '_HOE'], yieldAmt: 1, shape: ["MM ", " S ", " S "], keys: { "M": mat.key, "S": BLOCK.STICKS } });
}

export class Player {
    constructor(camera, domElement, world) {
        this.camera = camera;
        this.world = world;
        this.controls = new PointerLockControls(camera, domElement);
        this.world.scene.add(this.camera); 

        this.velocity = new THREE.Vector3(); 
        this.direction = new THREE.Vector3();
        
        this.baseWalkSpeed = 4.0; this.sprintSpeed = 8.0; this.sneakSpeed = 1.5;
        this.jumpForce = 8.0; this.gravity = 20.0;
        this.baseHeight = 1.6; this.sneakHeight = 1.2; this.currentHeight = this.baseHeight;
        this.isSneaking = false; this.onGround = false;
        this.isFlying = false;
        
        this.health = 100;
        this.hunger = 100;
        this.updateStatsUI();

        this.damageOverlay = document.createElement('div');
        this.damageOverlay.style.position = 'absolute';
        this.damageOverlay.style.top = '0'; this.damageOverlay.style.left = '0';
        this.damageOverlay.style.width = '100%'; this.damageOverlay.style.height = '100%';
        this.damageOverlay.style.backgroundColor = 'rgba(255, 0, 0, 0)';
        this.damageOverlay.style.pointerEvents = 'none';
        this.damageOverlay.style.transition = 'background-color 0.2s ease-out';
        this.damageOverlay.style.zIndex = '50';
        document.body.appendChild(this.damageOverlay);

        this.camera.position.set(0, 100, 0);
        
        this.keys = { forward: false, backward: false, left: false, right: false, sprint: false, up: false, down: false, leftClick: false };
        
        this.audioCtx = null;
        this.mineTarget = null; this.lastMineTarget = null; this.placeTarget = null;
        this.hitMobTarget = null;

        this.inventory = new Array(36).fill(null);
        this.activeSlot = 0; 
        this.craftingGrid = new Array(9).fill(null);
        this.craftingOutput = null;
        this.heldItem = null; 
        this.uiState = 'none'; 
        this.currentVillager = null; 

        this.bobTimer = 0; this.idleTimer = 0; this.swingProgress = 0; this.isSwinging = false;
        this.handTextures = {};
        this.lavaTimer = 0;
        
        this.isMining = false;
        this.miningTimer = 0;
        this.attackCooldown = 0;

        this.handGroup = new THREE.Group();
        this.handGroup.position.set(0.4, -0.3, -0.6); 
        this.camera.add(this.handGroup);

        this.handMesh = new THREE.Mesh( new THREE.BoxGeometry(0.25, 0.25, 0.25), new THREE.MeshLambertMaterial({ color: 0xffffff }) );
        this.handMesh.rotation.set(0, Math.PI / 4, 0); 
        this.handGroup.add(this.handMesh);
        this.handMesh.visible = false;

        this.setupInputs();
        this.updateUIGrids();
    }

    exportData() {
        return {
            position: { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z },
            inventory: this.inventory,
            health: this.health,
            hunger: this.hunger,
            activeSlot: this.activeSlot,
            isFlying: this.isFlying
        };
    }

    importData(data) {
        if (data.position) this.camera.position.set(data.position.x, data.position.y, data.position.z);
        if (data.inventory) this.inventory = data.inventory;
        if (data.health !== undefined) this.health = data.health;
        if (data.hunger !== undefined) this.hunger = data.hunger;
        if (data.activeSlot !== undefined) this.activeSlot = data.activeSlot;
        if (data.isFlying !== undefined) this.isFlying = data.isFlying;
        this.updateStatsUI(); this.updateUIGrids();
    }

    setupInputs() {
        const uiLayer = document.getElementById('ui-layer');
        uiLayer.addEventListener('click', () => { if (this.uiState === 'none') this.controls.lock(); });

        this.controls.addEventListener('lock', () => { document.querySelectorAll('.ui-screen').forEach(el => el.style.display = 'none'); this.uiState = 'none'; });
        this.controls.addEventListener('unlock', () => { if (this.uiState === 'none') document.getElementById('ui-layer').style.display = 'flex'; });

        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        document.addEventListener('keyup', (e) => this.onKeyUp(e));
        document.addEventListener('contextmenu', (e) => e.preventDefault());

        document.addEventListener('mousedown', (e) => {
            if (!this.controls.isLocked) return;
            if (e.button === 0) { 
                if (this.hitMobTarget && !this.hitMobTarget.userData.isVillager) {
                    this.attackMob();
                } else {
                    this.isMining = true; 
                }
            }       
            if (e.button === 2) { this.useItem(); this.triggerSwing(); } 
        });

        document.addEventListener('mouseup', (e) => {
            if (e.button === 0) this.isMining = false;
        });

        document.addEventListener('wheel', (e) => {
            if (!this.controls.isLocked) return;
            this.activeSlot = e.deltaY > 0 ? (this.activeSlot + 1) % 9 : (this.activeSlot - 1 + 9) % 9;
            this.updateUIGrids();
        });

        document.addEventListener('mousemove', (e) => {
            if (this.uiState !== 'none' && this.heldItem) {
                const cursor = document.getElementById('cursor-item');
                cursor.style.left = `${e.clientX}px`; cursor.style.top = `${e.clientY}px`;
            }
        });

        document.getElementById('trade-btn').addEventListener('click', () => {
            if (this.currentVillager) this.executeTrade(this.currentVillager);
        });
    }

    openTradeUI(villagerObj) {
        this.currentVillager = villagerObj;
        const title = villagerObj.profession.charAt(0).toUpperCase() + villagerObj.profession.slice(1);
        document.getElementById('trade-title').innerText = title + " Villager";

        const costSlot = document.getElementById('trade-cost');
        costSlot.style.backgroundImage = `url(${ICONS[villagerObj.tradeCost.type]})`;
        costSlot.innerHTML = `<span class="slot-count">${villagerObj.tradeCost.amount}</span>`;

        const resultSlot = document.getElementById('trade-result');
        resultSlot.style.backgroundImage = `url(${ICONS[villagerObj.tradeResult.type]})`;
        resultSlot.innerHTML = `<span class="slot-count">${villagerObj.tradeResult.amount}</span>`;

        this.toggleUI('trade');
    }

    executeTrade(villagerObj) {
        let hasEnough = false;
        let countFound = 0;
        
        for (let i = 0; i < this.inventory.length; i++) {
            if (this.inventory[i] && this.inventory[i].type === villagerObj.tradeCost.type) {
                countFound += this.inventory[i].count;
                if (countFound >= villagerObj.tradeCost.amount) {
                    hasEnough = true; break;
                }
            }
        }

        if (hasEnough) {
            let remainingToRemove = villagerObj.tradeCost.amount;
            for (let i = 0; i < this.inventory.length; i++) {
                if (this.inventory[i] && this.inventory[i].type === villagerObj.tradeCost.type) {
                    if (this.inventory[i].count >= remainingToRemove) {
                        this.inventory[i].count -= remainingToRemove;
                        if (this.inventory[i].count === 0) this.inventory[i] = null;
                        break;
                    } else {
                        remainingToRemove -= this.inventory[i].count;
                        this.inventory[i] = null;
                    }
                }
            }
            
            this.addItem(villagerObj.tradeResult.type, villagerObj.tradeResult.amount);
            this.playActionSound(500, 700); 
            this.updateUIGrids();
        } else {
            this.playActionSound(100, 50); 
        }
    }

    triggerSwing() {
        if (this.placeTarget || this.mineTarget) {
            this.isSwinging = true; this.swingProgress = 0;
        }
    }

    attackMob() {
        if (this.attackCooldown > 0 || !this.hitMobTarget || this.hitMobTarget.userData.isVillager) return;
        
        this.attackCooldown = 0.5;
        this.isSwinging = true; this.swingProgress = 0;

        const heldItem = this.inventory[this.activeSlot];
        const toolStats = heldItem ? TOOL_STATS[heldItem.type] : null;
        const damage = toolStats ? toolStats.damage : 1;

        const knockback = this.direction.clone();
        this.hitMobTarget.takeDamage(damage, knockback); 
        this.playActionSound(200, 300); 

        if (toolStats) {
            heldItem.durability = (heldItem.durability !== undefined ? heldItem.durability : toolStats.durability) - 1;
            if (heldItem.durability <= 0) {
                this.inventory[this.activeSlot] = null;
                this.playActionSound(100, 50); 
            }
            this.updateUIGrids();
        }
    }

    updateStatsUI() {
        document.getElementById('health-fill').style.width = this.health + '%';
        document.getElementById('hunger-fill').style.width = this.hunger + '%';
    }

    takeDamage(amount) {
        if (this.isFlying) return; 
        
        this.health = Math.max(0, this.health - amount);
        this.updateStatsUI();
        this.playActionSound(150, 80); 
        this.damageOverlay.style.backgroundColor = 'rgba(255, 0, 0, 0.4)';
        setTimeout(() => { this.damageOverlay.style.backgroundColor = 'rgba(255, 0, 0, 0)'; }, 200);
    }

    die() {
        this.velocity.set(0, 0, 0);
        this.health = 100; 
        this.hunger = 100;
        this.isFlying = false;
        this.updateStatsUI();
        this.camera.position.set(0, 100, 0); 
    }

    addItem(type, amount = 1, durability = undefined) {
        let remaining = amount;
        for(let i = 0; i < this.inventory.length; i++) {
            if (this.inventory[i] && this.inventory[i].type === type && this.inventory[i].count < 64 && !TOOL_STATS[type]) {
                const space = 64 - this.inventory[i].count; const add = Math.min(space, remaining);
                this.inventory[i].count += add; remaining -= add;
                if(remaining === 0) break;
            }
        }
        if(remaining > 0) {
            for(let i = 0; i < this.inventory.length; i++) {
                if (!this.inventory[i]) {
                    this.inventory[i] = { type: type, count: remaining };
                    if (durability !== undefined) this.inventory[i].durability = durability;
                    remaining = 0; break;
                }
            }
        }
        this.updateUIGrids(); return remaining; 
    }

    handleSlotClick(gridName, index, isRightClick) {
        let targetGrid = gridName === 'inventory' ? this.inventory : gridName === 'crafting' ? this.craftingGrid : null;
        let targetSlot = targetGrid ? targetGrid[index] : this.craftingOutput;

        if (gridName === 'output') {
            if (!targetSlot) return; 
            
            const isTool = TOOL_STATS[targetSlot.type] !== undefined;
            if (isTool && this.heldItem) return; 

            if (!this.heldItem || (this.heldItem.type === targetSlot.type && this.heldItem.count + targetSlot.count <= 64)) {
                if (!this.heldItem) {
                    this.heldItem = { type: targetSlot.type, count: targetSlot.count };
                    if (targetSlot.durability !== undefined) this.heldItem.durability = targetSlot.durability;
                } else {
                    this.heldItem.count += targetSlot.count;
                }

                for (let i = 0; i < 9; i++) {
                    if (this.craftingGrid[i]) {
                        this.craftingGrid[i].count--;
                        if (this.craftingGrid[i].count <= 0) this.craftingGrid[i] = null;
                    }
                }
                this.playActionSound(600, 800); this.checkCraftingRecipes(); 
            }
        } else {
            if (isRightClick) {
                if (!this.heldItem && targetSlot) {
                    const take = Math.ceil(targetSlot.count / 2); this.heldItem = { type: targetSlot.type, count: take };
                    if (targetSlot.durability !== undefined) this.heldItem.durability = targetSlot.durability;
                    targetSlot.count -= take; if (targetSlot.count === 0) targetGrid[index] = null;
                } else if (this.heldItem) {
                    if (!targetSlot) { 
                        targetGrid[index] = { type: this.heldItem.type, count: 1 }; 
                        if (this.heldItem.durability !== undefined) targetGrid[index].durability = this.heldItem.durability;
                        this.heldItem.count--; 
                    } 
                    else if (targetSlot.type === this.heldItem.type && targetSlot.count < 64 && !TOOL_STATS[targetSlot.type]) { 
                        targetGrid[index].count++; this.heldItem.count--; 
                    }
                    if (this.heldItem.count === 0) this.heldItem = null;
                }
            } else { 
                if (!this.heldItem && targetSlot) { this.heldItem = { ...targetSlot }; targetGrid[index] = null; } 
                else if (this.heldItem && !targetSlot) { targetGrid[index] = { ...this.heldItem }; this.heldItem = null; } 
                else if (this.heldItem && targetSlot) {
                    if (this.heldItem.type === targetSlot.type && !TOOL_STATS[targetSlot.type]) {
                        const space = 64 - targetSlot.count; const add = Math.min(space, this.heldItem.count);
                        targetSlot.count += add; this.heldItem.count -= add;
                        if (this.heldItem.count === 0) this.heldItem = null;
                    } else { const temp = { ...targetSlot }; targetGrid[index] = { ...this.heldItem }; this.heldItem = temp; }
                }
            }
            if (gridName === 'crafting') this.checkCraftingRecipes();
        }
        this.updateUIGrids();
    }

    checkCraftingRecipes() {
        let minX = 3, maxX = -1, minY = 3, maxY = -1;
        for (let i = 0; i < 9; i++) {
            if (this.craftingGrid[i]) {
                const x = i % 3, y = Math.floor(i / 3);
                if (x < minX) minX = x; if (x > maxX) maxX = x;
                if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
        }
        if (maxX === -1) { this.craftingOutput = null; return; }

        const width = maxX - minX + 1, height = maxY - minY + 1, currentShape = [];
        for (let y = minY; y <= maxY; y++) {
            const row = [];
            for (let x = minX; x <= maxX; x++) { row.push(this.craftingGrid[y * 3 + x] ? this.craftingGrid[y * 3 + x].type : null); }
            currentShape.push(row);
        }

        for (const recipe of CRAFTING_RECIPES) {
            if (recipe.shape.length !== height || recipe.shape[0].length !== width) continue;
            let isMatch = true;
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const reqChar = recipe.shape[y][x], reqType = reqChar === ' ' ? null : recipe.keys[reqChar];
                    if (currentShape[y][x] !== reqType) { isMatch = false; break; }
                }
                if (!isMatch) break;
            }
            if (isMatch) { 
                this.craftingOutput = { type: recipe.result, count: recipe.yieldAmt }; 
                if (TOOL_STATS[recipe.result]) {
                    this.craftingOutput.durability = TOOL_STATS[recipe.result].durability;
                }
                return; 
            }
        }
        this.craftingOutput = null;
    }

    dumpItemsToInventory() {
        if (this.heldItem) {
            const rem = this.addItem(this.heldItem.type, this.heldItem.count, this.heldItem.durability);
            if (rem > 0) this.world.spawnDrop(this.camera.position.x, this.camera.position.y, this.camera.position.z, this.heldItem.type);
            this.heldItem = null;
        }
        for (let i = 0; i < 9; i++) {
            if (this.craftingGrid[i]) {
                const rem = this.addItem(this.craftingGrid[i].type, this.craftingGrid[i].count, this.craftingGrid[i].durability);
                if (rem > 0) this.world.spawnDrop(this.camera.position.x, this.camera.position.y, this.camera.position.z, this.craftingGrid[i].type);
                this.craftingGrid[i] = null;
            }
        }
        this.craftingOutput = null; this.updateUIGrids();
    }

    updateUIGrids() {
        const createSlotHTML = (slotData, isActive) => {
            const div = document.createElement('div'); div.className = 'slot' + (isActive ? ' active' : '');
            if (slotData) { 
                div.style.backgroundImage = `url(${ICONS[slotData.type]})`; 
                if (TOOL_STATS[slotData.type]) {
                    const max = TOOL_STATS[slotData.type].durability;
                    const cur = slotData.durability !== undefined ? slotData.durability : max;
                    const perc = Math.max(0, (cur / max) * 100);
                    const color = perc > 50 ? '#00ff00' : (perc > 20 ? '#ffff00' : '#ff0000');
                    div.innerHTML = `<div style="position:absolute;bottom:2px;left:4px;right:4px;height:4px;background:#000;"><div style="width:${perc}%;height:100%;background:${color}"></div></div>`;
                } else {
                    div.innerHTML = `<span class="slot-count">${slotData.count > 1 ? slotData.count : ''}</span>`; 
                }
            }
            return div;
        };

        const hotbarDiv = document.getElementById('hotbar'), invGrid = document.getElementById('inventory-grid'), craftInvGrid = document.getElementById('crafting-inventory');
        const tradeInvGrid = document.getElementById('trade-inventory');
        
        hotbarDiv.innerHTML = ''; invGrid.innerHTML = ''; craftInvGrid.innerHTML = ''; 
        if (tradeInvGrid) tradeInvGrid.innerHTML = '';

        for(let i = 0; i < 36; i++) {
            const slotData = this.inventory[i], slotDiv = createSlotHTML(slotData, i === this.activeSlot);
            slotDiv.onmousedown = (e) => this.handleSlotClick('inventory', i, e.button === 2);
            if (i < 9) hotbarDiv.appendChild(slotDiv.cloneNode(true)); 
            invGrid.appendChild(slotDiv); craftInvGrid.appendChild(slotDiv.cloneNode(true)).onmousedown = (e) => this.handleSlotClick('inventory', i, e.button === 2);
            if (tradeInvGrid) tradeInvGrid.appendChild(slotDiv.cloneNode(true)).onmousedown = (e) => this.handleSlotClick('inventory', i, e.button === 2);
        }

        const craftGrid = document.getElementById('crafting-grid'); craftGrid.innerHTML = '';
        for(let i = 0; i < 9; i++) {
            const slotDiv = createSlotHTML(this.craftingGrid[i], false); slotDiv.onmousedown = (e) => this.handleSlotClick('crafting', i, e.button === 2);
            craftGrid.appendChild(slotDiv);
        }

        const outputGrid = document.getElementById('crafting-output'); outputGrid.innerHTML = '';
        const outSlot = createSlotHTML(this.craftingOutput, false); outSlot.onmousedown = (e) => this.handleSlotClick('output', 0, e.button === 2);
        outputGrid.appendChild(outSlot);

        const cursor = document.getElementById('cursor-item');
        if (this.heldItem) { 
            cursor.style.display = 'block'; 
            cursor.style.backgroundImage = `url(${ICONS[this.heldItem.type]})`; 
            if (!TOOL_STATS[this.heldItem.type]) cursor.innerHTML = `<span class="slot-count">${this.heldItem.count}</span>`; 
            else cursor.innerHTML = '';
        } else { cursor.style.display = 'none'; }

        const currentSlot = this.inventory[this.activeSlot];
        if (!currentSlot || currentSlot.count <= 0) {
            this.handMesh.visible = false;
        } else {
            this.handMesh.visible = true;
            if (PLACEABLE_BLOCKS.includes(currentSlot.type) || TOOL_STATS[currentSlot.type]) {
                if (!this.handTextures[currentSlot.type]) {
                    const tex = new THREE.TextureLoader().load(ICONS[currentSlot.type]);
                    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter;
                    this.handTextures[currentSlot.type] = tex;
                }
                this.handMesh.material.map = this.handTextures[currentSlot.type];
                this.handMesh.material.color.setHex(0xffffff);
                this.handMesh.material.transparent = true;
                this.handMesh.material.alphaTest = 0.5;
            } else {
                this.handMesh.material.map = null;
                this.handMesh.material.color.setHex(currentSlot.type === BLOCK.APPLE ? 0xff3333 : 0x6b4226); 
                this.handMesh.material.transparent = false;
            }
            this.handMesh.material.needsUpdate = true;
        }
    }

    toggleUI(stateName) {
        if (this.uiState === stateName || stateName === 'none') {
            this.dumpItemsToInventory(); 
            document.querySelectorAll('.ui-screen').forEach(el => el.style.display = 'none');
            this.uiState = 'none'; this.controls.lock();
            this.isMining = false; 
            this.currentVillager = null;
        } else {
            this.uiState = stateName; 
            document.querySelectorAll('.ui-screen').forEach(el => el.style.display = 'none');
            document.getElementById(stateName + '-screen').style.display = 'flex';
            this.controls.unlock(); this.updateUIGrids();
            const cursor = document.getElementById('cursor-item'); cursor.style.left = `${window.innerWidth / 2}px`; cursor.style.top = `${window.innerHeight / 2}px`;
        }
    }

    updateRaycast() {
        const raycaster = new THREE.Raycaster(); raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        const allMeshes = [];
        
        for (const chunk of this.world.chunks.values()) { allMeshes.push(...Object.values(chunk.meshes)); }
        if (this.world.entityManager) { for(const mob of this.world.entityManager.mobs) { allMeshes.push(mob.mesh); } }

        const intersects = raycaster.intersectObjects(allMeshes, true); 
        
        if (intersects.length > 0 && intersects[0].distance <= 5) {
            const obj = intersects[0].object;
            let mobObj = obj;
            while(mobObj && !mobObj.userData.mob) { mobObj = mobObj.parent; }

            if (mobObj && mobObj.userData.mob) {
                this.hitMobTarget = mobObj.userData.mob;
                this.mineTarget = null;
                this.placeTarget = null;
                this.world.setPreviewPosition(0, 0, 0, false);
            } else {
                this.hitMobTarget = null;
                const hit = intersects[0];
                const mPt = hit.point.clone().sub(hit.face.normal.clone().multiplyScalar(0.1));
                this.mineTarget = { x: Math.round(mPt.x), y: Math.round(mPt.y), z: Math.round(mPt.z) };
                
                const hitType = this.world.getBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z);
                if (hitType === BLOCK.WATER || hitType === BLOCK.LAVA || hitType === BLOCK.BEDROCK || CROP_BLOCKS.includes(hitType)) {
                    if (!CROP_BLOCKS.includes(hitType)) {
                        this.mineTarget = null; this.placeTarget = null; this.world.setPreviewPosition(0, 0, 0, false); return;
                    }
                }

                const pPt = hit.point.clone().add(hit.face.normal.clone().multiplyScalar(0.1));
                this.placeTarget = { x: Math.round(pPt.x), y: Math.round(pPt.y), z: Math.round(pPt.z) };
                this.world.setPreviewPosition(this.placeTarget.x, this.placeTarget.y, this.placeTarget.z, true);
            }
        } else {
            this.hitMobTarget = null; this.mineTarget = null; this.placeTarget = null; this.world.setPreviewPosition(0, 0, 0, false);
        }

        if (this.mineTarget) {
            if (!this.lastMineTarget || this.mineTarget.x !== this.lastMineTarget.x || this.mineTarget.y !== this.lastMineTarget.y || this.mineTarget.z !== this.lastMineTarget.z) {
                this.miningTimer = 0;
                this.lastMineTarget = this.mineTarget;
            }
        } else {
            this.miningTimer = 0;
        }
    }

    useItem() {
        if (this.hitMobTarget && this.hitMobTarget.userData.isVillager) {
            this.openTradeUI(this.hitMobTarget.userData.villagerRef);
            return;
        }

        if (this.hitMobTarget) return; 
        
        const currentSlot = this.inventory[this.activeSlot];
        if (!currentSlot || currentSlot.count <= 0) return;

        const isHoe = TOOL_STATS[currentSlot.type] && TOOL_STATS[currentSlot.type].type === 'hoe';
        if (isHoe && this.mineTarget) {
            const hitType = this.world.getBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z);
            if (hitType === BLOCK.GRASS || hitType === BLOCK.DIRT) {
                this.world.setBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z, BLOCK.FARMLAND);
                this.playActionSound(300, 100);
                currentSlot.durability = (currentSlot.durability !== undefined ? currentSlot.durability : TOOL_STATS[currentSlot.type].durability) - 1;
                if (currentSlot.durability <= 0) this.inventory[this.activeSlot] = null;
                this.updateUIGrids();
                return;
            }
        }

        if (this.mineTarget) {
            const hitType = this.world.getBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z);
            if (hitType === BLOCK.FARMLAND && this.placeTarget.y === this.mineTarget.y + 1) {
                let plantedCrop = null;
                if (currentSlot.type === BLOCK.SEEDS_WHEAT) plantedCrop = BLOCK.WHEAT_1;
                if (currentSlot.type === BLOCK.CARROT_ITEM) plantedCrop = BLOCK.CARROT_1;
                if (currentSlot.type === BLOCK.POTATO_ITEM) plantedCrop = BLOCK.POTATO_1;
                
                if (plantedCrop !== null) {
                    this.world.setBlock(this.placeTarget.x, this.placeTarget.y, this.placeTarget.z, plantedCrop);
                    this.playActionSound(300, 100);
                    currentSlot.count--; if (currentSlot.count === 0) this.inventory[this.activeSlot] = null;
                    this.updateUIGrids();
                    return;
                }
            }
        }

        if ([BLOCK.APPLE, BLOCK.BREAD, BLOCK.CARROT_ITEM, BLOCK.POTATO_ITEM].includes(currentSlot.type)) {
            if (this.hunger < 100) {
                let restore = 10;
                if (currentSlot.type === BLOCK.APPLE) restore = 30;
                if (currentSlot.type === BLOCK.BREAD) restore = 40;
                if (currentSlot.type === BLOCK.CARROT_ITEM) restore = 15;

                this.hunger = Math.min(100, this.hunger + restore); 
                currentSlot.count--;
                if (currentSlot.count === 0) this.inventory[this.activeSlot] = null;
                this.updateUIGrids(); this.updateStatsUI(); this.playActionSound(400, 300); 
            }
            return;
        }

        if (!PLACEABLE_BLOCKS.includes(currentSlot.type)) return;

        if (this.placeTarget) {
            const px = Math.round(this.camera.position.x), pyFoot = Math.round(this.camera.position.y - this.currentHeight), pyHead = Math.round(this.camera.position.y - 0.5), pz = Math.round(this.camera.position.z);
            const { x, y, z } = this.placeTarget;
            if (x === px && z === pz && (y === pyFoot || y === pyHead)) return; 

            this.world.setBlock(x, y, z, currentSlot.type); this.playActionSound(300, 100); 
            currentSlot.count--; if (currentSlot.count === 0) this.inventory[this.activeSlot] = null;
            this.updateUIGrids();
        }
    }

    playActionSound(startFreq, endFreq) {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
        const osc = this.audioCtx.createOscillator(), gain = this.audioCtx.createGain();
        osc.type = 'square'; osc.frequency.setValueAtTime(startFreq, this.audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(endFreq, this.audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.05, this.audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.1);
        osc.connect(gain); gain.connect(this.audioCtx.destination); osc.start(); osc.stop(this.audioCtx.currentTime + 0.1);
    }

    onKeyDown(event) {
        switch (event.code) {
            case 'KeyF': 
                if (this.uiState === 'none') {
                    this.isFlying = !this.isFlying;
                    if (this.isFlying) {
                        this.velocity.y = 0;
                        this.camera.position.y += 0.1; 
                        this.onGround = false;
                    }
                }
                break;
            case 'KeyW': this.keys.forward = true; break;
            case 'KeyA': this.keys.left = true; break;
            case 'KeyS': this.keys.backward = true; break;
            case 'KeyD': this.keys.right = true; break;
            case 'ShiftLeft': 
                this.keys.down = true;
                this.isSneaking = true; 
                break;
            case 'ControlLeft': this.keys.sprint = true; break;
            case 'Space': 
                this.keys.up = true;
                if (!this.isFlying && this.onGround && !this.isSneaking && this.uiState === 'none') { 
                    this.velocity.y = this.jumpForce; 
                    this.onGround = false; 
                } 
                break;
            case 'Digit1': case 'Digit2': case 'Digit3': case 'Digit4': case 'Digit5': case 'Digit6': case 'Digit7': case 'Digit8': case 'Digit9':
                if (this.controls.isLocked) { this.activeSlot = parseInt(event.key) - 1; this.updateUIGrids(); } break;
            case 'KeyE': this.toggleUI(this.uiState === 'inventory' ? 'none' : 'inventory'); break;
            case 'KeyC': this.toggleUI(this.uiState === 'crafting' ? 'none' : 'crafting'); break;
            case 'Escape': if(this.uiState !== 'none') this.toggleUI('none'); break;
        }
    }

    onKeyUp(event) {
        switch (event.code) {
            case 'KeyW': this.keys.forward = false; break;
            case 'KeyA': this.keys.left = false; break;
            case 'KeyS': this.keys.backward = false; break;
            case 'KeyD': this.keys.right = false; break;
            case 'ShiftLeft': 
                this.keys.down = false;
                this.isSneaking = false; 
                break;
            case 'ControlLeft': this.keys.sprint = false; break;
            case 'Space': this.keys.up = false; break;
        }
    }

    update(delta) {
        if (!this.controls.isLocked) return;
        this.updateRaycast();
        
        if (this.attackCooldown > 0) this.attackCooldown -= delta;

        // FIX: Checks death status FIRST to correctly reset loop on death
        if (this.health <= 0) {
            this.die();
            return;
        }

        if (this.isMining && this.mineTarget && (!this.hitMobTarget || this.hitMobTarget.userData.isVillager)) {
            this.miningTimer += delta;
            
            const targetType = this.world.getBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z);
            const props = BLOCK_PROPS[targetType] || { hardness: 1.0, tool: 'none', tier: 0 };
            
            const heldItem = this.inventory[this.activeSlot];
            const toolStats = heldItem ? TOOL_STATS[heldItem.type] : null;
            
            let toolSpeed = 1.0;
            let isCorrectTool = false;

            if (toolStats && toolStats.type === props.tool) {
                toolSpeed = toolStats.speed;
                isCorrectTool = true;
            }

            if (props.tool === 'pickaxe' && !isCorrectTool) toolSpeed = 0.2; 
            
            const requiredTime = props.hardness / toolSpeed;

            this.swingProgress += delta * 15 * toolSpeed;
            if (this.swingProgress > 1) this.swingProgress = 0;

            if (this.miningTimer >= requiredTime) {
                let dropsLoot = true;
                if (props.tool === 'pickaxe' && (!toolStats || toolStats.tier < props.tier)) {
                    dropsLoot = false; 
                }

                const droppedType = this.world.removeBlock(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z);
                
                if (dropsLoot && droppedType !== null) {
                    // Handled inside world.js removeBlock for crops
                } else if (droppedType !== null) {
                    this.world.spawnParticles(this.mineTarget.x, this.mineTarget.y, this.mineTarget.z, droppedType);
                }

                this.playActionSound(120, 30);
                this.miningTimer = 0;
                this.isSwinging = true; this.swingProgress = 0;

                if (toolStats && props.hardness > 0) { 
                    heldItem.durability = (heldItem.durability !== undefined ? heldItem.durability : toolStats.durability) - 1;
                    if (heldItem.durability <= 0) {
                        this.inventory[this.activeSlot] = null;
                        this.playActionSound(100, 50); 
                    }
                    this.updateUIGrids();
                }
            }
        }

        if (!this.isFlying) {
            this.hunger = Math.max(0, this.hunger - delta * 1.5);
            if (this.hunger === 0) { this.health = Math.max(0, this.health - delta * 5); } 
            else if (this.hunger > 80 && this.health < 100) { this.health = Math.min(100, this.health + delta * 2); }
            this.updateStatsUI();
        }

        const footBlock = this.world.getBlock(Math.round(this.camera.position.x), Math.round(this.camera.position.y - this.currentHeight + 0.5), Math.round(this.camera.position.z));
        const headBlock = this.world.getBlock(Math.round(this.camera.position.x), Math.round(this.camera.position.y - 0.5), Math.round(this.camera.position.z));
        
        const inWater = footBlock === BLOCK.WATER || headBlock === BLOCK.WATER;
        const inLava = footBlock === BLOCK.LAVA || headBlock === BLOCK.LAVA;

        if (inLava && !this.isFlying) {
            this.lavaTimer += delta;
            if (this.lavaTimer > 0.5) {
                this.takeDamage(15);
                this.lavaTimer = 0;
            }
        } else {
            this.lavaTimer = 0;
        }

        const oldX = this.camera.position.x; 
        const oldY = this.camera.position.y;
        const oldZ = this.camera.position.z;

        if (this.isFlying) {
            this.velocity.y = 0;
            if (this.keys.up) this.velocity.y = this.sprintSpeed;
            if (this.keys.down) this.velocity.y = -this.sprintSpeed;
        } else if (inWater || inLava) {
            this.velocity.y -= this.gravity * delta * 0.3; 
            if (this.keys.up) this.velocity.y = 4.0; 
        } else {
            this.velocity.y -= this.gravity * delta;
        }

        this.direction.z = Number(this.keys.forward) - Number(this.keys.backward);
        this.direction.x = Number(this.keys.right) - Number(this.keys.left);
        this.direction.normalize(); 

        const targetHeight = (this.isSneaking && !this.isFlying) ? this.sneakHeight : this.baseHeight;
        this.currentHeight += (targetHeight - this.currentHeight) * delta * 10;
        
        let currentSpeed = this.baseWalkSpeed;
        if (this.isFlying || (this.keys.sprint && this.keys.forward)) currentSpeed = this.sprintSpeed;
        else if (this.isSneaking) currentSpeed = this.sneakSpeed;
        if ((inWater || inLava) && !this.isFlying) currentSpeed *= 0.5; 

        this.velocity.z = (this.keys.forward || this.keys.backward) ? this.direction.z * currentSpeed : 0;
        this.velocity.x = (this.keys.left || this.keys.right) ? this.direction.x * currentSpeed : 0;

        this.controls.moveRight(this.velocity.x * delta);
        this.controls.moveForward(this.velocity.z * delta);
        
        const newX = this.camera.position.x;
        const newZ = this.camera.position.z;
        
        this.camera.position.set(oldX, oldY, oldZ);

        this.camera.position.x = newX;
        if (this.isCollidingHorizontal()) this.camera.position.x = oldX;

        this.camera.position.z = newZ;
        if (this.isCollidingHorizontal()) this.camera.position.z = oldZ;

        this.camera.position.y += this.velocity.y * delta;
        this.resolveVerticalCollision();

        const speedSq = this.velocity.x * this.velocity.x + this.velocity.z * this.velocity.z;
        this.idleTimer += delta;

        if (this.onGround && speedSq > 0.1 && !this.isFlying) { 
            this.bobTimer += delta * (this.keys.sprint ? 15 : this.isSneaking ? 8 : 10); 
        } else { 
            this.bobTimer += (0 - this.bobTimer) * delta * 5;  
        }

        if (this.isSwinging && !this.isMining) {
            this.swingProgress += delta * 10; 
            if (this.swingProgress >= 1) { this.isSwinging = false; this.swingProgress = 0; }
        }
        
        const breathY = Math.sin(this.idleTimer * 2) * 0.02;
        this.camera.position.y += breathY;
        
        const swingAngle = Math.sin(this.swingProgress * Math.PI) * -1.5;
        this.handGroup.rotation.x = swingAngle;
        
        const bobY = Math.abs(Math.sin(this.bobTimer)) * 0.05;
        const bobX = Math.cos(this.bobTimer / 2) * 0.05;
        
        this.handGroup.position.y = -0.3 - bobY + (breathY * 0.5);
        this.handGroup.position.x = 0.4 + bobX;
    }

    isCollidingHorizontal() {
        const px = this.camera.position.x;
        const py = this.camera.position.y;
        const pz = this.camera.position.z;
        const radius = 0.2; 
        
        const footY = Math.round(py - this.currentHeight + 0.1);
        const waistY = Math.round(py - this.currentHeight / 2);
        const headY = Math.round(py - 0.2);

        const check = (x, y, z) => {
            const block = this.world.getBlock(Math.round(x), Math.round(y), Math.round(z));
            return block !== null && block !== BLOCK.WATER && block !== BLOCK.LAVA && !CROP_BLOCKS.includes(block);
        };

        const points = [
            [px - radius, pz - radius],
            [px + radius, pz - radius],
            [px - radius, pz + radius],
            [px + radius, pz + radius]
        ];

        for (const [x, z] of points) {
            if (check(x, footY, z) || check(x, waistY, z) || check(x, headY, z)) return true;
        }
        return false;
    }

    resolveVerticalCollision() {
        const px = this.camera.position.x;
        const py = this.camera.position.y;
        const pz = this.camera.position.z;
        const radius = 0.2;

        const check = (x, y, z) => {
            const block = this.world.getBlock(Math.round(x), Math.round(y), Math.round(z));
            return block !== null && block !== BLOCK.WATER && block !== BLOCK.LAVA && !CROP_BLOCKS.includes(block);
        };

        const points = [
            [px - radius, pz - radius],
            [px + radius, pz - radius],
            [px - radius, pz + radius],
            [px + radius, pz + radius]
        ];

        const blockYBelow = Math.round(py - this.currentHeight - 0.5); 
        const blockYAbove = Math.round(py + 0.5);

        this.onGround = false;
        let standingOnSolid = false;
        let hittingCeiling = false;

        for (const [x, z] of points) {
            if (check(x, blockYBelow, z)) standingOnSolid = true;
            if (check(x, blockYAbove, z)) hittingCeiling = true;
        }

        if (this.velocity.y <= 0 && standingOnSolid && (py - this.currentHeight) <= blockYBelow + 0.51) {
            this.velocity.y = 0; 
            this.camera.position.y = (blockYBelow + 0.5) + this.currentHeight; 
            this.onGround = true;
            
            if (this.isFlying && this.keys.down) {
                this.isFlying = false; 
            }
        }

        if (hittingCeiling && py >= blockYAbove - 0.5) {
            this.velocity.y = 0;
            this.camera.position.y = (blockYAbove - 0.5) - 0.01; 
        }
    }
}