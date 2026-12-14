"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type SkillCategoryKey = "backend" | "ai" | "frontend" | "blockchain";

interface Skills3DCanvasProps {
  activeCategory: SkillCategoryKey | null;
  onSelectCategory?: (category: SkillCategoryKey) => void;
}

interface NodeMeta {
  category: SkillCategoryKey;
  mesh: THREE.Mesh;
  baseScale: number;
}

const CATEGORY_TARGETS: Record<SkillCategoryKey, { x: number; y: number }> = {
  backend: { x: 0.25, y: 0.3 },
  ai: { x: -0.25, y: 1.75 },
  frontend: { x: 0.2, y: 3.3 },
  blockchain: { x: -0.2, y: 4.85 },
};

const CLUSTER_ANGLES: Record<SkillCategoryKey, number> = {
  backend: 0,
  ai: Math.PI * 0.5,
  frontend: Math.PI,
  blockchain: Math.PI * 1.5,
};

export default function Skills3DCanvas({
  activeCategory,
  onSelectCategory,
}: Skills3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeCategoryRef = useRef<SkillCategoryKey | null>(activeCategory);
  const onSelectRef = useRef(onSelectCategory);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglSupported(false));
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 320;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Outer subtle wireframe globe
    const sphereGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const wireGeo = new THREE.WireframeGeometry(sphereGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd4d2ca,
      transparent: true,
      opacity: 0.75,
    });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireframe);

    // Equatorial & meridian hairlines
    const ringGeo = new THREE.RingGeometry(1.78, 1.79, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe4e2dc,
      side: THREE.DoubleSide,
    });
    const equator = new THREE.Mesh(ringGeo, ringMat);
    equator.rotation.x = Math.PI / 2;
    rootGroup.add(equator);

    // Spatial node clusters for each capability domain
    const nodes: NodeMeta[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const edgePositions: {
      cat: SkillCategoryKey;
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
    }[] = [];

    const categories: SkillCategoryKey[] = [
      "backend",
      "ai",
      "frontend",
      "blockchain",
    ];

    const centerAnchor = new THREE.Vector3(0, 0, 0);

    categories.forEach((cat) => {
      const baseAngle = CLUSTER_ANGLES[cat];
      const clusterPoints: THREE.Vector3[] = [];

      for (let i = 0; i < 4; i++) {
        const theta = baseAngle + (i - 1.5) * 0.28;
        const phi = Math.PI / 2 + ((i % 2 === 0 ? 1 : -1) * 0.35 + (i - 1.5) * 0.12);
        const r = 1.62;

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.cos(phi);
        const z = r * Math.sin(phi) * Math.sin(theta);

        const pos = new THREE.Vector3(x, y, z);
        clusterPoints.push(pos);

        const mat = new THREE.MeshBasicMaterial({ color: 0x111111 });
        const mesh = new THREE.Mesh(nodeGeo, mat);
        mesh.position.copy(pos);
        mesh.userData = { category: cat };
        rootGroup.add(mesh);

        nodes.push({ category: cat, mesh, baseScale: 1 });

        // Spoke to center
        const spokeGeo = new THREE.BufferGeometry().setFromPoints([
          centerAnchor,
          pos,
        ]);
        const spokeMat = new THREE.LineBasicMaterial({
          color: 0xe4e2dc,
          transparent: true,
          opacity: 0.55,
        });
        const spokeLine = new THREE.Line(spokeGeo, spokeMat);
        rootGroup.add(spokeLine);
        edgePositions.push({ cat, line: spokeLine, mat: spokeMat });
      }

      // Connect cluster nodes in a ring
      for (let i = 0; i < clusterPoints.length; i++) {
        const next = clusterPoints[(i + 1) % clusterPoints.length];
        const linkGeo = new THREE.BufferGeometry().setFromPoints([
          clusterPoints[i],
          next,
        ]);
        const linkMat = new THREE.LineBasicMaterial({
          color: 0xd4d2ca,
          transparent: true,
          opacity: 0.7,
        });
        const linkLine = new THREE.Line(linkGeo, linkMat);
        rootGroup.add(linkLine);
        edgePositions.push({ cat, line: linkLine, mat: linkMat });
      }
    });

    // Pointer interaction state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.006;
        velX = dy * 0.006;
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isDragging && Math.abs(velX) < 0.002 && Math.abs(velY) < 0.002) {
        // Treat as click — check if a node was clicked
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodes.map((n) => n.mesh));
        if (hits.length > 0 && onSelectRef.current) {
          const hitCat = hits[0].object.userData?.category as
            | SkillCategoryKey
            | undefined;
          if (hitCat) onSelectRef.current(hitCat);
        }
      }
      isDragging = false;
      container.style.cursor = "grab";
    };

    const domEl = renderer.domElement;
    container.style.cursor = "grab";
    domEl.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Render loop
    let animId = 0;
    const emeraldColor = new THREE.Color(0x15803d);
    const inkColor = new THREE.Color(0x111111);
    const mutedColor = new THREE.Color(0xa1a1aa);
    const activeEdgeColor = new THREE.Color(0x15803d);
    const idleEdgeColor = new THREE.Color(0xd4d2ca);

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const currentActive = activeCategoryRef.current;

      if (!isDragging) {
        if (currentActive) {
          const target = CATEGORY_TARGETS[currentActive];
          rootGroup.rotation.x += (target.x - rootGroup.rotation.x) * 0.05;
          rootGroup.rotation.y += (target.y - rootGroup.rotation.y) * 0.05;
        } else if (!prefersReducedMotion) {
          rootGroup.rotation.y += 0.0025 + velY;
          rootGroup.rotation.x += velX;
          velX *= 0.92;
          velY *= 0.92;
        }
      }

      // Update node colors & scales
      nodes.forEach((node) => {
        const mat = node.mesh.material as THREE.MeshBasicMaterial;
        const isMatch = currentActive === node.category;
        const targetColor = currentActive
          ? isMatch
            ? emeraldColor
            : mutedColor
          : inkColor;
        mat.color.lerp(targetColor, 0.14);

        const targetScale = isMatch ? 1.45 : currentActive ? 0.8 : 1.0;
        node.mesh.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.14
        );
      });

      // Update edge colors
      edgePositions.forEach((edge) => {
        const isMatch = currentActive === edge.cat;
        edge.mat.color.lerp(isMatch ? activeEdgeColor : idleEdgeColor, 0.14);
        edge.mat.opacity = isMatch ? 0.9 : currentActive ? 0.25 : 0.65;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);

      sphereGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodes.forEach((n) => (n.mesh.material as THREE.Material).dispose());
      edgePositions.forEach((e) => {
        e.line.geometry.dispose();
        e.mat.dispose();
      });

      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-6 text-center bg-[#F6F5F0] border border-[#E4E2DC] rounded-sm">
        <div className="font-mono text-xs text-[#52525B] uppercase tracking-wider mb-1">
          Capability Topology
        </div>
        <p className="text-xs text-[#52525B] max-w-xs">
          Backend &amp; Infra • AI Agents &amp; RAG • Frontend • Blockchain
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[320px] sm:h-[360px] bg-[#F6F5F0] border border-[#E4E2DC] rounded-sm overflow-hidden">
      <div
        ref={mountRef}
        className="w-full h-full"
        aria-label="Interactive 3D capability constellation. Drag to rotate or click a category."
      />
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-[#52525B]">
        <span>SPATIAL CAPABILITY GRAPH</span>
        <span className="text-[#15803D]">
          {activeCategory ? activeCategory.toUpperCase() : "DRAG TO ORBIT"}
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] text-[#52525B]">
        Hover or click a domain to focus nodes
      </div>
    </div>
  );
}
