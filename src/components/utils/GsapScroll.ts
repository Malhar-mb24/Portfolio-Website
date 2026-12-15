import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAR_TRIGGER_IDS = ["char-tl1", "char-tl2", "char-tl3"] as const;

let intensityInterval: ReturnType<typeof setInterval> | undefined;
let screenLightTimeline: gsap.core.Timeline | null = null;
let charTimelines: gsap.core.Timeline[] = [];

export function cleanupCharTimeline() {
  if (intensityInterval !== undefined) {
    clearInterval(intensityInterval);
    intensityInterval = undefined;
  }
  if (screenLightTimeline) {
    screenLightTimeline.kill();
    screenLightTimeline = null;
  }
  charTimelines.forEach((tl) => tl.kill());
  charTimelines = [];
  CHAR_TRIGGER_IDS.forEach((id) => {
    ScrollTrigger.getById(id)?.kill();
  });
}

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  cleanupCharTimeline();

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let intensity = 0;
  let screenLight: THREE.Mesh | null = null;
  let monitor: THREE.Mesh | null = null;

  character?.children.forEach((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (!material) return;
        material.transparent = true;
        material.opacity = 0;
        if (material.name === "Material.027") {
          monitor = mesh;
          material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight") {
      const mesh = object as THREE.Mesh;
      const material = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (material) {
        material.transparent = true;
        material.opacity = 0;
        material.emissive.set("#3ef7b4");
        if (!prefersReducedMotion) {
          screenLightTimeline = gsap
            .timeline({ repeat: -1, repeatRefresh: true })
            .to(material, {
              emissiveIntensity: () => intensity * 8,
              duration: () => Math.random() * 0.6,
              delay: () => Math.random() * 0.1,
            });
        }
      }
      screenLight = mesh;
    }
  });

  if (prefersReducedMotion || window.innerWidth <= 1024 || !character) {
    return;
  }

  intensityInterval = setInterval(() => {
    intensity = Math.random();
  }, 200);

  const tl1 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl1",
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  const tl2 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl2",
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  const tl3 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl3",
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  charTimelines = [tl1, tl2, tl3];

  const neckBone = character.getObjectByName("spine005");

  tl1
    .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
    .to(camera.position, { z: 22 }, 0)
    .fromTo(".character-model", { x: "16%" }, { x: "-25%", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "24%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: -40 }, { y: 0, duration: 1 }, 0);

  tl2
    .to(
      camera.position,
      { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
      0
    )
    .to(".about-section", { y: "14%", duration: 6 }, 0)
    .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
    .fromTo(
      ".character-model",
      { pointerEvents: "inherit" },
      { pointerEvents: "none", x: "-25%", delay: 2, duration: 5 },
      0
    )
    .to(character.rotation, { y: 0.85, x: 0.12, delay: 3, duration: 3 }, 0);

  if (neckBone) {
    tl2.to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0);
  }

  const monitorMesh = monitor as THREE.Mesh | null;
  if (monitorMesh) {
    const monitorMat = monitorMesh.material as
      | THREE.MeshStandardMaterial
      | undefined;
    if (monitorMat) {
      tl2.to(monitorMat, { opacity: 1, duration: 0.8, delay: 3.2 }, 0);
    }
    tl2.fromTo(
      monitorMesh.position,
      { y: -10, z: 2 },
      { y: 0, z: 0, delay: 1.5, duration: 3 },
      0
    );
  }

  const screenLightMesh = screenLight as THREE.Mesh | null;
  if (screenLightMesh) {
    const screenMat = screenLightMesh.material as
      | THREE.MeshStandardMaterial
      | undefined;
    if (screenMat) {
      tl2.to(screenMat, { opacity: 1, duration: 0.8, delay: 4.5 }, 0);
    }
  }

  tl2.fromTo(
    ".character-rim",
    { opacity: 1, scaleX: 1.4 },
    { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
    0.3
  );

  tl3
    .fromTo(
      ".character-model",
      { y: "0%" },
      { y: "-100%", duration: 4, ease: "none" },
      0
    )
    .to(character.rotation, { x: -0.04, duration: 2 }, 0);
}
