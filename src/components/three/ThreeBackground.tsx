"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // Scene setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        // --------------- GOLD PARTICLE SYSTEM ---------------
        const particleCount = 800;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        const goldColor1 = new THREE.Color("#D4AF37");
        const goldColor2 = new THREE.Color("#FFD700");
        const goldColor3 = new THREE.Color("#FFF1B8");

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 80;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

            const colorChoice = Math.random();
            let color: THREE.Color;
            if (colorChoice < 0.4) color = goldColor1;
            else if (colorChoice < 0.7) color = goldColor2;
            else color = goldColor3;

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;

            sizes[i] = Math.random() * 2.5 + 0.5;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 0.15,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
            sizeAttenuation: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // --------------- WIREFRAME SPHERE ---------------
        const sphereGeo = new THREE.IcosahedronGeometry(8, 1);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: 0xd4af37,
            wireframe: true,
            transparent: true,
            opacity: 0.08,
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.set(12, -3, -5);
        scene.add(sphere);

        // Secondary smaller sphere
        const sphereGeo2 = new THREE.IcosahedronGeometry(4, 1);
        const sphereMat2 = new THREE.MeshBasicMaterial({
            color: 0xffd700,
            wireframe: true,
            transparent: true,
            opacity: 0.06,
        });
        const sphere2 = new THREE.Mesh(sphereGeo2, sphereMat2);
        sphere2.position.set(-14, 5, -8);
        scene.add(sphere2);

        // --------------- MOUSE INTERACTION ---------------
        const mouse = { x: 0, y: 0 };
        const targetRotation = { x: 0, y: 0 };
        const currentRotation = { x: 0, y: 0 };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
            mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
            targetRotation.x = mouse.y * 0.2;
            targetRotation.y = mouse.x * 0.2;
        };

        window.addEventListener("mousemove", handleMouseMove);

        // --------------- RESIZE ---------------
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);

        // --------------- ANIMATION LOOP ---------------
        let frameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            frameId = requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();

            // Smooth mouse follow
            currentRotation.x += (targetRotation.x - currentRotation.x) * 0.05;
            currentRotation.y += (targetRotation.y - currentRotation.y) * 0.05;

            // Particle drift
            particles.rotation.x = currentRotation.x * 0.3 + elapsed * 0.03;
            particles.rotation.y = currentRotation.y * 0.3 + elapsed * 0.04;

            // Sphere rotations
            sphere.rotation.x = elapsed * 0.12;
            sphere.rotation.y = elapsed * 0.08 + currentRotation.y;

            sphere2.rotation.x = -elapsed * 0.08;
            sphere2.rotation.y = elapsed * 0.12 + currentRotation.x;

            renderer.render(scene, camera);
        };

        animate();

        // --------------- CLEANUP ---------------
        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
            renderer.dispose();
            geometry.dispose();
            material.dispose();
            sphereGeo.dispose();
            sphereMat.dispose();
            sphereGeo2.dispose();
            sphereMat2.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="fixed inset-0 pointer-events-none z-0"
            aria-hidden="true"
        />
    );
}
