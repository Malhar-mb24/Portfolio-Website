import * as THREE from "three";

export interface SkinPaletteConfig {
  baseColor: number;
  roughness?: number;
  metalness?: number;
  envMapIntensity?: number;
}

/**
 * Recolors the GLTF's embedded eye baseColorTexture from violet/purple irises
 * to natural warm dark brown while keeping sclera and pupil intact.
 */
export function createBrownEyeMaterial(
  sourceMaterial: THREE.Material | THREE.Material[],
  materialsToDispose: THREE.Material[],
  texturesToDispose: THREE.Texture[]
): THREE.Material | null {
  const mat = Array.isArray(sourceMaterial) ? sourceMaterial[0] : sourceMaterial;
  const stdMat = mat as THREE.MeshStandardMaterial | undefined;
  const sourceTex = stdMat?.map;
  const sourceImg = sourceTex?.image as
    | CanvasImageSource & { width?: number; height?: number }
    | undefined;

  if (
    !sourceTex ||
    !sourceImg ||
    !sourceImg.width ||
    !sourceImg.height ||
    typeof document === "undefined"
  ) {
    return null;
  }

  const width = sourceImg.width;
  const height = sourceImg.height;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(sourceImg, 0, 0, width, height);
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    if (a < 10) continue;

    // Detect purple/indigo iris pixels (blue strongly dominates red & green)
    const isIrisHue = b > 35 && b > g * 1.15 && (b > r * 1.06 || r - g > 14);
    if (isIrisHue) {
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const irisTone = Math.min(1, lum * 1.45);
      data[i] = Math.round(44 + irisTone * 82);
      data[i + 1] = Math.round(24 + irisTone * 46);
      data[i + 2] = Math.round(14 + irisTone * 24);
    }
  }

  ctx.putImageData(imgData, 0, 0);

  const recoloredTex = new THREE.CanvasTexture(canvas);
  recoloredTex.colorSpace = THREE.SRGBColorSpace;
  recoloredTex.flipY = sourceTex.flipY;
  recoloredTex.wrapS = sourceTex.wrapS;
  recoloredTex.wrapT = sourceTex.wrapT;
  recoloredTex.needsUpdate = true;

  const eyeMaterial = new THREE.MeshStandardMaterial({
    map: recoloredTex,
    roughness: 0.08,
    metalness: 0.02,
    envMapIntensity: 1.2,
    side: stdMat?.side ?? THREE.DoubleSide,
  });

  texturesToDispose.push(recoloredTex);
  materialsToDispose.push(eyeMaterial);
  return eyeMaterial;
}

const GLSL_NOISE_HELPERS = `
float avatarHash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float avatarNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(avatarHash(i), avatarHash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(avatarHash(i + vec3(0.0, 1.0, 0.0)), avatarHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(avatarHash(i + vec3(0.0, 0.0, 1.0)), avatarHash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(avatarHash(i + vec3(0.0, 1.0, 1.0)), avatarHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z
  );
}`;

/**
 * Face skin material bound to Plane.007 undeformed bind-pose coordinates so
 * the groomed mustache, soul patch, jawline stubble, sideburns, and natural lip
 * shading track every head turn, blink, and scroll pose without sliding.
 */
export function createFaceSkinMaterial(
  config: SkinPaletteConfig,
  materialsToDispose: THREE.Material[]
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: config.baseColor,
    roughness: config.roughness ?? 0.64,
    metalness: config.metalness ?? 0.02,
    envMapIntensity: config.envMapIntensity ?? 0.54,
  });

  mat.customProgramCacheKey = () => "avatar-face-likeness-v3";

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBindPos = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;
        ${GLSL_NOISE_HELPERS}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 p = vBindPos;
        float ax = abs(p.x);
        float fineGrain = avatarNoise(p * 86.0);
        float strandGrain = avatarNoise(vec3(p.x * 98.0, p.y * 30.0, p.z * 58.0));

        // Soft cheek & nose-bridge subsurface warmth
        float cheekDist = length(vec2((ax - 0.48) * 1.45, p.y - 12.90));
        float cheekWarmth = smoothstep(0.38, 0.05, cheekDist) * smoothstep(0.62, 0.85, p.z);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.42, 0.31), cheekWarmth * 0.14);

        // Natural muted lip tint centered on mouth line (bind y ~ 12.53..12.63)
        float lipField = length(vec2(p.x / 0.22, (p.y - 12.575) / 0.055));
        float lipMask = smoothstep(1.15, 0.45, lipField) * smoothstep(0.82, 0.90, p.z);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.30, 0.25), lipMask * 0.34);

        // Defined trimmed mustache (bind y ~ 12.65..12.78 arching cleanly to corners)
        float stacheCenterY = 12.735 - 0.24 * (ax * ax) - 0.12 * ax;
        float stacheYDist = abs(p.y - stacheCenterY);
        float stacheWidthMask = smoothstep(0.32, 0.19, ax);
        float stacheThickness = mix(0.042, 0.026, smoothstep(0.0, 0.28, ax));
        float mustacheMask = smoothstep(stacheThickness + 0.015, stacheThickness - 0.008, stacheYDist)
          * stacheWidthMask
          * smoothstep(0.84, 0.93, p.z);
        float philtrumNotch = 1.0 - 0.28 * smoothstep(0.032, 0.0, ax) * smoothstep(12.71, 12.78, p.y);
        mustacheMask *= philtrumNotch * (0.78 + 0.22 * strandGrain);

        // Focused soul patch beneath lower lip (bind y ~ 12.39..12.48)
        float soulDist = length(vec2(p.x / 0.070, (p.y - 12.425) / 0.046));
        float soulMask = smoothstep(1.16, 0.38, soulDist)
          * smoothstep(0.84, 0.92, p.z)
          * (0.76 + 0.24 * fineGrain);

        // Groomed short stubble along chin & jawline curve
        float chinStubble = smoothstep(0.45, 0.08, ax)
          * smoothstep(11.96, 12.06, p.y)
          * smoothstep(12.39, 12.22, p.y)
          * smoothstep(0.32, 0.58, p.z);
        float jawLineUpper = 12.33 + 0.54 * ax;
        float jawStubble = smoothstep(0.24, 0.88, ax)
          * smoothstep(11.96, 12.10, p.y)
          * smoothstep(jawLineUpper + 0.08, jawLineUpper - 0.16, p.y)
          * smoothstep(-0.08, 0.32, p.z);
        float stubbleMask = clamp(max(chinStubble, jawStubble * 0.78), 0.0, 1.0)
          * smoothstep(0.26, 0.78, fineGrain);

        // Neat tapered sideburns descending cleanly in front of the ears
        float sideburnY = smoothstep(12.66, 12.84, p.y) * smoothstep(13.68, 13.45, p.y);
        float sideburnX = smoothstep(0.75, 0.84, ax);
        float sideburnZ = smoothstep(0.01, 0.12, p.z) * smoothstep(0.48, 0.30, p.z);
        float sideburnMask = sideburnY * sideburnX * sideburnZ * (0.72 + 0.28 * strandGrain);

        vec3 facialHairColor = vec3(0.055, 0.048, 0.048);
        vec3 stubbleTint = vec3(0.11, 0.085, 0.078);

        diffuseColor.rgb = mix(diffuseColor.rgb, stubbleTint, stubbleMask * 0.34);
        diffuseColor.rgb = mix(diffuseColor.rgb, facialHairColor, clamp(mustacheMask * 0.86, 0.0, 0.90));
        diffuseColor.rgb = mix(diffuseColor.rgb, facialHairColor, clamp(soulMask * 0.82, 0.0, 0.86));
        diffuseColor.rgb = mix(diffuseColor.rgb, facialHairColor, clamp(sideburnMask * 0.80, 0.0, 0.84));`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        float tZone = smoothstep(0.45, 0.05, abs(vBindPos.x)) * smoothstep(12.85, 13.75, vBindPos.y) * smoothstep(0.85, 1.05, vBindPos.z);
        roughnessFactor = clamp(roughnessFactor - tZone * 0.10, 0.36, 0.88);`
      );
  };

  materialsToDispose.push(mat);
  return mat;
}

/**
 * Curly jet-black hair material with physical sheen and multi-octave organic
 * wave/curl crevice shading across the Blender hair sculpt so curls read cleanly
 * from front, side, and crown angles without artificial spheres.
 */
export function createCurlyHairMaterial(
  materialsToDispose: THREE.Material[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x121316,
    roughness: 0.52,
    metalness: 0.05,
    sheen: 0.88,
    sheenRoughness: 0.42,
    sheenColor: new THREE.Color(0x3a4049),
    envMapIntensity: 0.82,
  });

  mat.customProgramCacheKey = () => "avatar-curly-hair-v1";

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBindPos = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;
        ${GLSL_NOISE_HELPERS}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        // Multi-scale curl waves + fine directional hair strand grain in raw hair space
        vec3 hp = vBindPos * 38.0;
        float curlMacro = avatarNoise(hp * 1.1 + vec3(sin(hp.y * 1.6), cos(hp.z * 1.6), sin(hp.x * 1.6)) * 0.85);
        float curlRipple = 0.5 + 0.5 * sin(hp.x * 2.1 + curlMacro * 5.2) * cos(hp.z * 2.0 + hp.y * 1.4);
        float fineStrand = avatarNoise(vec3(vBindPos.x * 180.0, vBindPos.y * 90.0, vBindPos.z * 180.0));

        // Darker depth in curl troughs, natural subtle graphite-black highlights on curl crests
        float crownBlend = smoothstep(-0.04, 0.045, vBindPos.y);
        float curlShade = mix(0.68, mix(0.55, 1.32, curlRipple), crownBlend) * (0.86 + 0.24 * fineStrand);
        diffuseColor.rgb *= curlShade;`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        vec3 rhp = vBindPos * 38.0;
        float rCurl = avatarNoise(rhp * 1.1);
        float rWave = 0.5 + 0.5 * sin(rhp.x * 2.1 + rCurl * 5.2) * cos(rhp.z * 2.0 + rhp.y * 1.4);
        roughnessFactor = mix(0.76, 0.36, rWave * smoothstep(-0.04, 0.04, vBindPos.y));`
      );
  };

  materialsToDispose.push(mat);
  return mat;
}

/**
 * Clean fitted matte-black crew-neck short-sleeve T-shirt with exposed warm
 * forearms beyond mid-bicep (|x| > 2.78) on BODY.SHIRT.
 */
export function createBlackTShirtMaterial(
  skinHex: number,
  materialsToDispose: THREE.Material[]
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.02,
    envMapIntensity: 0.55,
  });

  const skinColor = new THREE.Color(skinHex);

  mat.customProgramCacheKey = () => "avatar-black-tshirt-v1";

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBindPos = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;
        ${GLSL_NOISE_HELPERS}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 sp = vBindPos;
        float sx = abs(sp.x);

        // Short-sleeve cuff ends cleanly at mid-bicep sleeve rim (|x| ~ 2.72)
        float armMask = smoothstep(2.69, 2.76, sx);
        float cuffHem = smoothstep(0.055, 0.0, abs(sx - 2.68));
        float underSleeveShadow = smoothstep(2.72, 2.78, sx) * smoothstep(2.90, 2.78, sx);

        // Subtle ribbed crew-neck collar ring at top neckline (bind y > 11.62 near center throat)
        float neckDist = length(vec2(sp.x * 1.05, (sp.y - 11.74) * 1.3));
        float collarRib = smoothstep(0.60, 0.54, neckDist) * smoothstep(0.42, 0.48, neckDist) * smoothstep(11.40, 11.62, sp.y);

        // Fine cotton knit texture so black fabric reads tactile rather than flat
        float knitGrain = avatarNoise(sp * 42.0);
        vec3 teeColor = vec3(0.048, 0.052, 0.058) * (0.90 + 0.20 * knitGrain);
        teeColor = mix(teeColor, vec3(0.028, 0.030, 0.034), clamp(cuffHem * 0.75 + collarRib * 0.55, 0.0, 0.85));

        vec3 armSkin = vec3(${skinColor.r.toFixed(4)}, ${skinColor.g.toFixed(4)}, ${skinColor.b.toFixed(4)});
        armSkin *= (1.0 - underSleeveShadow * 0.16);

        diffuseColor.rgb = mix(teeColor, armSkin, armMask);`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        float rArm = smoothstep(2.69, 2.76, abs(vBindPos.x));
        roughnessFactor = mix(0.86, 0.64, rArm);`
      );
  };

  materialsToDispose.push(mat);
  return mat;
}

/**
 * Classic medium-dark indigo blue jeans material on Pant (Cube.004) with diagonal
 * denim twill grain, subtle thigh wash fade, outer seam shadow, and contrast stitching.
 */
export function createBlueJeansMaterial(
  materialsToDispose: THREE.Material[]
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.84,
    metalness: 0.03,
    envMapIntensity: 0.48,
  });

  mat.customProgramCacheKey = () => "avatar-blue-jeans-v1";

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBindPos = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBindPos;
        ${GLSL_NOISE_HELPERS}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec3 jp = vBindPos;
        float jx = abs(jp.x);

        // Diagonal denim twill + weave micro-grain
        float twill = 0.5 + 0.5 * sin((jp.x + jp.y * 0.85 + jp.z) * 58.0);
        float denimGrain = avatarNoise(jp * 26.0);
        float baseTex = 0.88 + 0.14 * twill + 0.10 * (denimGrain - 0.5);

        // Natural soft indigo fade along upper thighs/knees
        float legCenter = smoothstep(0.68, 0.18, abs(jx - 0.72));
        float frontFacing = smoothstep(-0.35, 0.18, jp.z);
        float kneeThighFade = legCenter * frontFacing * smoothstep(1.8, 3.6, jp.y) * smoothstep(6.2, 4.4, jp.y);

        // Darker indigo creases near waistband & inner seam
        float waistDark = smoothstep(6.7, 7.15, jp.y);
        float outerSeam = smoothstep(1.38, 1.48, jx) * smoothstep(1.1, 6.8, jp.y);
        float pocketStitch = smoothstep(0.025, 0.005, abs(jp.y - 6.72)) * smoothstep(0.55, 1.25, jx) * frontFacing;

        vec3 deepIndigo = vec3(0.075, 0.145, 0.265);
        vec3 washedIndigo = vec3(0.145, 0.245, 0.405);
        vec3 stitchAmber = vec3(0.66, 0.45, 0.20);

        vec3 denimColor = mix(deepIndigo, washedIndigo, kneeThighFade * 0.65) * baseTex;
        denimColor = mix(denimColor, deepIndigo * 0.68, clamp(waistDark * 0.35 + outerSeam * 0.4, 0.0, 0.6));
        denimColor = mix(denimColor, stitchAmber, pocketStitch * 0.55);

        diffuseColor.rgb = denimColor;`
      );
  };

  materialsToDispose.push(mat);
  return mat;
}
