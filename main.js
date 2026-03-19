import * as THREE from 'three';
import { World, EntityManager } from './world.js'; 
import { Player } from './player.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB); 
scene.fog = new THREE.FogExp2(0x87CEEB, 0.015); 

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(50, 100, 50);
scene.add(directionalLight);

const cloudGeo = new THREE.BoxGeometry(8, 3, 8);
const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 });

for(let i = 0; i < 30; i++) {
    const cloud = new THREE.Mesh(cloudGeo, cloudMat);
    cloud.position.set(
        (Math.random() - 0.5) * 200, 
        Math.random() * 20 + 30, 
        (Math.random() - 0.5) * 200
    );
    scene.add(cloud);
}

const world = new World(scene);
const entityManager = new EntityManager(scene);
world.entityManager = entityManager; 

const player = new Player(camera, renderer.domElement, world);

const savedData = localStorage.getItem('skyrealm_save');
if (savedData) {
    try {
        const data = JSON.parse(savedData);
        if (data.world) world.importData(data.world);
        if (data.player) player.importData(data.player);
        console.log("Game loaded successfully!");
    } catch (e) {
        console.error("Failed to load save:", e);
    }
}

setInterval(() => {
    if (world && player) {
        const saveData = {
            player: player.exportData(),
            world: world.exportData()
        };
        localStorage.setItem('skyrealm_save', JSON.stringify(saveData));
    }
}, 5000); 

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

let audioCtx = null;
document.addEventListener('click', () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
});

function playThunder() {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(100, audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 3.0);
    
    gain.gain.setValueAtTime(0.8, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 3.0);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 3.0);
}

const clock = new THREE.Clock();
let timeOfDay = Math.PI / 2; 
let lightningTimer = 0;

function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.1); 
    
    timeOfDay += delta * 0.05; 
    const isNight = Math.sin(timeOfDay) < 0;

    const weather = world.weatherManager ? world.weatherManager.currentWeather : 'clear';
    
    let targetAmbient = 0.6;
    let targetDir = 0.8;
    let targetBg = new THREE.Color(0x87CEEB); 
    
    if (isNight) {
        targetAmbient = 0.2;
        targetDir = 0.05;
        targetBg = new THREE.Color(0x050515); 
    } else {
        if (weather === 'rain' || weather === 'snow') {
            targetAmbient = 0.4;
            targetDir = 0.3;
            targetBg = new THREE.Color(0x556677); 
        } else if (weather === 'storm') {
            targetAmbient = 0.2;
            targetDir = 0.1;
            targetBg = new THREE.Color(0x222233); 
        }
    }

    if (weather === 'storm') {
        lightningTimer -= delta;
        if (lightningTimer <= 0) {
            if (Math.random() < 0.05) { 
                targetDir = 2.0; 
                targetAmbient = 1.0;
                targetBg = new THREE.Color(0xffffff);
                playThunder();
                lightningTimer = Math.random() * 5 + 3; 
            }
        }
    } else {
        lightningTimer = 0;
    }

    ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, targetAmbient, 0.05);
    directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, targetDir, 0.05);
    scene.background.lerp(targetBg, 0.05);
    scene.fog.color.lerp(targetBg, 0.05);
    
    player.update(delta);
    world.update(delta, player); 
    if (entityManager) entityManager.update(delta, player, world, isNight); 
    
    renderer.render(scene, camera);
}

animate();