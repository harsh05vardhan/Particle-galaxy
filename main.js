import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Camera position
camera.position.z = 5;

// Particle system
const particleCount = 5000;
const particles = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);

// Color palette - galaxy colors
const color1 = new THREE.Color(0x667eea); // Purple-blue
const color2 = new THREE.Color(0x764ba2); // Purple
const color3 = new THREE.Color(0xf093fb); // Pink
const color4 = new THREE.Color(0x4facfe); // Blue

// Create spiral galaxy pattern
for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    
    // Spiral galaxy pattern
    const radius = Math.random() * 10;
    const theta = (radius * 0.5) % (Math.PI * 2);
    const phi = Math.random() * Math.PI * 2;
    
    // Spiral distribution
    const spiralRadius = radius * (0.5 + Math.random() * 0.5);
    const spiralTheta = theta + Math.random() * 0.3;
    
    positions[i3] = Math.cos(spiralTheta) * spiralRadius;
    positions[i3 + 1] = (Math.random() - 0.5) * 2;
    positions[i3 + 2] = Math.sin(spiralTheta) * spiralRadius;
    
    // Color based on position (create gradient effect)
    const distance = Math.sqrt(
        positions[i3] ** 2 + 
        positions[i3 + 1] ** 2 + 
        positions[i3 + 2] ** 2
    );
    const normalizedDistance = distance / 10;
    
    let color;
    if (normalizedDistance < 0.33) {
        color = color1.clone().lerp(color2, normalizedDistance * 3);
    } else if (normalizedDistance < 0.66) {
        color = color2.clone().lerp(color3, (normalizedDistance - 0.33) * 3);
    } else {
        color = color3.clone().lerp(color4, (normalizedDistance - 0.66) * 3);
    }
    
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
    
    // Size variation
    sizes[i] = Math.random() * 3 + 1;
}

particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

// Shader material for particles
const particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
        time: { value: 0 },
        mouse: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float time;
        uniform vec2 mouse;
        
        void main() {
            vColor = color;
            
            vec3 pos = position;
            
            // Mouse interaction - particles are attracted/repelled by mouse
            vec2 mouseEffect = mouse * 0.5;
            float mouseDist = distance(pos.xy, mouseEffect);
            float mouseStrength = 1.0 / (1.0 + mouseDist * 0.5);
            
            pos.xy += normalize(pos.xy - mouseEffect) * mouseStrength * 0.3;
            
            // Subtle wave animation
            pos.y += sin(time + pos.x * 0.5) * 0.1;
            pos.x += cos(time + pos.z * 0.5) * 0.1;
            
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * (300.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
        }
    `,
    fragmentShader: `
        varying vec3 vColor;
        
        void main() {
            float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
            float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
            
            // Glow effect
            vec3 glowColor = vColor * 2.0;
            gl_FragColor = vec4(glowColor, alpha * 0.8);
        }
    `,
    transparent: true,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
});

const particleSystem = new THREE.Points(particles, particleMaterial);
scene.add(particleSystem);

// Add ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Add point lights for depth
const light1 = new THREE.PointLight(0x667eea, 1, 100);
light1.position.set(5, 5, 5);
scene.add(light1);

const light2 = new THREE.PointLight(0x764ba2, 1, 100);
light2.position.set(-5, -5, -5);
scene.add(light2);

// Mouse interaction
const mouse = new THREE.Vector2();
let targetMouse = new THREE.Vector2();

window.addEventListener('mousemove', (event) => {
    targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    targetMouse.x *= 5;
    targetMouse.y *= 5;
});

// Touch interaction for mobile
window.addEventListener('touchmove', (event) => {
    event.preventDefault();
    const touch = event.touches[0];
    targetMouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;
    targetMouse.x *= 5;
    targetMouse.y *= 5;
});

// Animation loop
let time = 0;
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    time = clock.getElapsedTime();
    
    // Smooth mouse interpolation
    mouse.lerp(targetMouse, 0.05);
    
    // Update shader uniforms
    particleMaterial.uniforms.time.value = time;
    particleMaterial.uniforms.mouse.value = mouse;
    
    // Rotate particle system slowly
    particleSystem.rotation.y = time * 0.1;
    particleSystem.rotation.x = Math.sin(time * 0.05) * 0.1;
    
    // Camera auto-rotation with mouse influence
    camera.position.x = Math.sin(time * 0.2) * 0.5 + mouse.x * 0.1;
    camera.position.y = Math.cos(time * 0.15) * 0.5 + mouse.y * 0.1;
    camera.position.z = 5 + Math.sin(time * 0.1) * 0.5;
    camera.lookAt(0, 0, 0);
    
    // Rotate lights
    light1.position.x = Math.sin(time * 0.3) * 5;
    light1.position.y = Math.cos(time * 0.3) * 5;
    
    light2.position.x = Math.cos(time * 0.25) * 5;
    light2.position.y = Math.sin(time * 0.25) * 5;
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Update particle count display
document.getElementById('particle-count').textContent = `${particleCount.toLocaleString()} particles`;

// Hide loader
setTimeout(() => {
    document.getElementById('loader').style.display = 'none';
}, 1000);

// Start animation
animate();
