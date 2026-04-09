import * as THREE from 'https://unpkg.com/three@0.163.0/build/three.module.js';

const canvas = document.getElementById('scene');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 1, 7);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const keyLight = new THREE.DirectionalLight(0x99bbff, 1.2);
keyLight.position.set(3, 5, 4);
scene.add(keyLight);

const watchGroup = new THREE.Group();

const strapGeometry = new THREE.TorusGeometry(1.1, 0.18, 24, 80);
const strapMaterial = new THREE.MeshStandardMaterial({
  color: 0x1c274f,
  metalness: 0.55,
  roughness: 0.35,
});
const strap = new THREE.Mesh(strapGeometry, strapMaterial);
watchGroup.add(strap);

const face = new THREE.Mesh(
  new THREE.CylinderGeometry(0.72, 0.72, 0.32, 48),
  new THREE.MeshStandardMaterial({
    color: 0xcfd5ff,
    metalness: 0.8,
    roughness: 0.2,
  })
);
face.rotation.x = Math.PI / 2;
watchGroup.add(face);

const dial = new THREE.Mesh(
  new THREE.CircleGeometry(0.56, 48),
  new THREE.MeshStandardMaterial({ color: 0x19203b, metalness: 0.2, roughness: 0.7 })
);
dial.position.z = 0.17;
watchGroup.add(dial);
watchGroup.position.set(-1.8, 0.9, 0);
scene.add(watchGroup);

const lunchGroup = new THREE.Group();
const box = new THREE.Mesh(
  new THREE.BoxGeometry(2.1, 1.1, 1.4, 4, 4, 4),
  new THREE.MeshStandardMaterial({
    color: 0x74a0ff,
    metalness: 0.35,
    roughness: 0.4,
  })
);
const lid = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 0.22, 1.5),
  new THREE.MeshStandardMaterial({
    color: 0x9fc0ff,
    metalness: 0.25,
    roughness: 0.35,
  })
);
lid.position.y = 0.62;

lunchGroup.add(box, lid);
lunchGroup.position.set(1.9, -0.4, 0.1);
lunchGroup.rotation.y = -0.35;
scene.add(lunchGroup);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(8, 80),
  new THREE.MeshStandardMaterial({ color: 0x050913, roughness: 0.95 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.7;
scene.add(floor);

const pointer = new THREE.Vector2();
window.addEventListener('pointermove', (event) => {
  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate(time) {
  const t = time * 0.001;

  watchGroup.rotation.y = t * 0.8 + pointer.x * 0.3;
  watchGroup.rotation.x = Math.sin(t * 0.9) * 0.1 + pointer.y * 0.2;

  lunchGroup.rotation.y = -0.2 + Math.sin(t * 0.6) * 0.25 - pointer.x * 0.2;
  lunchGroup.position.y = -0.45 + Math.sin(t * 1.4) * 0.15;

  camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.03;
  camera.position.y += (1 + pointer.y * 0.3 - camera.position.y) * 0.03;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate(0);
