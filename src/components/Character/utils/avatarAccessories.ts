import * as THREE from "three";

function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const shape = new THREE.Shape();

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  return shape;
}

/**
 * Creates Clubmaster / browline half-rim eyeglasses matching the user's
 * reference photos: bold matte-black upper brow bar & temples paired with
 * brushed silver thin lower wire rims, silver corner hinge pins, and clear
 * lightly reflective lenses.
 */
export function createBrowlineSpectaclesGroup(
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[]
): THREE.Group {
  const group = new THREE.Group();
  group.name = "avatar-spectacles";

  const browMaterial = new THREE.MeshStandardMaterial({
    color: 0x121316,
    metalness: 0.38,
    roughness: 0.28,
    envMapIntensity: 1.05,
  });

  const silverRimMaterial = new THREE.MeshStandardMaterial({
    color: 0xcad3d9,
    metalness: 0.92,
    roughness: 0.16,
    envMapIntensity: 1.35,
  });

  const nosePadMaterial = new THREE.MeshStandardMaterial({
    color: 0x9aa4ab,
    metalness: 0.45,
    roughness: 0.35,
  });

  const lensMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf4fbf9,
    transparent: true,
    opacity: 0.13,
    roughness: 0.03,
    metalness: 0.04,
    ior: 1.52,
    reflectivity: 0.94,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  materialsToDispose.push(
    browMaterial,
    silverRimMaterial,
    nosePadMaterial,
    lensMaterial
  );

  // Calibrated to spine006 local eye/face coordinates:
  // Eyes span x: [-0.766, 0.766], y: [0.990, 1.447], nose tip z: 1.297
  const eyeCenterX = 0.435;
  const eyeCenterY = 1.225;
  const frameZ = 1.185;

  const lensWidth = 0.61;
  const lensHeight = 0.39;
  const hw = lensWidth / 2;
  const hh = lensHeight / 2;

  const lensShape = createRoundedRectShape(lensWidth, lensHeight, 0.085);
  const lensGeometry = new THREE.ShapeGeometry(lensShape, 16);
  const hingePinGeometry = new THREE.SphereGeometry(0.016, 8, 8);
  hingePinGeometry.scale(0.85, 0.85, 0.65);

  geometriesToDispose.push(lensGeometry, hingePinGeometry);

  [-1, 1].forEach((side) => {
    const cx = side * eyeCenterX;

    const lensMesh = new THREE.Mesh(lensGeometry, lensMaterial);
    lensMesh.position.set(cx, eyeCenterY, frameZ + 0.008);
    group.add(lensMesh);

    const innerTopX = cx - side * (hw - 0.02);
    const midInnerX = cx - side * (hw * 0.3);
    const midOuterX = cx + side * (hw * 0.45);
    const outerTopX = cx + side * (hw + 0.035);
    const outerCornerX = cx + side * (hw + 0.048);

    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(innerTopX, eyeCenterY + hh * 0.48, frameZ + 0.012),
      new THREE.Vector3(
        innerTopX + side * 0.02,
        eyeCenterY + hh + 0.015,
        frameZ + 0.016
      ),
      new THREE.Vector3(midInnerX, eyeCenterY + hh + 0.028, frameZ + 0.018),
      new THREE.Vector3(midOuterX, eyeCenterY + hh + 0.024, frameZ + 0.014),
      new THREE.Vector3(outerTopX, eyeCenterY + hh + 0.005, frameZ + 0.004),
      new THREE.Vector3(outerCornerX, eyeCenterY + hh * 0.42, frameZ - 0.006),
    ]);
    const browGeometry = new THREE.TubeGeometry(browCurve, 22, 0.026, 10, false);
    geometriesToDispose.push(browGeometry);
    const browMesh = new THREE.Mesh(browGeometry, browMaterial);
    browMesh.castShadow = true;
    group.add(browMesh);

    const lowerWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(
        cx - side * (hw - 0.005),
        eyeCenterY + hh * 0.46,
        frameZ + 0.01
      ),
      new THREE.Vector3(cx - side * hw, eyeCenterY - hh * 0.25, frameZ + 0.01),
      new THREE.Vector3(
        cx - side * (hw * 0.72),
        eyeCenterY - hh - 0.006,
        frameZ + 0.01
      ),
      new THREE.Vector3(cx, eyeCenterY - hh - 0.01, frameZ + 0.01),
      new THREE.Vector3(
        cx + side * (hw * 0.72),
        eyeCenterY - hh - 0.006,
        frameZ + 0.008
      ),
      new THREE.Vector3(
        cx + side * (hw + 0.004),
        eyeCenterY - hh * 0.25,
        frameZ + 0.004
      ),
      new THREE.Vector3(
        cx + side * (hw + 0.018),
        eyeCenterY + hh * 0.4,
        frameZ - 0.004
      ),
    ]);
    const wireGeometry = new THREE.TubeGeometry(
      lowerWireCurve,
      26,
      0.012,
      8,
      false
    );
    geometriesToDispose.push(wireGeometry);
    const wireMesh = new THREE.Mesh(wireGeometry, silverRimMaterial);
    group.add(wireMesh);

    const pinMesh = new THREE.Mesh(hingePinGeometry, silverRimMaterial);
    pinMesh.position.set(
      outerCornerX - side * 0.01,
      eyeCenterY + hh * 0.65,
      frameZ + 0.018
    );
    group.add(pinMesh);

    const flareX = side * 1.045;
    const templeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(outerCornerX, eyeCenterY + hh * 0.52, frameZ - 0.006),
      new THREE.Vector3(flareX, eyeCenterY + hh * 0.48, frameZ - 0.12),
      new THREE.Vector3(flareX + side * 0.008, eyeCenterY + 0.055, 0.72),
      new THREE.Vector3(flareX - side * 0.01, eyeCenterY + 0.015, 0.34),
      new THREE.Vector3(flareX - side * 0.032, eyeCenterY - 0.135, 0.16),
    ]);
    const templeGeometry = new THREE.TubeGeometry(
      templeCurve,
      20,
      0.017,
      8,
      false
    );
    geometriesToDispose.push(templeGeometry);
    const templeMesh = new THREE.Mesh(templeGeometry, browMaterial);
    templeMesh.castShadow = true;
    group.add(templeMesh);

    const padGeometry = new THREE.SphereGeometry(0.02, 8, 8);
    padGeometry.scale(0.65, 1.35, 0.5);
    geometriesToDispose.push(padGeometry);
    const padMesh = new THREE.Mesh(padGeometry, nosePadMaterial);
    padMesh.position.set(side * 0.115, eyeCenterY - 0.035, frameZ - 0.04);
    padMesh.rotation.y = side * 0.35;
    group.add(padMesh);
  });

  const bridgeStart = eyeCenterX - hw + 0.02;
  const bridgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-bridgeStart, eyeCenterY + hh * 0.45, frameZ + 0.012),
    new THREE.Vector3(-0.045, eyeCenterY + hh * 0.65, frameZ + 0.048),
    new THREE.Vector3(0, eyeCenterY + hh * 0.72, frameZ + 0.056),
    new THREE.Vector3(0.045, eyeCenterY + hh * 0.65, frameZ + 0.048),
    new THREE.Vector3(bridgeStart, eyeCenterY + hh * 0.45, frameZ + 0.012),
  ]);
  const bridgeGeometry = new THREE.TubeGeometry(bridgeCurve, 16, 0.018, 8, false);
  geometriesToDispose.push(bridgeGeometry);

  const bridgeMesh = new THREE.Mesh(bridgeGeometry, browMaterial);
  bridgeMesh.castShadow = true;
  group.add(bridgeMesh);

  return group;
}

/**
 * Refines a cloned copy of the base Blender hair geometry with smooth crown
 * lift and organic curl waves along the crown & front locks without seam gaps
 * or artificial geometric spheres.
 */
export function enhanceHairGeometry(
  hairMesh: THREE.Mesh,
  geometriesToDispose: THREE.BufferGeometry[]
): void {
  const sourceGeo = hairMesh.geometry;
  if (!sourceGeo) return;

  const cloned = sourceGeo.clone();
  const posAttr = cloned.getAttribute("position") as
    | THREE.BufferAttribute
    | undefined;
  if (!posAttr) {
    cloned.dispose();
    return;
  }

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vy = posAttr.getY(i);
    const vz = posAttr.getZ(i);

    // Taper smoothly from 0 below temples/nape (-0.02) to 1 across crown & front curls (0.06)
    const crownT = THREE.MathUtils.smoothstep(vy, -0.02, 0.06);
    if (crownT <= 0.0001) continue;

    // Subtle lift on top & slight forward bounce on front curl hairline
    const liftY = crownT * 0.0062;
    const frontBounceZ =
      crownT * THREE.MathUtils.smoothstep(vz, 0.02, 0.1) * 0.0035;

    // Position-based smooth wave undulation keeps split UV vertices 100% crack-free
    const wave =
      Math.sin(vx * 76 + vz * 48) * Math.cos(vz * 64 - vx * 42) * 0.0024 +
      Math.sin(vx * 118 - vy * 82 + vz * 88) * 0.0012;

    const radialLen = Math.hypot(vx, Math.max(0, vy), vz) || 1;
    const rx = vx / radialLen;
    const ry = Math.max(0, vy) / radialLen;
    const rz = vz / radialLen;

    posAttr.setXYZ(
      i,
      vx + rx * wave * crownT,
      vy + liftY + ry * wave * crownT,
      vz + frontBounceZ + rz * wave * crownT
    );
  }

  posAttr.needsUpdate = true;
  cloned.computeVertexNormals();

  hairMesh.geometry = cloned;
  geometriesToDispose.push(cloned);
}

/**
 * Slims the loose hoodie sleeves of BODY.SHIRT beyond mid-bicep (|x| > 2.62)
 * into realistic tapered bare forearms and wrists matching Hand (r ~ 0.24),
 * eliminating the puffy sleeve cuff overlap around the wrists and hands.
 */
export function enhanceShirtArmsGeometry(
  shirtMesh: THREE.Mesh,
  geometriesToDispose: THREE.BufferGeometry[]
): void {
  const sourceGeo = shirtMesh.geometry;
  if (!sourceGeo) return;

  const cloned = sourceGeo.clone();
  const posAttr = cloned.getAttribute("position") as
    | THREE.BufferAttribute
    | undefined;
  if (!posAttr) {
    cloned.dispose();
    return;
  }

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vy = posAttr.getY(i);
    const vz = posAttr.getZ(i);
    const ax = Math.abs(vx);

    if (ax <= 2.62) continue;

    // Arm centerline transitions subtly from mid-bicep (11.12, -0.30) to wrist (11.19, -0.28)
    const wristT = THREE.MathUtils.clamp((ax - 2.62) / (5.4 - 2.62), 0, 1);
    const centerY = THREE.MathUtils.lerp(11.12, 11.19, wristT);
    const elbowBend = Math.exp(-Math.pow((ax - 3.2) / 0.35, 2));
    const centerZ = -0.28 - 0.08 * elbowBend;

    // Smooth step at sleeve opening (2.62 -> 2.85), then natural forearm taper to slim wrist
    const sleeveExitT = THREE.MathUtils.smoothstep(ax, 2.62, 2.85);
    const armProfileScale = THREE.MathUtils.lerp(0.56, 0.43, wristT);
    const radialScale = THREE.MathUtils.lerp(1.0, armProfileScale, sleeveExitT);

    let newY = centerY + (vy - centerY) * radialScale;
    let newZ = centerZ + (vz - centerZ) * radialScale;

    // Clamp wrist cuff overhang radius so forearm fits flush inside Hand wrist (r ~ 0.24)
    if (ax > 5.05) {
      const rNow = Math.hypot(newY - 11.19, newZ + 0.28);
      const maxWristR = ax > 5.38 ? 0.20 : 0.245;
      if (rNow > maxWristR && rNow > 0.0001) {
        const clampRatio = maxWristR / rNow;
        newY = 11.19 + (newY - 11.19) * clampRatio;
        newZ = -0.28 + (newZ + 0.28) * clampRatio;
      }
    }

    // Tuck the extended sleeve cuff lip back slightly behind Hand wrist palm (x <= 5.42)
    let newX = vx;
    if (ax > 5.42) {
      newX = Math.sign(vx) * (5.42 + (ax - 5.42) * 0.12);
    }

    posAttr.setXYZ(i, newX, newY, newZ);
  }

  posAttr.needsUpdate = true;
  cloned.computeVertexNormals();

  shirtMesh.geometry = cloned;
  geometriesToDispose.push(cloned);
}
