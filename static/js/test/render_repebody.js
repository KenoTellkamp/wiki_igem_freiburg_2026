import * as THREE from '/freiburg/js/threejs/three.module.js';
import { GLTFLoader } from '/freiburg/js/threejs/GLTFLoader.js';

function setRendererSize(renderer, container)
{
    renderer.setPixelRatio(window.devicePixelRatio); // solves low-res problems???
    renderer.setSize(container.clientWidth, container.clientHeight);    
}

export function renderModel({modelPath, containerID, animationFunc=(model, deltaTime, elapsedTime)=>{}})
{    
    console.log("Rendering model:", modelPath, "in container:", containerID);
    const container = document.getElementById(containerID);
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
    renderer.setClearColor(0x000000, 0); // make background transparent
    setRendererSize(renderer, container);
    //renderer.domElement.style.position = 'relative';
    container.appendChild(renderer.domElement); // match size and position of element with id containerID

    const light = new THREE.DirectionalLight(0xffffff, 10);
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

            // Traverse and set all mesh materials to a lit material (e.g., MeshStandardMaterial)
            model.traverse((child) => {
                if (child.isMesh) {
                    // If the mesh already has a material, copy its properties (like map)
                    let oldMat = child.material;
                    child.material = new THREE.MeshStandardMaterial({
                        color: oldMat.color ? oldMat.color : new THREE.Color(0xffffff),
                        map: oldMat.map ? oldMat.map : null,
                        metalness: 1,
                        roughness: 0.7
                    });
                }
            });

            // scale model to fit inside the rendered screen
            var box = new THREE.Box3().setFromObject(model);
            var size = box.getSize(new THREE.Vector3()).length();
            model.scale.setScalar(1 / size);

            // move model so it's at (0, 0, 0) and the camera can see it
            box = new THREE.Box3().setFromObject(model);
            var center = box.getCenter(new THREE.Vector3());
            model.position.sub(center);
        },
        undefined,
        function (error) {
            console.error(error);
        }
    );

    // Keep track of the previous time
    let previousTime = performance.now();
    let elapsedTime = 0;

    // Animate
    function animate() {
        requestAnimationFrame(animate);
        // add more animation code?
        let currentTime = performance.now();
        let deltaTime = currentTime - previousTime;
        elapsedTime += deltaTime;
        previousTime = currentTime;
        if (model !== null)
        {
            animationFunc(model, deltaTime, elapsedTime);
        }
        setRendererSize(renderer, container);
        renderer.render(scene, camera);
    }
    animate();

    // Resize handling
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(window.devicePixelRatio); 
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}