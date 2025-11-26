     // Three.js Scene Setup
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8fbff);
        
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ 
            canvas: document.getElementById('three-canvas'), 
            antialias: true,
            alpha: true 
        });
        
        // Set renderer size
        const canvasContainer = document.querySelector('.canvas-container');
        renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
        renderer.setClearColor(0x000000, 0);
        
        // Create cube with materials - using sky blue themed colors
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const materials = [
            new THREE.MeshBasicMaterial({ color: 0x3498db, transparent: true, opacity: 0.8 }), // Right - Blue
            new THREE.MeshBasicMaterial({ color: 0x5dade2, transparent: true, opacity: 0.8 }), // Left - Light Blue
            new THREE.MeshBasicMaterial({ color: 0x85c1e9, transparent: true, opacity: 0.8 }), // Top - Sky Blue
            new THREE.MeshBasicMaterial({ color: 0xaed6f1, transparent: true, opacity: 0.8 }), // Bottom - Light Sky Blue
            new THREE.MeshBasicMaterial({ color: 0xd6eaf8, transparent: true, opacity: 0.8 }), // Front - Very Light Blue
            new THREE.MeshBasicMaterial({ color: 0xebf5fb, transparent: true, opacity: 0.8 })  // Back - Off White
        ];
        
        const cube = new THREE.Mesh(geometry, materials);
        scene.add(cube);
        
        // Add wireframe
        const edges = new THREE.EdgesGeometry(geometry);
        const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x3498db }));
        cube.add(line);
        
        // Position camera
        camera.position.z = 5;
        
        // Add ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        
        // Add directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        // Mouse controls
        let isDragging = false;
        let previousMousePosition = {
            x: 0,
            y: 0
        };
        
        // Mouse event handlers
        renderer.domElement.addEventListener('mousedown', (e) => {
            isDragging = true;
        });
        
        renderer.domElement.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaMove = {
                x: e.offsetX - previousMousePosition.x,
                y: e.offsetY - previousMousePosition.y
            };
            
            cube.rotation.y += deltaMove.x * 0.01;
            cube.rotation.x += deltaMove.y * 0.01;
            
            previousMousePosition = {
                x: e.offsetX,
                y: e.offsetY
            };
        });
        
        renderer.domElement.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        renderer.domElement.addEventListener('mouseleave', () => {
            isDragging = false;
        });
        
        renderer.domElement.addEventListener('mousedown', (e) => {
            previousMousePosition = {
                x: e.offsetX,
                y: e.offsetY
            };
        });
        
        // Auto-rotation
        let autoRotate = true;
        
        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            
            if (autoRotate) {
                cube.rotation.x += 0.005;
                cube.rotation.y += 0.005;
            }
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        // UI Controls
        document.getElementById('rotate-toggle').addEventListener('click', function() {
            autoRotate = !autoRotate;
            const icon = this.querySelector('i');
            const text = this.querySelector('span');
            
            if (autoRotate) {
                icon.className = 'fas fa-pause';
                text.textContent = 'Pause Rotation';
            } else {
                icon.className = 'fas fa-play';
                text.textContent = 'Resume Rotation';
            }
        });
        
        document.getElementById('change-color').addEventListener('click', function() {
            const colors = [
                0x3498db, 0x5dade2, 0x85c1e9, 0xaed6f1, 0xd6eaf8, 0xebf5fb,
                0x2e86c1, 0x1b4f72, 0x2874a6, 0x5499c7, 0x7fb3d5, 0xa9cce3
            ];
            
            // Randomly change colors of cube faces
            cube.material.forEach(material => {
                material.color.setHex(colors[Math.floor(Math.random() * colors.length)]);
            });
        });
        
        document.getElementById('reset-view').addEventListener('click', function() {
            cube.rotation.x = 0;
            cube.rotation.y = 0;
            camera.position.z = 5;
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            const width = canvasContainer.clientWidth;
            const height = canvasContainer.clientHeight;
            
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            
            renderer.setSize(width, height);
        });