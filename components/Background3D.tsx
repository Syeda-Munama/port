// "use client";

// import { useEffect, useRef } from "react";
// import * as THREE from "three";

// export default function Background3D() {
//   const containerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;

//     const prefersReducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(
//       50,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       100
//     );
//     camera.position.z = 9;

//     const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//     container.appendChild(renderer.domElement);

//     // Outer wireframe shape — amber to match the site accent.
//     const geometry = new THREE.IcosahedronGeometry(3, 1);
//     const material = new THREE.MeshBasicMaterial({
//       color: 0xe8a33d,
//       wireframe: true,
//       transparent: true,
//       opacity: 0.16,
//     });
//     const mesh = new THREE.Mesh(geometry, material);
//     scene.add(mesh);

//     // Smaller inner shape, counter-rotating, for depth.
//     const innerGeometry = new THREE.OctahedronGeometry(1.4, 0);
//     const innerMaterial = new THREE.MeshBasicMaterial({
//       color: 0xe8a33d,
//       wireframe: true,
//       transparent: true,
//       opacity: 0.22,
//     });
//     const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
//     scene.add(innerMesh);

//     let mouseX = 0;
//     let mouseY = 0;
//     const onMouseMove = (e: MouseEvent) => {
//       mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
//       mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
//     };
//     window.addEventListener("mousemove", onMouseMove);

//     const onResize = () => {
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(window.innerWidth, window.innerHeight);
//     };
//     window.addEventListener("resize", onResize);

//     let raf = 0;
//     const animate = () => {
//       if (!prefersReducedMotion) {
//         mesh.rotation.x += 0.0009;
//         mesh.rotation.y += 0.0014;
//         innerMesh.rotation.x -= 0.0011;
//         innerMesh.rotation.y -= 0.0007;
//       }

//       // Gentle parallax toward the mouse position.
//       camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.02;
//       camera.position.y += (-mouseY * 0.6 - camera.position.y) * 0.02;
//       camera.lookAt(scene.position);

//       renderer.render(scene, camera);
//       raf = requestAnimationFrame(animate);
//     };
//     animate();

//     return () => {
//       cancelAnimationFrame(raf);
//       window.removeEventListener("mousemove", onMouseMove);
//       window.removeEventListener("resize", onResize);
//       geometry.dispose();
//       material.dispose();
//       innerGeometry.dispose();
//       innerMaterial.dispose();
//       renderer.dispose();
//       container.removeChild(renderer.domElement);
//     };
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       className="pointer-events-none fixed inset-0 -z-10"
//       aria-hidden="true"
//     />
//   );
// }
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Bubbles need light to look glossy/bubbly (unlike the old flat wireframe).
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xe8a33d, 3, 30);
    keyLight.position.set(4, 3, 6);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0xffffff, 1, 30);
    fillLight.position.set(-5, -3, 4);
    scene.add(fillLight);

    // A handful of soft floating "bubbles" — varied sizes, positions, speeds.
    type Bubble = {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      floatSpeed: number;
      floatAmplitude: number;
      driftSpeed: number;
      driftAmplitude: number;
      phase: number;
      spinSpeed: number;
    };

    const bubbles: Bubble[] = [];
    const bubbleCount = 9;

    for (let i = 0; i < bubbleCount; i++) {
      const radius = 0.35 + Math.random() * 0.9;
      const geometry = new THREE.SphereGeometry(radius, 32, 32);
      const material = new THREE.MeshStandardMaterial({
        color: 0xe8a33d,
        transparent: true,
        opacity: 0.1 + Math.random() * 0.08,
        roughness: 0.15,
        metalness: 0.05,
      });
      const mesh = new THREE.Mesh(geometry, material);

      const baseX = (Math.random() - 0.5) * 10;
      const baseY = (Math.random() - 0.5) * 7;
      mesh.position.set(baseX, baseY, (Math.random() - 0.5) * 4);
      scene.add(mesh);

      bubbles.push({
        mesh,
        baseX,
        baseY,
        floatSpeed: 0.25 + Math.random() * 0.35,
        floatAmplitude: 0.6 + Math.random() * 0.8,
        driftSpeed: 0.15 + Math.random() * 0.2,
        driftAmplitude: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.002,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        for (const b of bubbles) {
          b.mesh.position.y =
            b.baseY + Math.sin(t * b.floatSpeed + b.phase) * b.floatAmplitude;
          b.mesh.position.x =
            b.baseX + Math.cos(t * b.driftSpeed + b.phase) * b.driftAmplitude;
          b.mesh.rotation.y += b.spinSpeed;
          b.mesh.rotation.x += b.spinSpeed * 0.6;
        }
      }

      // Gentle parallax toward the mouse position.
      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.6 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      for (const b of bubbles) {
        b.mesh.geometry.dispose();
        (b.mesh.material as THREE.Material).dispose();
      }
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    />
  );
}