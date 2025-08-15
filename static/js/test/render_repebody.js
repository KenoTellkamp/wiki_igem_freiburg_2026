import * as THREE from '/freiburg/js/threejs/three.module.js';
import { GLTFLoader } from '/freiburg/js/threejs/GLTFLoader.js';


export function renderModel({modelPath, container_id})
{
    const container = document.getElementById(container_id);
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.z = 0.5;


    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 0, 0.5);
    scene.add(light);

    // Load model
    const loader = new GLTFLoader();
    var model = null;
    loader.load(
        modelPath,
        function (gltf) {
            model = gltf.scene;
            scene.add(gltf.scene);

            // scale model 
            var box = new THREE.Box3().setFromObject(model);
            var size = box.getSize(new THREE.Vector3()).length();
            var center = box.getCenter(new THREE.Vector3());
            model.scale.setScalar(1 / size);

            // recompute model bounding box and center it
            box = new THREE.Box3().setFromObject(model);
            size = box.getSize(new THREE.Vector3()).length();
            center = box.getCenter(new THREE.Vector3());
            model.position.sub(center);
        },
        undefined,
        function (error) {
            console.error(error);
        }
    );

    // Animate
    function animate() {
        requestAnimationFrame(animate);
        // add more animation code?
        console.log(model.rotation);
        model.rotation.x += 0.1;
        renderer.render(scene, camera);
    }
    animate();

    // Resize handling
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}