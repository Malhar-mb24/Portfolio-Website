import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";
import {
  applyAvatarEnhancements,
  AvatarEnhancementsHandle,
} from "./avatarEnhancements";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  let enhancementsHandle: AvatarEnhancementsHandle | null = null;
  let loadedRoot: THREE.Object3D | null = null;
  let isDisposed = false;

  const loadCharacter = async (): Promise<GLTF | null> => {
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      if (isDisposed) return null;

      const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      return await new Promise<GLTF | null>((resolve, reject) => {
        loader.load(
          blobUrl,
          async (gltf) => {
            URL.revokeObjectURL(blobUrl);
            if (isDisposed) {
              dracoLoader.dispose();
              resolve(null);
              return;
            }

            const character = gltf.scene;
            loadedRoot = character;
            enhancementsHandle = applyAvatarEnhancements(character);
            await renderer.compileAsync(character, camera, scene);

            if (isDisposed) {
              enhancementsHandle?.dispose();
              enhancementsHandle = null;
              dracoLoader.dispose();
              resolve(null);
              return;
            }

            character.traverse((child: THREE.Object3D) => {
              if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                mesh.castShadow = true;
                mesh.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });

            resolve(gltf);
            setCharTimeline(character, camera);
            const footR = character.getObjectByName("footR");
            const footL = character.getObjectByName("footL");
            if (footR) footR.position.y = 3.36;
            if (footL) footL.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            URL.revokeObjectURL(blobUrl);
            dracoLoader.dispose();
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      });
    } catch (err) {
      dracoLoader.dispose();
      console.error(err);
      throw err;
    }
  };

  const disposeCharacter = () => {
    isDisposed = true;
    enhancementsHandle?.dispose();
    enhancementsHandle = null;
    if (loadedRoot) {
      loadedRoot.traverse((child: THREE.Object3D) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        mats.forEach((mat) => {
          if (!mat) return;
          const stdMat = mat as THREE.MeshStandardMaterial;
          stdMat.map?.dispose();
          mat.dispose();
        });
      });
      loadedRoot = null;
    }
    dracoLoader.dispose();
  };

  return { loadCharacter, disposeCharacter };
};

export default setCharacter;
