import * as THREE from "three";
import {
  createBrowlineSpectaclesGroup,
  enhanceHairGeometry,
  enhanceShirtArmsGeometry,
} from "./avatarAccessories";
import {
  createBlackTShirtMaterial,
  createBlueJeansMaterial,
  createBrownEyeMaterial,
  createCurlyHairMaterial,
  createFaceSkinMaterial,
} from "./avatarTextures";

export interface AvatarEnhancementsHandle {
  dispose: () => void;
}

export function applyAvatarEnhancements(
  character: THREE.Object3D
): AvatarEnhancementsHandle {
  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const materialsToDispose: THREE.Material[] = [];
  const texturesToDispose: THREE.Texture[] = [];

  const skinBaseHex = 0xd29671;

  // Bind-pose face likeness shader (warm skin, mustache, soul patch, short stubble, sideburns)
  const faceSkinMaterial = createFaceSkinMaterial(
    {
      baseColor: skinBaseHex,
      roughness: 0.64,
      metalness: 0.02,
      envMapIntensity: 0.54,
    },
    materialsToDispose
  );

  // Matching warm skin material for ears, neck, and hands
  const skinMaterial = new THREE.MeshStandardMaterial({
    color: skinBaseHex,
    roughness: 0.64,
    metalness: 0.02,
    envMapIntensity: 0.54,
  });

  // Curly jet-black hair material with physical hair sheen and organic wave shading
  const curlyHairMaterial = createCurlyHairMaterial(materialsToDispose);

  const eyebrowMaterial = new THREE.MeshStandardMaterial({
    color: 0x121215,
    roughness: 0.52,
    metalness: 0.05,
    envMapIntensity: 0.6,
  });

  // Fitted matte-black short-sleeve crew-neck T-shirt with exposed forearms on BODY.SHIRT
  const blackTShirtMaterial = createBlackTShirtMaterial(
    skinBaseHex,
    materialsToDispose
  );

  // Classic medium-dark indigo blue denim jeans on Pant
  const blueJeansMaterial = createBlueJeansMaterial(materialsToDispose);

  const shoeMaterial = new THREE.MeshStandardMaterial({
    color: 0x171a1f,
    roughness: 0.48,
    metalness: 0.14,
    envMapIntensity: 0.68,
  });

  const soleMaterial = new THREE.MeshStandardMaterial({
    color: 0xdde0e5,
    roughness: 0.42,
    metalness: 0.06,
    envMapIntensity: 0.65,
  });

  const chairMaterial = new THREE.MeshStandardMaterial({
    color: 0x181d21,
    roughness: 0.35,
    metalness: 0.68,
    envMapIntensity: 0.95,
  });

  const deskMaterial = new THREE.MeshStandardMaterial({
    color: 0x12171a,
    roughness: 0.55,
    metalness: 0.25,
    envMapIntensity: 0.65,
  });

  const chromePropMaterial = new THREE.MeshStandardMaterial({
    color: 0xbac4cb,
    roughness: 0.22,
    metalness: 0.86,
    envMapIntensity: 1.05,
  });

  const deskPadMaterial = new THREE.MeshStandardMaterial({
    color: 0x0f1417,
    roughness: 0.68,
    metalness: 0.12,
    envMapIntensity: 0.5,
  });

  materialsToDispose.push(
    skinMaterial,
    eyebrowMaterial,
    shoeMaterial,
    soleMaterial,
    chairMaterial,
    deskMaterial,
    chromePropMaterial,
    deskPadMaterial
  );

  const meshMaterialMap: Record<string, THREE.Material> = {
    Plane007: faceSkinMaterial,
    Ear001: skinMaterial,
    Neck: skinMaterial,
    Hand: skinMaterial,
    hair: curlyHairMaterial,
    IronpCube3004: curlyHairMaterial,
    Eyebrow: eyebrowMaterial,
    BODYSHIRT: blackTShirtMaterial,
    Pant: blueJeansMaterial,
    Shoe: shoeMaterial,
    Sole: soleMaterial,
    Cube002: chairMaterial,
    Plane002: deskMaterial,
    Plane003: chromePropMaterial,
    Plane015: deskPadMaterial,
  };

  character.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;

    const normalizedName = mesh.name.replace(/[.:\s]/g, "");

    if (normalizedName === "EYEs001" && mesh.material) {
      const brownEyeMat = createBrownEyeMaterial(
        mesh.material,
        materialsToDispose,
        texturesToDispose
      );
      if (brownEyeMat) {
        mesh.material = brownEyeMat;
      }
      return;
    }

    if (normalizedName === "hair" || normalizedName === "IronpCube3004") {
      enhanceHairGeometry(mesh, geometriesToDispose);
    } else if (normalizedName === "BODYSHIRT") {
      enhanceShirtArmsGeometry(mesh, geometriesToDispose);
    }

    const assignedMaterial =
      meshMaterialMap[mesh.name] ?? meshMaterialMap[normalizedName];
    if (assignedMaterial) {
      mesh.material = assignedMaterial;
    }
  });

  const attachedGroups: THREE.Group[] = [];

  // Attach browline half-rim glasses to spine006 (head bone)
  const headBone =
    character.getObjectByName("spine006") ??
    character.getObjectByName("spine.006");
  if (headBone && !headBone.getObjectByName("avatar-spectacles")) {
    const spectaclesGroup = createBrowlineSpectaclesGroup(
      geometriesToDispose,
      materialsToDispose
    );
    headBone.add(spectaclesGroup);
    attachedGroups.push(spectaclesGroup);
  }

  return {
    dispose: () => {
      attachedGroups.forEach((group) => {
        if (group.parent) {
          group.parent.remove(group);
        }
      });
      geometriesToDispose.forEach((geometry) => geometry.dispose());
      materialsToDispose.forEach((material) => material.dispose());
      texturesToDispose.forEach((texture) => texture.dispose());
    },
  };
}
