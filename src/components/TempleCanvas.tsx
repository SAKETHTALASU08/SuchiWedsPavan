"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface TempleCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  litWicks: number;
  blessingCount: number;
  gateOpen: boolean;
}

export default function TempleCanvas({
  scrollProgressRef,
  litWicks,
  blessingCount,
  gateOpen,
}: TempleCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const litWicksRef = useRef(litWicks);
  const blessingCountRef = useRef(blessingCount);
  const gateOpenRef = useRef(gateOpen);

  useEffect(() => {
    litWicksRef.current = litWicks;
  }, [litWicks]);

  useEffect(() => {
    blessingCountRef.current = blessingCount;
  }, [blessingCount]);

  useEffect(() => {
    gateOpenRef.current = gateOpen;
  }, [gateOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const bgDawn = new THREE.Color("#1a1428");
    const bgDay = new THREE.Color("#221b2e");
    const bgDusk = new THREE.Color("#141226");
    const bgNight = new THREE.Color("#070d1f");

    scene.background = bgDawn.clone();
    scene.fog = new THREE.FogExp2("#1a1428", 0.022);

    // Phones: lighter renderer to keep scrolling smooth and save battery
    const touch = window.matchMedia("(pointer: coarse)").matches;

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / container.clientHeight,
      0.1,
      160
    );
    camera.position.set(0, 14, 24);

    const renderer = new THREE.WebGLRenderer({
      antialias: !touch,
      powerPreference: touch ? "default" : "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight("#f3dd9e", 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#ffd89b", 1.35);
    keyLight.position.set(8, 18, 12);
    scene.add(keyLight);

    const warmRim = new THREE.PointLight("#ff8c3a", 2.2, 45);
    warmRim.position.set(0, 5, -10);
    scene.add(warmRim);

    // Shared materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: "#d9bc77",
      metalness: 0.78,
      roughness: 0.28,
      emissive: "#4a3208",
      emissiveIntensity: 0.25,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: "#2c2433",
      metalness: 0.15,
      roughness: 0.85,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: "#1a1724",
      metalness: 0.1,
      roughness: 0.9,
    });
    const crimsonMat = new THREE.MeshStandardMaterial({
      color: "#7c1926",
      metalness: 0.2,
      roughness: 0.65,
    });

    // 1. Starfield for dusk & night chapters
    const starCount = 500;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 110;
      starPositions[i * 3 + 1] = Math.random() * 45 + 4;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 120 - 15;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: "#f8ebd2",
      size: 0.18,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Instanced Sky Lanterns (Chapter I - Opening & Arrival)
    const lanternCount = 36;
    const lanternGeo = new THREE.CylinderGeometry(0.28, 0.2, 0.55, 8);
    const lanternMat = new THREE.MeshStandardMaterial({
      color: "#ffbb55",
      emissive: "#ff7a1a",
      emissiveIntensity: 1.6,
      roughness: 0.4,
      transparent: true,
      opacity: 0.92,
    });
    const lanterns = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternCount);
    const lanternSeeds = Array.from({ length: lanternCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 26,
      y: 2 + Math.random() * 18,
      z: 6 + (Math.random() - 0.5) * 26,
      speed: 0.25 + (i % 5) * 0.08,
      phase: Math.random() * Math.PI * 2,
    }));
    scene.add(lanterns);

    // 3. Gopuram (Temple Tower) at z = -4
    const gopuramGroup = new THREE.Group();
    gopuramGroup.position.set(0, 0, -4);
    const baseLeft = new THREE.Mesh(new THREE.BoxGeometry(2.8, 4.2, 2.6), stoneMat);
    baseLeft.position.set(-2.6, 2.1, 0);
    const baseRight = new THREE.Mesh(new THREE.BoxGeometry(2.8, 4.2, 2.6), stoneMat);
    baseRight.position.set(2.6, 2.1, 0);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.1, 2.8), stoneMat);
    lintel.position.set(0, 4.6, 0);
    gopuramGroup.add(baseLeft, baseRight, lintel);

    // Stepped gopuram tiers
    for (let t = 0; t < 5; t++) {
      const w = 7.2 - t * 1.1;
      const d = 2.4 - t * 0.3;
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(w, 1.05, d),
        t % 2 === 0 ? crimsonMat : stoneMat
      );
      tier.position.set(0, 5.6 + t * 1.05, 0);
      gopuramGroup.add(tier);
    }
    // Top barrel vault & gold kalasams
    const crest = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 2.4, 12),
      goldMat
    );
    crest.rotation.z = Math.PI / 2;
    crest.position.set(0, 10.9, 0);
    gopuramGroup.add(crest);

    for (let k = -2; k <= 2; k++) {
      const kalasam = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.55, 8),
        goldMat
      );
      kalasam.position.set(k * 0.5, 11.75, 0);
      gopuramGroup.add(kalasam);
    }
    scene.add(gopuramGroup);

    // 4. Threshold Muggulu (Kolam) & Pillar Hall (z = -6 to -24)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 80),
      darkStoneMat
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -25);
    scene.add(floor);

    const mugguluGroup = new THREE.Group();
    mugguluGroup.position.set(0, 0.03, -8);
    for (let r = 1; r <= 3; r++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r * 0.75 - 0.04, r * 0.75, 32),
        new THREE.MeshBasicMaterial({
          color: "#f5e6c8",
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      mugguluGroup.add(ring);
    }
    scene.add(mugguluGroup);

    // Mandapam Pillars
    const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 5.2, 8);
    const capitalGeo = new THREE.BoxGeometry(1.0, 0.45, 1.0);
    for (let i = 0; i < 6; i++) {
      const z = -10 - i * 3.2;
      for (const side of [-3.4, 3.4]) {
        const pillar = new THREE.Mesh(pillarGeo, stoneMat);
        pillar.position.set(side, 2.6, z);
        const cap = new THREE.Mesh(capitalGeo, goldMat);
        cap.position.set(side, 5.2, z);
        scene.add(pillar, cap);
      }
    }

    // 5. Muhurtham 5-wick Brass Kuthuvilakku (z = -28)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(0, 0, -28);
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.85, 0.35, 16),
      goldMat
    );
    lampBase.position.y = 0.18;
    const lampStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.22, 2.1, 12),
      goldMat
    );
    lampStem.position.y = 1.3;
    const lampBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.28, 0.32, 16),
      goldMat
    );
    lampBowl.position.y = 2.4;
    const lampFinial = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.65, 12),
      goldMat
    );
    lampFinial.position.y = 2.85;
    lampGroup.add(lampBase, lampStem, lampBowl, lampFinial);

    const flameGeo = new THREE.ConeGeometry(0.08, 0.26, 8);
    const flames: THREE.Mesh[] = [];
    for (let w = 0; w < 5; w++) {
      const angle = (w / 5) * Math.PI * 2;
      const flameMat = new THREE.MeshBasicMaterial({
        color: "#ffaa33",
        transparent: true,
        opacity: 0.95,
      });
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(Math.cos(angle) * 0.56, 2.68, Math.sin(angle) * 0.56);
      lampGroup.add(flame);
      flames.push(flame);
    }
    const lampLight = new THREE.PointLight("#ffaa44", 3.5, 18);
    lampLight.position.set(0, 3.1, 0);
    lampGroup.add(lampLight);
    scene.add(lampGroup);

    // 6. Temple Tank & Floating Oil Lamps (z = -46)
    const tankWater = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 28),
      new THREE.MeshStandardMaterial({
        color: "#09152e",
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    tankWater.rotation.x = -Math.PI / 2;
    tankWater.position.set(0, 0.04, -48);
    scene.add(tankWater);

    const diyaCount = 90;
    const diyaGeo = new THREE.ConeGeometry(0.12, 0.22, 6);
    const diyaMat = new THREE.MeshBasicMaterial({ color: "#ffb84d" });
    const diyas = new THREE.InstancedMesh(diyaGeo, diyaMat, diyaCount);
    const diyaSeeds = Array.from({ length: diyaCount }, (_, i) => {
      const row = Math.floor(i / 10);
      const col = i % 10;
      return {
        x: (col - 4.5) * 2.2 + (Math.random() - 0.5) * 0.9,
        z: -38 - row * 2.1 + (Math.random() - 0.5) * 0.7,
        dist: Math.hypot((col - 4.5) * 2.2, row * 2.1),
        phase: Math.random() * Math.PI * 2,
      };
    });
    scene.add(diyas);

    // Camera path keyframes
    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let rafId = 0;

    const handleResize = () => {
      // Container is 100lvh, so a collapsing phone toolbar doesn't resize the scene
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const rawP = Math.max(0, Math.min(1, scrollProgressRef.current));
      const p = gateOpenRef.current ? rawP : 0;

      // Camera journey along Z from +22 (sky lanterns) to -44 (temple tank)
      const targetZ = 22 - p * 64;
      const targetY =
        p < 0.18
          ? 13 - (p / 0.18) * 9.8 // descend from clouds to gopuram
          : p < 0.55
            ? 3.2 + Math.sin(p * Math.PI) * 0.5
            : 3.4 + (p - 0.55) * 3.2; // rise slightly over courtyard & tank
      const targetX = Math.sin(p * Math.PI * 2) * 0.65;

      if (prefersReducedMotion) {
        camera.position.set(targetX, targetY, targetZ);
      } else {
        camera.position.x += (targetX - camera.position.x) * 0.08;
        camera.position.y += (targetY - camera.position.y) * 0.08;
        camera.position.z += (targetZ - camera.position.z) * 0.08;
      }
      camera.lookAt(0, Math.max(1.8, targetY - 0.8), camera.position.z - 12);

      // Lighting & Sky color progression: Dawn -> Daylight -> Dusk -> Night
      const skyColor = new THREE.Color();
      if (p < 0.25) {
        skyColor.lerpColors(bgDawn, bgDay, p / 0.25);
      } else if (p < 0.55) {
        skyColor.lerpColors(bgDay, bgDusk, (p - 0.25) / 0.3);
      } else {
        skyColor.lerpColors(bgDusk, bgNight, (p - 0.55) / 0.45);
      }
      scene.background = skyColor;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(skyColor);
      }
      starMat.opacity = 0.25 + p * 0.65;

      // Animate sky lanterns
      for (let i = 0; i < lanternCount; i++) {
        const s = lanternSeeds[i];
        const yOffset = prefersReducedMotion ? 0 : (t * s.speed) % 18;
        dummy.position.set(
          s.x + (prefersReducedMotion ? 0 : Math.sin(t * 0.5 + s.phase) * 0.5),
          ((s.y + yOffset) % 20) + 1.5,
          s.z
        );
        dummy.rotation.y = t * 0.2 + s.phase;
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        lanterns.setMatrixAt(i, dummy.matrix);
      }
      lanterns.instanceMatrix.needsUpdate = true;

      // Animate 5-wick Kuthuvilakku flames
      const activeWicks = Math.max(litWicksRef.current, p > 0.35 ? 5 : 1);
      flames.forEach((flame, idx) => {
        const isLit = idx < activeWicks;
        flame.visible = isLit;
        if (isLit && !prefersReducedMotion) {
          const flicker = 0.9 + Math.sin(t * 9 + idx * 1.7) * 0.15;
          flame.scale.set(1, flicker, 1);
        }
      });

      // Animate floating diyas on temple tank (wave based on scroll & blessings)
      const waveThreshold = Math.max(
        0,
        (p - 0.68) * 32 + blessingCountRef.current * 4
      );
      for (let i = 0; i < diyaCount; i++) {
        const d = diyaSeeds[i];
        const lit = d.dist <= waveThreshold || i < blessingCountRef.current * 3;
        dummy.position.set(
          d.x,
          lit
            ? 0.16 +
              (prefersReducedMotion ? 0 : Math.sin(t * 2 + d.phase) * 0.03)
            : -2,
          d.z
        );
        const s = lit
          ? 0.9 + (prefersReducedMotion ? 0 : Math.sin(t * 7 + d.phase) * 0.15)
          : 0.001;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        diyas.setMatrixAt(i, dummy.matrix);
      }
      diyas.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      lanternGeo.dispose();
      lanternMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      pillarGeo.dispose();
      capitalGeo.dispose();
      lampBase.dispose();
      lampStem.dispose();
      lampBowl.dispose();
      lampFinial.dispose();
      flameGeo.dispose();
      diyaGeo.dispose();
      diyaMat.dispose();
      goldMat.dispose();
      stoneMat.dispose();
      darkStoneMat.dispose();
      crimsonMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-x-0 top-0 -z-10 h-lvh pointer-events-none"
      aria-hidden="true"
    />
  );
}
