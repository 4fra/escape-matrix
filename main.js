const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ map: new THREE.TextureLoader().load('mao.jpg') });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('mousemove', (e) => {
    mesh.rotation.x = e.clientY / window.innerHeight * Math.PI;
    mesh.rotation.y = e.clientX / window.innerWidth * Math.PI;
});

window.addEventListener('click', () => {
    const material = new THREE.MeshBasicMaterial({ map: new THREE.TextureLoader().load('mao.jpg') });
    mesh.material = material;
});
