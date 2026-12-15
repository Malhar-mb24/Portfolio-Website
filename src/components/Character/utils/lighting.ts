import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  let isDisposed = false;
  let envTexture: THREE.DataTexture | null = null;
  const activeTweens: gsap.core.Tween[] = [];

  // Cool silver studio key light preserves warm skin tones & adds metallic highlights
  const directionalLight = new THREE.DirectionalLight(0xeaf2f6, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  // Subtle mint rim accent from rear-left to separate dark clothing & frames
  const rimLight = new THREE.DirectionalLight(0x3ef7b4, 0);
  rimLight.position.set(2.4, 1.8, -2.2);
  scene.add(rimLight);

  // Monitor screen point light
  const pointLight = new THREE.PointLight(0x3ef7b4, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      if (isDisposed) {
        texture.dispose();
        return;
      }
      texture.mapping = THREE.EquirectangularReflectionMapping;
      envTexture = texture;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: THREE.Object3D | null) {
    if (!screenLight) return;
    const mesh = screenLight as THREE.Mesh;
    const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
    if (!mat) return;

    if (mat.opacity > 0.9) {
      pointLight.intensity = mat.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }

  const duration = 2;
  const ease = "power2.inOut";

  function turnOnLights() {
    if (isDisposed) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      scene.environmentIntensity = 0.72;
      directionalLight.intensity = 1.25;
      rimLight.intensity = 0.52;
      gsap.set(".character-rim", { y: "55%", opacity: 1 });
      return;
    }

    activeTweens.push(
      gsap.to(scene, {
        environmentIntensity: 0.72,
        duration: duration,
        ease: ease,
      }),
      gsap.to(directionalLight, {
        intensity: 1.25,
        duration: duration,
        ease: ease,
      }),
      gsap.to(rimLight, {
        intensity: 0.52,
        duration: duration,
        ease: ease,
      }),
      gsap.to(".character-rim", {
        y: "55%",
        opacity: 1,
        delay: 0.2,
        duration: 2,
      })
    );
  }

  function disposeLighting() {
    isDisposed = true;
    activeTweens.forEach((tween) => tween.kill());
    activeTweens.length = 0;
    if (envTexture) {
      if (scene.environment === envTexture) {
        scene.environment = null;
      }
      envTexture.dispose();
      envTexture = null;
    }
    directionalLight.shadow.map?.dispose();
    pointLight.shadow.map?.dispose();
    directionalLight.dispose();
    rimLight.dispose();
    pointLight.dispose();
  }

  return { setPointLight, turnOnLights, disposeLighting };
};

export default setLighting;
