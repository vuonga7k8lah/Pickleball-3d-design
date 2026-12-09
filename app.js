// ponytail: single-file 3D military campus — USAPA court rotated lengthwise parallel to grey-roof "Nhà đơn vị", garden deleted, "Chòi Nghỉ" centered between court and red-roof "Nhà đơn vị".

export const SPEC = {
  court: {
    length: 13.41,          // m (44 ft USAPA, oriented along X parallel to HQ1)
    width: 6.10,            // m (20 ft USAPA, oriented along Z)
    kitchen: 2.13,          // m (7 ft Non-Volley Zone)
    serviceLength: 4.575,   // m ((13.41 / 2) - 2.13)
    serviceWidth: 3.05,     // m (6.10 / 2)
    padLength: 18.30,       // m (along X)
    padWidth: 10.60,        // m (along Z, widened for 2 covered benches on North sideline)
    courtOffsetX: -0.35,    // m (local X offset -> 1.90m South runoff, 2.60m North runoff w/ benches)
    backRunoff: 2.445,      // m
    lineWidth: 0.0508,      // m (5.08 cm)
    netPostHeight: 0.914,   // m (36 in)
    netCenterHeight: 0.864, // m (34 in)
    netSpan: 6.71,          // m (22 ft)
    fenceHeight: 3.0,       // m
    lightPoleHeight: 7.0,   // m
    roofClearance: 8.5,     // m
    benchCount: 2,
    benchLength: 2.40,      // m each
    benchDepth: 0.78,       // m each
    benchHeight: 2.18,      // m
  },
  gazebo: {
    width: 7.60,            // m (along X)
    depth: 5.00,            // m (along Z -> 38.0 m² floor)
    plinthHeight: 0.30,     // m
    eaveHeight: 2.88,       // m
    roofHeight: 1.55,       // m (peak 4.43m)
    overhang: 0.65,         // m
  },
  layout: {
    roadX: -8.2,
    courtPos: [3.5, -4.2],  // Rotated along X: X spans [-5.65, +12.65], Z spans [-9.50, +1.10]
    gazeboPos: [3.5, 5.9],  // Z spans [+3.40, +8.40] -> directly between USAPA court and Red-Roof HQ2
    hq2Pos: [3.2, 20.2],    // Z spans [+11.45, +28.95] (Red-roof "Nhà đơn vị" 14.0 x 17.5m)
    hq1Pos: [-20.2, -4.2],  // Grey-roof "Nhà đơn vị" (18.5 x 7.2m, long axis along X — court runs parallel!)
  },
};

export const THEMES = {
  military: { apron: '#28543b', court: '#1b549f', kitchen: '#2f6b4f', label: 'Xanh Quân Đội & Xanh Dương' },
  proBlue: { apron: '#152e54', court: '#1d56a6', kitchen: '#1b8582', label: 'Pro US Open Blue' },
  terracotta: { apron: '#2c4c39', court: '#305778', kitchen: '#b55636', label: 'Đỏ Gạch & Xanh Rêu' },
};

export const ZONE_SPECS = {
  court: {
    tag: 'HẠNG MỤC 01 · QUAY DỌC THEO CHIỀU NHÀ ĐƠN VỊ MÁI XÁM',
    title: '01 Sân USAPA + 02 Ghế Mái Che',
    rows: [
      ['Hướng bố trí sân', 'Quay dọc song song dãy Nhà đơn vị mái xám'],
      ['Kích thước sân thi đấu', '13.41m × 6.10m (chuẩn USAPA)'],
      ['Tổng nền rào sân', '18.30m × 10.60m (194.0m²)'],
      ['02 Ghế ngồi VĐV trong sân', '2.40m × 0.78m × cao 2.18m / ghế'],
      ['Khoảng lùi an toàn tới ghế', '1.70m tính từ biên dọc (>1.52m chuẩn)'],
      ['Vùng Kitchen (NVZ)', '2.13m mỗi bên · Ô giao bóng 4.575×3.05m'],
      ['Chiều cao lưới chuẩn', '0.914m (cột) · 0.864m (giữa)'],
      ['Cổng kết nối', 'Cổng biên Nam 2.2m thẳng vào Chòi Nghỉ + cổng Tây ra đường'],
    ],
    note: 'Đã bỏ toàn bộ khu vườn rau để xoay dọc trục sân 18.30m theo đúng chiều dãy Nhà đơn vị mái xám.',
  },
  gazebo: {
    tag: 'HẠNG MỤC 02 · GIỮA SÂN USAPA & NHÀ ĐƠN VỊ MÁI ĐỎ',
    title: 'Chòi Nghỉ Lớn (7.60m × 5.00m)',
    rows: [
      ['Vị trí quy hoạch', 'Chính giữa biên Nam sân USAPA và Nhà mái đỏ'],
      ['Khoảng cách kết nối', 'Cách rào sân 2.2m · Cách Nhà mái đỏ 3.0m'],
      ['Kích thước nền & mái', 'Nền 7.60m × 5.00m (38m²) · Mái 8.9×6.3m'],
      ['Kết cấu mái chuẩn', 'Mái Nhật 4 mái dốc chuẩn, bờ nóc 2.6m'],
      ['Cao độ nền & đỉnh nóc', 'Bậc đá cao 0.30m · Đỉnh nóc 4.43m'],
      ['Nội thất sinh hoạt', 'Bàn dài trung đội 2.8m × 1.1m + 08 đôn + ghế tựa'],
      ['Trang bị tiếp nước', 'Cây nước nóng lạnh 20L + bình đá giữ nhiệt + 2 bộ trà'],
    ],
    note: 'Đặt đồng trục chính diện với vạch lưới giữa sân, ngồi trong chòi quan sát bao quát toàn bộ 2 phần sân thi đấu.',
  },
  compound: {
    tag: 'HẠNG MỤC 03 · TỔNG MẶT BẰNG KHUÔN VIÊN ĐƠN VỊ',
    title: 'Khuôn Viên Mở & 02 Nhà Đơn Vị',
    rows: [
      ['Hiện trạng giải phóng', 'Đã xoá bỏ vườn rau, lát đá quảng trường thoáng sạch'],
      ['Đường trục nội bộ', 'Bê tông rộng 4.20m chạy dọc đầu hồi Tây sân'],
      ['Nhà đơn vị 1 (mái xám)', '18.5m × 7.2m (cùng phương trục dọc với sân Pick)'],
      ['Nhà đơn vị 2 (mái ngói đỏ)', '14.0m × 17.5m · Mái ngói đỏ 4 mái + sảnh đón'],
      ['Bó vỉa nội bộ', 'Sơn vạch đỏ - trắng chuẩn điều lệnh doanh trại'],
      ['Tuỳ chọn mái che sân', 'Khẩu độ 19.2m × 11.4m · Tĩnh không 8.5m'],
    ],
    note: 'Bật/tắt "Mái che" hoặc "Đèn đêm" ở thanh dưới để nghiệm thu không gian cả ngày lẫn tối.',
  },
};

export function formatSpecText(zoneKey = 'court') {
  const z = ZONE_SPECS[zoneKey] || ZONE_SPECS.court;
  const lines = [`=== ${z.title.toUpperCase()} (${z.tag}) ===`];
  z.rows.forEach(([k, v]) => lines.push(`- ${k}: ${v}`));
  lines.push(`Ghi chú: ${z.note}`);
  return lines.join('\n');
}

export function computeViewportCameraMultiplier(aspect) {
  if (!aspect || aspect >= 1.15) return 1.0;
  return Math.min(2.05, Math.max(1.0, 1.18 / Math.max(aspect, 0.45)));
}

export function computeFpvEyeHeight(x, z) {
  const c = SPEC.court;
  const g = SPEC.gazebo;
  const [cx, cz] = SPEC.layout.courtPos;
  const [gx, gz] = SPEC.layout.gazeboPos;
  const baseEye = 1.68; // human eye height (m)
  if (Math.abs(x - gx) <= g.width / 2 + 0.25 && Math.abs(z - gz) <= g.depth / 2 + 0.25) {
    return baseEye + g.plinthHeight + 0.02;
  }
  if (Math.abs(x - cx) <= c.padLength / 2 && Math.abs(z - cz) <= c.padWidth / 2) {
    return baseEye + 0.11;
  }
  return baseEye;
}

// ponytail: pure 2D AABB obstacle list + circle push-out wall-sliding; zero physics engine bloat.
export function buildFpvObstacles(includeRoofCols = false) {
  const c = SPEC.court;
  const g = SPEC.gazebo;
  const { courtPos: [CX, CZ], gazeboPos: [GX, GZ], hq1Pos: [H1X, H1Z], hq2Pos: [H2X, H2Z] } = SPEC.layout;
  const fHalfW = c.padWidth / 2 + 0.08;  // 5.38m
  const fHalfL = c.padLength / 2 + 0.08; // 9.23m
  const ft = 0.07;
  const benchX = c.padWidth / 2 - c.benchDepth / 2 - 0.12; // +4.79m local -> North sideline

  const boxes = [
    // 1. Nhà đơn vị 1 (Grey roof, 18.5m x 7.2m)
    { minX: H1X - 9.25, maxX: H1X + 9.25, minZ: H1Z - 3.6, maxZ: H1Z + 3.6 },
    // 2. Nhà đơn vị 2 (Red roof, 14.0m x 17.5m + West entrance porch)
    { minX: H2X - 7.0, maxX: H2X + 7.0, minZ: H2Z - 8.75, maxZ: H2Z + 8.75 },
    { minX: H2X - 8.6, maxX: H2X - 7.0, minZ: H2Z - 1.4, maxZ: H2Z + 3.8 },

    // 3. Court B40 Fences (rotated +90°: X_world = CX + z_local, Z_world = CZ - x_local)
    // North sideline fence (solid)
    { minX: CX - fHalfL, maxX: CX + fHalfL, minZ: CZ - fHalfW - ft, maxZ: CZ - fHalfW + ft },
    // East baseline fence (solid)
    { minX: CX + fHalfL - ft, maxX: CX + fHalfL + ft, minZ: CZ - fHalfW, maxZ: CZ + fHalfW },
    // West baseline fence (split for 1.8m road gate at x_local in [-4.1, -2.3] -> Z in [CZ+2.3, CZ+4.1])
    { minX: CX - fHalfL - ft, maxX: CX - fHalfL + ft, minZ: CZ + 4.1, maxZ: CZ + fHalfW },
    { minX: CX - fHalfL - ft, maxX: CX - fHalfL + ft, minZ: CZ - fHalfW, maxZ: CZ + 2.3 },
    // South sideline fence (split for 2.2m gate to Chòi Nghỉ at z_local in [-1.1, +1.1] -> X in [CX-1.1, CX+1.1])
    { minX: CX - fHalfL, maxX: CX - 1.1, minZ: CZ + fHalfW - ft, maxZ: CZ + fHalfW + ft },
    { minX: CX + 1.1, maxX: CX + fHalfL, minZ: CZ + fHalfW - ft, maxZ: CZ + fHalfW + ft },

    // 4. Pickleball Net & Posts (blocks crossing net; walkable around North/South post ends)
    {
      minX: CX - 0.08,
      maxX: CX + 0.08,
      minZ: CZ - (c.courtOffsetX + c.netSpan / 2),
      maxZ: CZ - (c.courtOffsetX - c.netSpan / 2),
    },

    // 5. 02 Covered Player Benches inside North sideline
    {
      minX: CX - 3.8 - c.benchLength / 2,
      maxX: CX - 3.8 + c.benchLength / 2,
      minZ: CZ - benchX - c.benchDepth / 2,
      maxZ: CZ - benchX + c.benchDepth / 2,
    },
    {
      minX: CX + 3.8 - c.benchLength / 2,
      maxX: CX + 3.8 + c.benchLength / 2,
      minZ: CZ - benchX - c.benchDepth / 2,
      maxZ: CZ - benchX + c.benchDepth / 2,
    },

    // 6. Chòi Nghỉ West & East Railed Benches, Central Tea Table, Water Dispenser & Ice Cooler
    { minX: GX - g.width / 2 + 0.25, maxX: GX - g.width / 2 + 0.82, minZ: GZ - 2.16, maxZ: GZ + 2.16 },
    { minX: GX + g.width / 2 - 0.82, maxX: GX + g.width / 2 - 0.25, minZ: GZ - 2.16, maxZ: GZ + 2.16 },
    { minX: GX - 1.42, maxX: GX + 1.42, minZ: GZ - 0.56, maxZ: GZ + 0.56 },
    { minX: GX + 2.65, maxX: GX + 3.05, minZ: GZ - 1.75, maxZ: GZ - 1.35 },
    { minX: GX + 2.62, maxX: GX + 3.08, minZ: GZ + 1.32, maxZ: GZ + 1.78 },
  ];

  // 7. 04 Floodlight Poles
  [
    [-fHalfW - 0.16, -6.0],
    [fHalfW + 0.16, -6.0],
    [-fHalfW - 0.16, 6.0],
    [fHalfW + 0.16, 6.0],
  ].forEach(([lx, lz]) => {
    const px = CX + lz;
    const pz = CZ - lx;
    boxes.push({ minX: px - 0.12, maxX: px + 0.12, minZ: pz - 0.12, maxZ: pz + 0.12 });
  });

  // 8. Chòi Nghỉ 08 Structural Columns (framing 2.5m center portal!) & 08 Stools
  [-g.width / 2 + 0.34, -1.25, 1.25, g.width / 2 - 0.34].forEach((cx) => {
    [-g.depth / 2 + 0.34, g.depth / 2 - 0.34].forEach((cz) => {
      boxes.push({ minX: GX + cx - 0.17, maxX: GX + cx + 0.17, minZ: GZ + cz - 0.17, maxZ: GZ + cz + 0.17 });
    });
  });
  [-1.05, -0.35, 0.35, 1.05].forEach((sx) => {
    [-0.86, 0.86].forEach((sz) => {
      boxes.push({ minX: GX + sx - 0.17, maxX: GX + sx + 0.17, minZ: GZ + sz - 0.17, maxZ: GZ + sz + 0.17 });
    });
  });

  // 9. Optional Steel Roof Columns (active only when Mái che is toggled ON)
  if (includeRoofCols) {
    const rW = 11.4;
    const rL = 19.2;
    [-rW / 2, rW / 2].forEach((rx) => {
      [-rL / 2 + 0.6, -rL / 6, rL / 6, rL / 2 - 0.6].forEach((rz) => {
        const px = CX + rz;
        const pz = CZ - rx;
        boxes.push({ minX: px - 0.14, maxX: px + 0.14, minZ: pz - 0.14, maxZ: pz + 0.14 });
      });
    });
  }

  return boxes;
}

export function resolveFpvPosition(targetX, targetZ, obstacles, radius = 0.28) {
  let x = Math.max(-28, Math.min(22, targetX));
  let z = Math.max(-18, Math.min(26, targetZ));

  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < obstacles.length; i++) {
      const b = obstacles[i];
      const cx = Math.max(b.minX, Math.min(b.maxX, x));
      const cz = Math.max(b.minZ, Math.min(b.maxZ, z));
      const dx = x - cx;
      const dz = z - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        if (distSq > 1e-8) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist;
          x += (dx / dist) * push;
          z += (dz / dist) * push;
        } else {
          // Center inside AABB: push out via shortest face
          const dLeft = x - b.minX;
          const dRight = b.maxX - x;
          const dTop = z - b.minZ;
          const dBot = b.maxZ - z;
          const m = Math.min(dLeft, dRight, dTop, dBot);
          if (m === dLeft) x = b.minX - radius;
          else if (m === dRight) x = b.maxX + radius;
          else if (m === dTop) z = b.minZ - radius;
          else z = b.maxZ + radius;
        }
      }
    }
  }
  return [x, z];
}

export function computeHipRoofPoints(width, depth, height, overhang = 0.6) {
  const hx = width / 2 + overhang;
  const hz = depth / 2 + overhang;
  const NW = [-hx, 0, -hz];
  const NE = [hx, 0, -hz];
  const SE = [hx, 0, hz];
  const SW = [-hx, 0, hz];

  if (hx >= hz) {
    const rHalf = Math.max(0.25, hx - hz);
    return { axis: 'X', hx, hz, NW, NE, SE, SW, R1: [-rHalf, height, 0], R2: [rHalf, height, 0] };
  }
  const rHalf = Math.max(0.25, hz - hx);
  return { axis: 'Z', hx, hz, NW, NE, SE, SW, R1: [0, height, -rHalf], R2: [0, height, rHalf] };
}

function createArchitecturalHipRoof(THREE, opts) {
  const { width, depth, height, overhang = 0.6, tileMat, ridgeMat, corniceMat, zoneTag = null } = opts;
  const { hx, hz, NW, NE, SE, SW, R1, R2, axis } = computeHipRoofPoints(width, depth, height, overhang);
  const group = new THREE.Group();

  const positions = [];
  const uvs = [];
  const tileRepeatScale = 0.85;

  function addSlopeTriangle(A, B, C, eaveOrigin, eaveDir, slopeDir) {
    [A, B, C].forEach((P) => {
      positions.push(P[0], P[1], P[2]);
      const dx = P[0] - eaveOrigin[0];
      const dy = P[1] - eaveOrigin[1];
      const dz = P[2] - eaveOrigin[2];
      const u = (dx * eaveDir[0] + dz * eaveDir[2]) * tileRepeatScale;
      const v = (dx * slopeDir[0] + dy * slopeDir[1] + dz * slopeDir[2]) * tileRepeatScale;
      uvs.push(u, v);
    });
  }

  function norm3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  if (axis === 'X') {
    const sSlope = norm3([0, height, -hz]);
    addSlopeTriangle(SW, SE, R2, SW, [1, 0, 0], sSlope);
    addSlopeTriangle(SW, R2, R1, SW, [1, 0, 0], sSlope);

    const nSlope = norm3([0, height, hz]);
    addSlopeTriangle(NE, NW, R1, NE, [-1, 0, 0], nSlope);
    addSlopeTriangle(NE, R1, R2, NE, [-1, 0, 0], nSlope);

    const eSlope = norm3([R2[0] - hx, height, 0]);
    addSlopeTriangle(SE, NE, R2, SE, [0, 0, -1], eSlope);

    const wSlope = norm3([R1[0] + hx, height, 0]);
    addSlopeTriangle(NW, SW, R1, NW, [0, 0, 1], wSlope);
  } else {
    const eSlope = norm3([-hx, height, 0]);
    addSlopeTriangle(SE, NE, R1, SE, [0, 0, -1], eSlope);
    addSlopeTriangle(SE, R1, R2, SE, [0, 0, -1], eSlope);

    const wSlope = norm3([hx, height, 0]);
    addSlopeTriangle(NW, SW, R2, NW, [0, 0, 1], wSlope);
    addSlopeTriangle(NW, R2, R1, NW, [0, 0, 1], wSlope);

    const sSlope = norm3([0, height, R2[2] - hz]);
    addSlopeTriangle(SW, SE, R2, SW, [1, 0, 0], sSlope);

    const nSlope = norm3([0, height, R1[2] + hz]);
    addSlopeTriangle(NE, NW, R1, NE, [-1, 0, 0], nSlope);
  }

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  roofGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  roofGeo.computeVertexNormals();

  const roofMesh = new THREE.Mesh(roofGeo, tileMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  if (zoneTag) roofMesh.userData = { zone: zoneTag };
  group.add(roofMesh);

  const fascia = new THREE.Mesh(new THREE.BoxGeometry(hx * 2, 0.15, hz * 2), corniceMat);
  fascia.position.y = -0.075;
  fascia.castShadow = true;
  fascia.receiveShadow = true;
  group.add(fascia);

  function addRidgeCap(pA, pB, radius = 0.085) {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dist = vA.distanceTo(vB);
    const mid = new THREE.Vector3().addVectors(vA, vB).multiplyScalar(0.5);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, dist + 0.06, 10), ridgeMat);
    cyl.position.copy(mid);
    cyl.position.y += 0.02;
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vB.clone().sub(vA).normalize());
    cyl.castShadow = true;
    group.add(cyl);
  }

  addRidgeCap(R1, R2, 0.105);
  if (axis === 'X') {
    addRidgeCap(NW, R1, 0.075);
    addRidgeCap(SW, R1, 0.075);
    addRidgeCap(NE, R2, 0.075);
    addRidgeCap(SE, R2, 0.075);
  } else {
    addRidgeCap(NW, R1, 0.075);
    addRidgeCap(NE, R1, 0.075);
    addRidgeCap(SW, R2, 0.075);
    addRidgeCap(SE, R2, 0.075);
  }

  [R1, R2].forEach((rp) => {
    const capFinial = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.22), ridgeMat);
    capFinial.position.set(rp[0], rp[1] + 0.1, rp[2]);
    group.add(capFinial);
  });

  return group;
}

function makeRoofTileTexture(baseHex, darkHex, highlightHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = darkHex;
    ctx.fillRect(x, 0, 9, 256);
    ctx.fillStyle = highlightHex;
    ctx.fillRect(x + 12, 0, 8, 256);
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
  for (let y = 0; y < 256; y += 42) {
    ctx.fillRect(0, y, 256, 4);
  }
  return canvas;
}

function drawCourtCanvas(theme) {
  const c = SPEC.court;
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 3536;
  const ctx = canvas.getContext('2d');

  const sx = canvas.width / c.padWidth;
  const sy = canvas.height / c.padLength;
  const ox = (c.padWidth - c.width) / 2 + c.courtOffsetX;
  const oy = c.backRunoff;

  ctx.fillStyle = theme.apron;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(255,255,255,0.018)';
  for (let y = 0; y < canvas.height; y += 6) ctx.fillRect(0, y, canvas.width, 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  ctx.fillStyle = theme.court;
  ctx.fillRect(ox * sx, oy * sy, c.width * sx, c.length * sy);

  const halfL = c.length / 2;
  ctx.fillStyle = theme.kitchen;
  ctx.fillRect(ox * sx, (oy + halfL - c.kitchen) * sy, c.width * sx, c.kitchen * 2 * sy);

  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = Math.max(10, c.lineWidth * sx);
  ctx.strokeRect(ox * sx, oy * sy, c.width * sx, c.length * sy);

  const yPx = (ym) => (oy + ym) * sy;
  const midX = (ox + c.width / 2) * sx;

  [halfL - c.kitchen, halfL + c.kitchen].forEach((ym) => {
    ctx.beginPath();
    ctx.moveTo(ox * sx, yPx(ym));
    ctx.lineTo((ox + c.width) * sx, yPx(ym));
    ctx.stroke();
  });

  [
    [0, halfL - c.kitchen],
    [halfL + c.kitchen, c.length],
  ].forEach(([y1, y2]) => {
    ctx.beginPath();
    ctx.moveTo(midX, yPx(y1));
    ctx.lineTo(midX, yPx(y2));
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = '800 68px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CẦU BÔN · USAPA', midX, canvas.height - (oy * sy) * 0.44);

  return canvas;
}

function makeStonePavingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#cbd5dc';
  ctx.fillRect(0, 0, 512, 512);
  const step = 64;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const shade = 204 + ((x * 7 + y * 13) % 14);
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 7})`;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  return canvas;
}

function makeChainlinkTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = 'rgba(34, 92, 54, 0.62)';
  ctx.lineWidth = 3;
  for (let i = -128; i <= 256; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  return canvas;
}

function makeNetMeshTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 128; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  return canvas;
}

function makeSkyGradientCanvas(night = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (night) {
    grad.addColorStop(0.0, '#060b14');
    grad.addColorStop(0.55, '#101d30');
    grad.addColorStop(1.0, '#1c2b3d');
  } else {
    grad.addColorStop(0.0, '#2563eb');
    grad.addColorStop(0.48, '#7dd3fc');
    grad.addColorStop(0.76, '#e0f2fe');
    grad.addColorStop(1.0, '#fef3c7');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);
  return canvas;
}

function makeBannerTexture(text, bg = '#991b1b', fg = '#facc15') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 140);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1008, 124);
  ctx.fillStyle = fg;
  ctx.font = '900 42px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 72);
  return canvas;
}

function makeLabelSprite(THREE, text, bg = 'rgba(12,18,27,0.92)', border = '#f5c438', scaleH = 0.58) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = '700 28px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.font = font;
  const padX = 24;
  const w = Math.ceil(ctx.measureText(text).width + padX * 2);
  const h = 54;
  canvas.width = w;
  canvas.height = h;

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(3, 3, w - 6, h - 6, 12);
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  ctx.font = font;
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set((w / h) * scaleH, scaleH, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function addDimensionLine(THREE, parent, p1, p2, labelText, color = '#f5c438', labelOffset = [0, 0.3, 0]) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const lineMat = new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.92 });

  const mainLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([v1, v2]), lineMat);
  mainLine.renderOrder = 9;
  parent.add(mainLine);

  const dir = new THREE.Vector3().subVectors(v2, v1);
  const perp = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(0.2);
  [v1, v2].forEach((end) => {
    const tick = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([end.clone().sub(perp), end.clone().add(perp)]),
      lineMat
    );
    tick.renderOrder = 9;
    parent.add(tick);
  });

  const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
  const sprite = makeLabelSprite(THREE, labelText, 'rgba(12,18,27,0.92)', color);
  sprite.position.set(mid.x + labelOffset[0], mid.y + labelOffset[1], mid.z + labelOffset[2]);
  parent.add(sprite);
}

function createCoveredPlayerBench(THREE, materials) {
  const { frameMat, teakMat, canopyMat, accentMat } = materials;
  const bL = SPEC.court.benchLength;
  const bD = SPEC.court.benchDepth;
  const bH = SPEC.court.benchHeight;

  const benchGroup = new THREE.Group();

  [-bL / 2 + 0.14, 0, bL / 2 - 0.14].forEach((pz) => {
    const rearPost = new THREE.Mesh(new THREE.BoxGeometry(0.055, bH - 0.12, 0.055), frameMat);
    rearPost.position.set(bD / 2 - 0.05, (bH - 0.12) / 2, pz);
    rearPost.castShadow = true;
    benchGroup.add(rearPost);

    const seatArm = new THREE.Mesh(new THREE.BoxGeometry(bD - 0.08, 0.05, 0.05), frameMat);
    seatArm.position.set(0, 0.44, pz);
    benchGroup.add(seatArm);

    const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.05), frameMat);
    frontLeg.position.set(-bD / 2 + 0.08, 0.22, pz);
    frontLeg.castShadow = true;
    benchGroup.add(frontLeg);
  });

  [-0.2, -0.04, 0.12].forEach((sx) => {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, bL - 0.06), teakMat);
    plank.position.set(sx, 0.475, 0);
    plank.castShadow = true;
    benchGroup.add(plank);
  });

  [0.72, 0.92].forEach((by) => {
    const backPlank = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, bL - 0.06), teakMat);
    backPlank.position.set(bD / 2 - 0.09, by, 0);
    backPlank.rotation.z = -0.08;
    backPlank.castShadow = true;
    benchGroup.add(backPlank);
  });

  const archRadius = 0.72;
  const archCanopy = new THREE.Mesh(
    new THREE.CylinderGeometry(archRadius, archRadius, bL + 0.24, 20, 1, true, -0.82, 1.48),
    canopyMat
  );
  archCanopy.rotation.x = Math.PI / 2;
  archCanopy.position.set(0.05, bH - archRadius + 0.06, 0);
  archCanopy.castShadow = true;
  archCanopy.userData = { zone: 'court' };
  benchGroup.add(archCanopy);

  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.055, bL + 0.24), accentMat);
  frontTrim.position.set(-bD / 2 - 0.14, bH - 0.16, 0);
  benchGroup.add(frontTrim);

  const rackBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.04), frameMat);
  rackBar.position.set(0.08, 0.85, bL / 2 - 0.02);
  benchGroup.add(rackBar);

  [-0.02, 0.12].forEach((rx, idx) => {
    const paddle = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.24, 0.19),
      new THREE.MeshStandardMaterial({ color: idx === 0 ? '#eab308' : '#38bdf8', roughness: 0.35 })
    );
    paddle.position.set(rx, 0.82, bL / 2 + 0.06);
    paddle.rotation.z = 0.15;
    benchGroup.add(paddle);
  });

  return benchGroup;
}

async function bootBrowser() {
  const THREE = await import('three');
  const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
  const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');

  let activeZone = 'court';
  let currentTheme = 'military';
  let showDims = true;
  let showRoof = false;
  let isNight = false;

  const c = SPEC.court;
  const g = SPEC.gazebo;
  const { roadX: ROAD_X, courtPos, gazeboPos, hq2Pos: HQ2_POS, hq1Pos: HQ1_POS } = SPEC.layout;
  const [COURT_X, COURT_Z] = courtPos;
  const [GAZEBO_X, GAZEBO_Z] = gazeboPos;

  const canvas = document.getElementById('scene-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.48;

  const daySkyTex = new THREE.CanvasTexture(makeSkyGradientCanvas(false));
  daySkyTex.colorSpace = THREE.SRGBColorSpace;
  const nightSkyTex = new THREE.CanvasTexture(makeSkyGradientCanvas(true));
  nightSkyTex.colorSpace = THREE.SRGBColorSpace;

  const skyMat = new THREE.MeshBasicMaterial({ map: daySkyTex, side: THREE.BackSide, depthWrite: false });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(175, 32, 20), skyMat);
  scene.add(skyDome);
  scene.fog = new THREE.FogExp2('#cfe6f7', 0.0038);

  const isMobileViewport = () => window.innerWidth <= 768;
  const getAspect = () => window.innerWidth / Math.max(1, window.innerHeight);

  function adaptCameraPos(rawPos, targetPos) {
    const mult = computeViewportCameraMultiplier(getAspect());
    const t = new THREE.Vector3(...targetPos);
    const offset = new THREE.Vector3(...rawPos).sub(t).multiplyScalar(mult);
    return t.add(offset);
  }

  const INIT_RAW_POS = [-19.5, 26.5, 26.5];
  const INIT_TARGET = [1.5, 1.0, 3.5];
  let currentRawPreset = { pos: INIT_RAW_POS, target: INIT_TARGET };

  const camera = new THREE.PerspectiveCamera(
    getAspect() < 0.85 ? 50 : 42,
    getAspect(),
    0.4,
    340
  );
  camera.position.copy(adaptCameraPos(INIT_RAW_POS, INIT_TARGET));

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = true;
  controls.screenSpacePanning = true;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.95;
  controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_PAN,
  };
  controls.maxPolarAngle = Math.PI / 2 - 0.035;
  controls.minDistance = 4.5;
  controls.maxDistance = 135;
  controls.target.set(...INIT_TARGET);

  let camTween = null;
  let isFpv = false;
  let fpvAuto360 = false;
  let fpvYaw = -1.08;
  let fpvPitch = -0.04;
  const fpvMove = { fwd: false, back: false, left: false, right: false };

  let fpvObstacles = buildFpvObstacles(showRoof);

  const FPV_SPOTS = {
    // Standing on internal road entrance looking across Court, Chòi Nghỉ & Red-Roof HQ
    plaza: { x: -7.6, z: 2.2, yaw: -1.18, pitch: -0.02 },
    // Standing at West baseline inside USAPA court looking East across net & 2 covered benches
    baseline: { x: COURT_X - c.length / 2 - 0.8, z: COURT_Z - c.courtOffsetX, yaw: -Math.PI / 2, pitch: -0.03 },
    // Standing inside Chòi Nghỉ behind tea table looking North straight out across the USAPA court
    gazebo: { x: GAZEBO_X, z: GAZEBO_Z + 1.48, yaw: 0, pitch: -0.02 },
  };

  function syncFpvCameraRotation() {
    camera.rotation.order = 'YXZ';
    camera.rotation.set(fpvPitch, fpvYaw, 0);
  }

  function jumpToFpvSpot(spotKey) {
    const sp = FPV_SPOTS[spotKey] || FPV_SPOTS.plaza;
    camera.position.set(sp.x, computeFpvEyeHeight(sp.x, sp.z), sp.z);
    fpvYaw = sp.yaw;
    fpvPitch = sp.pitch;
    syncFpvCameraRotation();
    document.querySelectorAll('[data-spot]').forEach((b) => {
      b.classList.toggle('active', b.dataset.spot === spotKey);
    });
  }

  function setFpvMode(enable, spotKey = 'plaza') {
    isFpv = enable;
    fpvAuto360 = false;
    document.getElementById('fpv-auto360').classList.remove('active');
    const fpvHud = document.getElementById('fpv-hud');
    const hintEl = document.getElementById('scene-hint');
    fpvHud.hidden = !enable;

    if (enable) {
      camTween = null;
      controls.enabled = false;
      camera.fov = getAspect() < 0.85 ? 68 : 60;
      camera.updateProjectionMatrix();
      if (isMobileViewport()) document.getElementById('spec-drawer')?.classList.remove('open');
      hintEl.innerHTML = '<strong>Góc nhìn thứ 1:</strong> Kéo màn hình để quay đầu 360° · Dùng phím <strong>WASD / Mũi tên</strong> để đi bộ';
      jumpToFpvSpot(spotKey);
    } else {
      Object.keys(fpvMove).forEach((k) => { fpvMove[k] = false; });
      camera.rotation.order = 'XYZ';
      camera.fov = getAspect() < 0.85 ? 50 : 42;
      camera.updateProjectionMatrix();
      controls.enabled = true;
      document.querySelector('[data-cam="fpv"]')?.classList.remove('active');
      hintEl.innerHTML = 'Chạm vào <strong>Mặt sân</strong> hoặc <strong>Chòi nghỉ</strong> để xem quy cách · Kéo 1 ngón xoay 360°';
    }
  }

  function flyTo(pos, target) {
    if (isFpv) setFpvMode(false);
    currentRawPreset = { pos, target };
    camTween = {
      fromPos: camera.position.clone(),
      toPos: adaptCameraPos(pos, target),
      fromTarget: controls.target.clone(),
      toTarget: new THREE.Vector3(...target),
      t: 0,
    };
  }

  // Architectural Materials
  const redClayTex = new THREE.CanvasTexture(makeRoofTileTexture('#b83327', '#7f1d1d', '#dc4c3e'));
  redClayTex.wrapS = THREE.RepeatWrapping;
  redClayTex.wrapT = THREE.RepeatWrapping;
  redClayTex.colorSpace = THREE.SRGBColorSpace;

  const slateTileTex = new THREE.CanvasTexture(makeRoofTileTexture('#475569', '#293548', '#64748b'));
  slateTileTex.wrapS = THREE.RepeatWrapping;
  slateTileTex.wrapT = THREE.RepeatWrapping;
  slateTileTex.colorSpace = THREE.SRGBColorSpace;

  const pavTileTex = new THREE.CanvasTexture(makeRoofTileTexture('#334e58', '#1e323b', '#496a75'));
  pavTileTex.wrapS = THREE.RepeatWrapping;
  pavTileTex.wrapT = THREE.RepeatWrapping;
  pavTileTex.colorSpace = THREE.SRGBColorSpace;

  const redRoofTileMat = new THREE.MeshStandardMaterial({ map: redClayTex, roughness: 0.52, metalness: 0.05 });
  const redRidgeMat = new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.5 });
  const slateRoofMat = new THREE.MeshStandardMaterial({ map: slateTileTex, roughness: 0.55, metalness: 0.18 });
  const slateRidgeMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.45 });
  const pavRoofMat = new THREE.MeshStandardMaterial({ map: pavTileTex, roughness: 0.48, metalness: 0.14 });

  const plasterMat = new THREE.MeshStandardMaterial({ color: '#ebd28a', roughness: 0.78 });
  const corniceMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.62 });
  const louverMat = new THREE.MeshStandardMaterial({ color: '#1b4d2e', roughness: 0.5 });
  const graniteMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.45, metalness: 0.15 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.9, roughness: 0.15 });
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: '#5c2c16', roughness: 0.42, metalness: 0.08 });
  const teakMat = new THREE.MeshStandardMaterial({ color: '#854d27', roughness: 0.46 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.8, roughness: 0.24 });

  // === 1. CAMPUS GROUNDS, INTERNAL CONCRETE ROAD & 02 "NHÀ ĐƠN VỊ" ===
  const outerLawn = new THREE.Mesh(
    new THREE.PlaneGeometry(320, 320),
    new THREE.MeshStandardMaterial({ color: '#44683b', roughness: 0.94 })
  );
  outerLawn.rotation.x = -Math.PI / 2;
  outerLawn.position.y = -0.06;
  outerLawn.receiveShadow = true;
  scene.add(outerLawn);

  const internalRoad = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.06, 76),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.84 })
  );
  internalRoad.position.set(ROAD_X, -0.01, 5.0);
  internalRoad.receiveShadow = true;
  scene.add(internalRoad);

  const curbRed = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.6 });
  const curbWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.6 });
  for (let i = 0; i < 58; i++) {
    const mat = i % 2 === 0 ? curbRed : curbWhite;
    const zPos = -24 + 0.5 + i;
    [-10.35, -6.05].forEach((xPos) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 1.0), mat);
      curb.position.set(xPos, 0.03, zPos);
      scene.add(curb);
    });
  }

  // Clean Stone Plaza under Rotated Court & Chòi Nghỉ (no vegetable garden!)
  const paveTex = new THREE.CanvasTexture(makeStonePavingTexture());
  paveTex.wrapS = THREE.RepeatWrapping;
  paveTex.wrapT = THREE.RepeatWrapping;
  paveTex.repeat.set(11, 13);
  paveTex.colorSpace = THREE.SRGBColorSpace;

  const mainPlaza = new THREE.Mesh(
    new THREE.BoxGeometry(20.6, 0.07, 23.6),
    new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.78, metalness: 0.04 })
  );
  mainPlaza.position.set(4.2, -0.02, 0.6);
  mainPlaza.receiveShadow = true;
  mainPlaza.userData = { zone: 'compound' };
  scene.add(mainPlaza);

  const westYard = new THREE.Mesh(
    new THREE.BoxGeometry(14.5, 0.06, 19.5),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.85 })
  );
  westYard.position.set(-17.8, -0.015, 11.2);
  westYard.receiveShadow = true;
  westYard.userData = { zone: 'compound' };
  scene.add(westYard);

  // NHÀ ĐƠN VỊ 1 — Mái xám (18.5m along X x 7.2m along Z; USAPA court now runs parallel to this building!)
  const hq1 = new THREE.Group();
  hq1.position.set(HQ1_POS[0], 0, HQ1_POS[1]);
  const hq1W = 18.5;
  const hq1D = 7.2;
  const hq1H = 4.1;

  const hq1Body = new THREE.Mesh(new THREE.BoxGeometry(hq1W, hq1H, hq1D), plasterMat);
  hq1Body.position.y = hq1H / 2;
  hq1Body.castShadow = true;
  hq1Body.receiveShadow = true;
  hq1Body.userData = { zone: 'compound' };
  hq1.add(hq1Body);

  for (let wx = -7.5; wx <= 7.5; wx += 3.0) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.26, hq1H, hq1D + 0.08), corniceMat);
    pil.position.set(wx + 1.5, hq1H / 2, 0);
    hq1.add(pil);

    const win = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.4, 0.12), louverMat);
    win.position.set(wx, 2.15, hq1D / 2 + 0.02);
    hq1.add(win);
  }

  const hq1Roof = createArchitecturalHipRoof(THREE, {
    width: hq1W,
    depth: hq1D,
    height: 2.15,
    overhang: 0.58,
    tileMat: slateRoofMat,
    ridgeMat: slateRidgeMat,
    corniceMat,
    zoneTag: 'compound',
  });
  hq1Roof.position.y = hq1H + 0.15;
  hq1.add(hq1Roof);
  scene.add(hq1);

  // NHÀ ĐƠN VỊ 2 — Mái ngói đỏ (14.0m x 17.5m)
  const hq2 = new THREE.Group();
  hq2.position.set(HQ2_POS[0], 0, HQ2_POS[1]);
  const hq2W = 14.0;
  const hq2D = 17.5;
  const hq2H = 6.2;

  const hq2Body = new THREE.Mesh(new THREE.BoxGeometry(hq2W, hq2H, hq2D), plasterMat);
  hq2Body.position.y = hq2H / 2;
  hq2Body.castShadow = true;
  hq2Body.receiveShadow = true;
  hq2Body.userData = { zone: 'compound' };
  hq2.add(hq2Body);

  const midBelt = new THREE.Mesh(new THREE.BoxGeometry(hq2W + 0.28, 0.2, hq2D + 0.28), corniceMat);
  midBelt.position.y = 3.15;
  hq2.add(midBelt);

  for (let wz = -6.6; wz <= 6.6; wz += 2.64) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(hq2W + 0.14, hq2H, 0.28), corniceMat);
    pil.position.set(0, hq2H / 2, wz + 1.32);
    hq2.add(pil);

    [1.65, 4.65].forEach((wy) => {
      const winW = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 1.15), louverMat);
      winW.position.set(-hq2W / 2 - 0.03, wy, wz);
      hq2.add(winW);
    });
  }

  const hq2Roof = createArchitecturalHipRoof(THREE, {
    width: hq2W,
    depth: hq2D,
    height: 3.15,
    overhang: 0.72,
    tileMat: redRoofTileMat,
    ridgeMat: redRidgeMat,
    corniceMat,
    zoneTag: 'compound',
  });
  hq2Roof.position.y = hq2H + 0.15;
  hq2.add(hq2Roof);

  const porchBody = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.6, 5.2), plasterMat);
  porchBody.position.set(-hq2W / 2 - 0.7, 1.8, 1.2);
  porchBody.castShadow = true;
  hq2.add(porchBody);

  const porchRoof = createArchitecturalHipRoof(THREE, {
    width: 2.6,
    depth: 5.4,
    height: 1.25,
    overhang: 0.45,
    tileMat: redRoofTileMat,
    ridgeMat: redRidgeMat,
    corniceMat,
  });
  porchRoof.position.set(-hq2W / 2 - 0.5, 3.75, 1.2);
  hq2.add(porchRoof);

  const hq2BannerTex = new THREE.CanvasTexture(
    makeBannerTexture('RÈN LUYỆN THỂ LỰC · SẴN SÀNG CHIẾN ĐẤU')
  );
  hq2BannerTex.colorSpace = THREE.SRGBColorSpace;
  const hq2Banner = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 0.94),
    new THREE.MeshBasicMaterial({ map: hq2BannerTex })
  );
  hq2Banner.position.set(0, 4.5, -hq2D / 2 - 0.09);
  hq2Banner.rotation.y = Math.PI;
  hq2.add(hq2Banner);

  scene.add(hq2);

  // === 2. USAPA PICKLEBALL COURT ROTATED 90° ALONG X (PARALLEL TO GREY-ROOF "NHÀ ĐƠN VỊ") ===
  // With rotation.y = +Math.PI/2: X_world = COURT_X + z_local, Z_world = COURT_Z - x_local
  // -> +x_local (bench sideline) sits on North (-Z_world) facing South into the court & toward Chòi Nghỉ!
  // -> -x_local sits on South (+Z_world) with wide 2.2m gate opening straight into Chòi Nghỉ!
  const courtGroup = new THREE.Group();
  courtGroup.position.set(COURT_X, 0, COURT_Z);
  courtGroup.rotation.y = Math.PI / 2;

  const slabMesh = new THREE.Mesh(
    new THREE.BoxGeometry(c.padWidth + 0.32, 0.12, c.padLength + 0.32),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.75 })
  );
  slabMesh.position.y = 0.05;
  slabMesh.receiveShadow = true;
  courtGroup.add(slabMesh);

  const courtTex = new THREE.CanvasTexture(drawCourtCanvas(THEMES[currentTheme]));
  courtTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  courtTex.colorSpace = THREE.SRGBColorSpace;
  const courtSurfaceMat = new THREE.MeshStandardMaterial({
    map: courtTex,
    roughness: 0.48,
    metalness: 0.03,
  });
  const courtSurface = new THREE.Mesh(new THREE.PlaneGeometry(c.padWidth, c.padLength), courtSurfaceMat);
  courtSurface.rotation.x = -Math.PI / 2;
  courtSurface.position.y = 0.112;
  courtSurface.receiveShadow = true;
  courtSurface.userData = { zone: 'court' };
  courtGroup.add(courtSurface);

  // Tournament Net (runs N-S in world space across center X = COURT_X)
  const netMeshTex = new THREE.CanvasTexture(makeNetMeshTexture());
  netMeshTex.wrapS = THREE.RepeatWrapping;
  netMeshTex.wrapT = THREE.RepeatWrapping;
  netMeshTex.repeat.set(42, 6);

  const netPostMat = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.75, roughness: 0.28 });
  const whiteVinylMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });

  [-c.netSpan / 2, c.netSpan / 2].forEach((px, idx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, c.netPostHeight + 0.04, 16), netPostMat);
    post.position.set(c.courtOffsetX + px, 0.11 + (c.netPostHeight + 0.04) / 2, 0);
    post.castShadow = true;
    courtGroup.add(post);

    if (idx === 1) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 16), brassMat);
      wheel.position.set(c.courtOffsetX + px + 0.06, 0.65, 0);
      wheel.rotation.y = Math.PI / 2;
      courtGroup.add(wheel);
    }
  });

  const netSegs = 24;
  const netGeo = new THREE.PlaneGeometry(c.netSpan - 0.08, c.netPostHeight - 0.06, netSegs, 1);
  const nPos = netGeo.attributes.position;
  const sagDrop = c.netPostHeight - c.netCenterHeight;
  const tapePts = [];
  for (let i = 0; i < nPos.count; i++) {
    const nx = nPos.getX(i);
    const ny = nPos.getY(i);
    const u = nx / ((c.netSpan - 0.08) / 2);
    const drop = sagDrop * (1 - u * u);
    if (ny > 0) {
      nPos.setY(i, ny - drop);
      tapePts.push(new THREE.Vector3(c.courtOffsetX + nx, 0.11 + c.netPostHeight - drop, 0));
    }
  }
  netGeo.computeVertexNormals();
  const netBody = new THREE.Mesh(
    netGeo,
    new THREE.MeshStandardMaterial({ map: netMeshTex, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
  );
  netBody.position.set(c.courtOffsetX, 0.11 + (c.netPostHeight + 0.04) / 2, 0);
  netBody.castShadow = true;
  courtGroup.add(netBody);

  tapePts.sort((a, b) => a.x - b.x);
  const topTapeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tapePts), 28, 0.026, 8, false),
    whiteVinylMat
  );
  courtGroup.add(topTapeMesh);

  const centerStrap = new THREE.Mesh(new THREE.BoxGeometry(0.05, c.netCenterHeight, 0.032), whiteVinylMat);
  centerStrap.position.set(c.courtOffsetX, 0.11 + c.netCenterHeight / 2, 0);
  courtGroup.add(centerStrap);

  // 02 Covered Player Benches along North Sideline (+x_local -> -Z_world, facing South into court!)
  const benchMats = {
    frameMat: netPostMat,
    teakMat,
    canopyMat: new THREE.MeshStandardMaterial({
      color: '#1e3a5f',
      metalness: 0.35,
      roughness: 0.32,
      side: THREE.DoubleSide,
    }),
    accentMat: brassMat,
  };
  const benchX = c.padWidth / 2 - c.benchDepth / 2 - 0.12;
  [-3.8, 3.8].forEach((bz) => {
    const coveredBench = createCoveredPlayerBench(THREE, benchMats);
    coveredBench.position.set(benchX, 0.11, bz);
    courtGroup.add(coveredBench);
  });

  // B40 Diamond Mesh Court Fence
  const fenceFrameMat = new THREE.MeshStandardMaterial({ color: '#1b4332', metalness: 0.55, roughness: 0.38 });
  const chainTex = new THREE.CanvasTexture(makeChainlinkTexture());
  chainTex.wrapS = THREE.RepeatWrapping;
  chainTex.wrapT = THREE.RepeatWrapping;

  const fHalfW = c.padWidth / 2 + 0.08;
  const fHalfL = c.padLength / 2 + 0.08;

  function addProFence(x1, z1, x2, z2, h = c.fenceHeight) {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const mx = (x1 + x2) / 2;
    const mz = (z1 + z2) / 2;
    const ang = Math.atan2(x2 - x1, z2 - z1);

    const meshTex = chainTex.clone();
    meshTex.needsUpdate = true;
    meshTex.repeat.set(Math.max(2, Math.round(len * 2.2)), 6);

    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(len, h),
      new THREE.MeshStandardMaterial({
        map: meshTex,
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        roughness: 0.5,
      })
    );
    panel.position.set(mx, 0.11 + h / 2, mz);
    panel.rotation.y = ang + Math.PI / 2;
    courtGroup.add(panel);

    [h, h * 0.45, 0.08].forEach((ry) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 8), fenceFrameMat);
      rail.position.set(mx, 0.11 + ry, mz);
      rail.rotation.z = Math.PI / 2;
      rail.rotation.y = ang + Math.PI / 2;
      courtGroup.add(rail);
    });

    const numPosts = Math.max(2, Math.ceil(len / 3.2) + 1);
    for (let i = 0; i < numPosts; i++) {
      const t = i / (numPosts - 1);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, h + 0.04, 10), fenceFrameMat);
      post.position.set(x1 + (x2 - x1) * t, 0.11 + h / 2, z1 + (z2 - z1) * t);
      post.castShadow = true;
      courtGroup.add(post);
    }
  }

  // North sideline (+fHalfW -> -Z_world, behind covered benches): full fence
  addProFence(fHalfW, -fHalfL, fHalfW, fHalfL);
  // East baseline (+fHalfL -> +X_world): full fence
  addProFence(-fHalfW, fHalfL, fHalfW, fHalfL);
  // West baseline (-fHalfL -> -X_world facing Internal Road): 1.8m road gate on South apron side
  addProFence(-fHalfW, -fHalfL, -4.1, -fHalfL);
  addProFence(-2.3, -fHalfL, fHalfW, -fHalfL);
  // South sideline (-fHalfW -> +Z_world facing Chòi Nghỉ): wide 2.2m center gate at z_local in [-1.1, +1.1]!
  addProFence(-fHalfW, -fHalfL, -fHalfW, -1.1);
  addProFence(-fHalfW, 1.1, -fHalfW, fHalfL);

  const southGateHeader = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 2.28), fenceFrameMat);
  southGateHeader.position.set(-fHalfW, 2.4, 0);
  courtGroup.add(southGateHeader);

  // 4 Dual-Head LED Floodlight Poles (7.0m)
  const courtSpots = [];
  const ledFaceMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
  [
    [-fHalfW - 0.16, -6.0],
    [fHalfW + 0.16, -6.0],
    [-fHalfW - 0.16, 6.0],
    [fHalfW + 0.16, 6.0],
  ].forEach(([lx, lz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.095, c.lightPoleHeight, 12), netPostMat);
    pole.position.set(lx, c.lightPoleHeight / 2, lz);
    pole.castShadow = true;
    courtGroup.add(pole);

    const dir = lx < 0 ? 1 : -1;
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.75), netPostMat);
    bracket.position.set(lx + dir * 0.28, c.lightPoleHeight, lz);
    courtGroup.add(bracket);

    [-0.24, 0.24].forEach((oz) => {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.28), netPostMat);
      head.position.set(lx + dir * 0.56, c.lightPoleHeight - 0.04, lz + oz);
      head.rotation.z = -dir * 0.35;
      courtGroup.add(head);

      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), ledFaceMat);
      lens.position.set(lx + dir * 0.55, c.lightPoleHeight - 0.08, lz + oz);
      lens.rotation.x = Math.PI / 2;
      lens.rotation.y = -dir * 0.35;
      courtGroup.add(lens);
    });

    const spot = new THREE.SpotLight('#fffbeb', 0, 26, Math.PI / 2.5, 0.52, 1.4);
    spot.position.set(lx + dir * 0.56, c.lightPoleHeight - 0.1, lz);
    spot.target.position.set(0, 0, lz * 0.45);
    courtGroup.add(spot);
    courtGroup.add(spot.target);
    courtSpots.push(spot);
  });

  scene.add(courtGroup);

  // === 3. "CHÒI NGHỈ" CENTERED BETWEEN ROTATED USAPA COURT AND RED-ROOF "NHÀ ĐƠN VỊ" ===
  const courtSouthZ = COURT_Z + fHalfW;      // -4.2 + 5.38 = +1.18m
  const gazeboNorthZ = GAZEBO_Z - g.depth / 2; // +5.9 - 2.50 = +3.40m (2.22m granite walkway!)
  const walkSpan = gazeboNorthZ - courtSouthZ;

  const walkway = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, walkSpan + 0.1), graniteMat);
  walkway.position.set(GAZEBO_X, 0.035, (courtSouthZ + gazeboNorthZ) / 2);
  walkway.receiveShadow = true;
  walkway.userData = { zone: 'gazebo' };
  scene.add(walkway);

  [-1.06, 1.06].forEach((wx) => {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.095, walkSpan + 0.1), brassMat);
    trim.position.set(GAZEBO_X + wx, 0.036, (courtSouthZ + gazeboNorthZ) / 2);
    scene.add(trim);
  });

  const gazeboGroup = new THREE.Group();
  gazeboGroup.position.set(GAZEBO_X, 0, GAZEBO_Z);

  const cottoMat = new THREE.MeshStandardMaterial({ color: '#9c3d24', roughness: 0.46, metalness: 0.05 });

  const gBase1 = new THREE.Mesh(new THREE.BoxGeometry(g.width + 0.52, 0.15, g.depth + 0.52), graniteMat);
  gBase1.position.y = 0.075;
  gBase1.receiveShadow = true;
  gazeboGroup.add(gBase1);

  const gBase2 = new THREE.Mesh(new THREE.BoxGeometry(g.width, 0.15, g.depth), graniteMat);
  gBase2.position.y = 0.225;
  gBase2.receiveShadow = true;
  gBase2.castShadow = true;
  gBase2.userData = { zone: 'gazebo' };
  gazeboGroup.add(gBase2);

  const gFloor = new THREE.Mesh(new THREE.BoxGeometry(g.width - 0.16, 0.025, g.depth - 0.16), cottoMat);
  gFloor.position.y = g.plinthHeight + 0.012;
  gFloor.receiveShadow = true;
  gFloor.userData = { zone: 'gazebo' };
  gazeboGroup.add(gFloor);

  const colXs = [-g.width / 2 + 0.34, -1.25, 1.25, g.width / 2 - 0.34];
  const colZs = [-g.depth / 2 + 0.34, g.depth / 2 - 0.34];
  const colH = g.eaveHeight - g.plinthHeight;

  colXs.forEach((cx) => {
    colZs.forEach((cz) => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.32), graniteMat);
      foot.position.set(cx, g.plinthHeight + 0.08, cz);
      gazeboGroup.add(foot);

      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, colH, 16), mahoganyMat);
      col.position.set(cx, g.plinthHeight + colH / 2, cz);
      col.castShadow = true;
      col.userData = { zone: 'gazebo' };
      gazeboGroup.add(col);
    });
  });

  colZs.forEach((cz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(g.width - 0.3, 0.16, 0.12), mahoganyMat);
    beam.position.set(0, g.eaveHeight - 0.08, cz);
    gazeboGroup.add(beam);
  });
  [-g.width / 2 + 0.34, g.width / 2 - 0.34].forEach((cx) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, g.depth - 0.3), mahoganyMat);
    beam.position.set(cx, g.eaveHeight - 0.08, 0);
    gazeboGroup.add(beam);
  });

  [-g.width / 2 + 0.56, g.width / 2 - 0.56].forEach((bx, idx) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.065, g.depth - 1.0), teakMat);
    seat.position.set(bx, g.plinthHeight + 0.46, 0);
    seat.castShadow = true;
    gazeboGroup.add(seat);

    const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, g.depth - 0.8), mahoganyMat);
    back.position.set(idx === 0 ? -g.width / 2 + 0.34 : g.width / 2 - 0.34, g.plinthHeight + 0.72, 0);
    gazeboGroup.add(back);
  });

  const gazeboHipRoof = createArchitecturalHipRoof(THREE, {
    width: g.width,
    depth: g.depth,
    height: g.roofHeight,
    overhang: g.overhang,
    tileMat: pavRoofMat,
    ridgeMat: slateRidgeMat,
    corniceMat: mahoganyMat,
    zoneTag: 'gazebo',
  });
  gazeboHipRoof.position.y = g.eaveHeight + 0.15;
  gazeboGroup.add(gazeboHipRoof);

  const longTable = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.075, 1.1), teakMat);
  longTable.position.set(0, g.plinthHeight + 0.75, 0);
  longTable.castShadow = true;
  longTable.userData = { zone: 'gazebo' };
  gazeboGroup.add(longTable);

  [-0.95, 0.95].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.75), mahoganyMat);
    leg.position.set(lx, g.plinthHeight + 0.36, 0);
    gazeboGroup.add(leg);
  });

  [-1.05, -0.35, 0.35, 1.05].forEach((sx) => {
    [-0.86, 0.86].forEach((sz) => {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.45, 14), mahoganyMat);
      stool.position.set(sx, g.plinthHeight + 0.225, sz);
      stool.castShadow = true;
      gazeboGroup.add(stool);
    });
  });

  const porcelainMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.15 });
  [-0.55, 0.45].forEach((tx) => {
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.32), mahoganyMat);
    tray.position.set(tx, g.plinthHeight + 0.8, 0);
    gazeboGroup.add(tray);
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), porcelainMat);
    pot.position.set(tx - 0.08, g.plinthHeight + 0.87, 0);
    gazeboGroup.add(pot);
  });

  const dispenser = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.96, 0.36), stainlessMat);
  dispenser.position.set(2.85, g.plinthHeight + 0.48, -1.55);
  dispenser.castShadow = true;
  gazeboGroup.add(dispenser);

  const jug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.42, 16),
    new THREE.MeshStandardMaterial({ color: '#0ea5e9', transparent: true, opacity: 0.8, roughness: 0.1 })
  );
  jug.position.set(2.85, g.plinthHeight + 1.17, -1.55);
  gazeboGroup.add(jug);

  const iceCooler = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.2, 0.54, 16),
    new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.35 })
  );
  iceCooler.position.set(2.85, g.plinthHeight + 0.55, 1.55);
  gazeboGroup.add(iceCooler);

  const lanternBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 14),
    new THREE.MeshBasicMaterial({ color: '#fef3c7' })
  );
  lanternBulb.position.set(0, g.eaveHeight - 0.1, 0);
  gazeboGroup.add(lanternBulb);

  const gazeboLight = new THREE.PointLight('#fbbf24', 0, 20, 1.4);
  gazeboLight.position.set(0, g.eaveHeight - 0.22, 0);
  gazeboGroup.add(gazeboLight);

  scene.add(gazeboGroup);

  // === 4. OPTIONAL FULL-COURT STEEL HIP ROOF (ROTATED ALONG X TO MATCH COURT) ===
  const roofGroup = new THREE.Group();
  roofGroup.position.set(COURT_X, 0, COURT_Z);
  roofGroup.rotation.y = Math.PI / 2;
  roofGroup.visible = showRoof;

  const steelMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.78, roughness: 0.28 });
  const courtCanopyMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    roughness: 0.42,
    metalness: 0.18,
  });
  const rW = 11.4;
  const rL = 19.2;
  [-rW / 2, rW / 2].forEach((rx) => {
    [-rL / 2 + 0.6, -rL / 6, rL / 6, rL / 2 - 0.6].forEach((rz) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, c.roofClearance, 12), steelMat);
      col.position.set(rx, c.roofClearance / 2, rz);
      roofGroup.add(col);
    });
  });
  const courtHipRoof = createArchitecturalHipRoof(THREE, {
    width: rW,
    depth: rL,
    height: 1.9,
    overhang: 0.45,
    tileMat: courtCanopyMat,
    ridgeMat: steelMat,
    corniceMat: steelMat,
  });
  courtHipRoof.position.y = c.roofClearance;
  roofGroup.add(courtHipRoof);
  scene.add(roofGroup);

  // === 5. 3D SITE LABELS & ENGINEERING DIMENSIONS FOR ROTATED COURT ===
  const dimsGroup = new THREE.Group();
  const yDim = 0.22;
  const playCenterZ = COURT_Z - c.courtOffsetX; // -3.85m

  // Playing length 13.41m along X
  addDimensionLine(
    THREE,
    dimsGroup,
    [COURT_X - c.length / 2, yDim, playCenterZ + c.width / 2 + 0.55],
    [COURT_X + c.length / 2, yDim, playCenterZ + c.width / 2 + 0.55],
    'Dài sân: 13.41m',
    '#f5c438'
  );
  // Playing width 6.10m along Z
  addDimensionLine(
    THREE,
    dimsGroup,
    [COURT_X - c.length / 2 - 0.65, yDim, playCenterZ - c.width / 2],
    [COURT_X - c.length / 2 - 0.65, yDim, playCenterZ + c.width / 2],
    'Rộng sân: 6.10m',
    '#f5c438'
  );
  // Kitchen 2.13m along X
  addDimensionLine(
    THREE,
    dimsGroup,
    [COURT_X, yDim, playCenterZ - c.width / 2 - 0.5],
    [COURT_X + c.kitchen, yDim, playCenterZ - c.width / 2 - 0.5],
    'Kitchen: 2.13m',
    '#38bdf8'
  );
  // Total fenced pad 18.30m x 10.60m along North edge
  addDimensionLine(
    THREE,
    dimsGroup,
    [COURT_X - c.padLength / 2, yDim, COURT_Z - c.padWidth / 2 - 0.75],
    [COURT_X + c.padLength / 2, yDim, COURT_Z - c.padWidth / 2 - 0.75],
    'Tổng nền rào: 18.30m × 10.60m',
    '#86efac'
  );

  const benchBadge = makeLabelSprite(THREE, '02 Ghế VĐV mái che (2.4m×0.78m)', 'rgba(12,18,27,0.94)', '#38bdf8', 0.62);
  benchBadge.position.set(COURT_X, 2.85, COURT_Z - benchX);
  dimsGroup.add(benchBadge);

  const gazeboBadge = makeLabelSprite(THREE, 'CHÒI NGHỈ (7.6m × 5.0m)', 'rgba(12,18,27,0.94)', '#fb923c', 0.72);
  gazeboBadge.position.set(GAZEBO_X, 5.15, GAZEBO_Z);
  dimsGroup.add(gazeboBadge);

  const hq1Badge = makeLabelSprite(THREE, 'NHÀ ĐƠN VỊ (Mái xám)', 'rgba(12,18,27,0.88)', '#cbd5e1', 0.72);
  hq1Badge.position.set(HQ1_POS[0] + 2.5, 7.2, HQ1_POS[1]);
  dimsGroup.add(hq1Badge);

  const hq2Badge = makeLabelSprite(THREE, 'NHÀ ĐƠN VỊ (Mái ngói đỏ)', 'rgba(12,18,27,0.88)', '#f87171', 0.74);
  hq2Badge.position.set(HQ2_POS[0], 10.2, HQ2_POS[1] - 2.0);
  dimsGroup.add(hq2Badge);

  scene.add(dimsGroup);

  // === 6. LIGHTING ===
  const hemiLight = new THREE.HemisphereLight('#f0f9ff', '#4d6b45', 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#fff5e0', 2.2);
  sunLight.position.set(-18, 32, 24);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.camera.left = -34;
  sunLight.shadow.camera.right = 30;
  sunLight.shadow.camera.top = 34;
  sunLight.shadow.camera.bottom = -34;
  scene.add(sunLight);

  function applyLighting() {
    if (isNight) {
      skyMat.map = nightSkyTex;
      skyMat.needsUpdate = true;
      scene.fog.color.set('#0e1726');
      scene.environmentIntensity = 0.16;
      hemiLight.intensity = 0.25;
      sunLight.intensity = 0.08;
      courtSpots.forEach((s) => { s.intensity = 175; });
      gazeboLight.intensity = 32;
      ledFaceMat.color.set('#fef9c3');
      lanternBulb.material.color.set('#fde047');
    } else {
      skyMat.map = daySkyTex;
      skyMat.needsUpdate = true;
      scene.fog.color.set('#cfe6f7');
      scene.environmentIntensity = 0.48;
      hemiLight.intensity = 0.95;
      sunLight.intensity = 2.2;
      courtSpots.forEach((s) => { s.intensity = 0; });
      gazeboLight.intensity = 0;
      ledFaceMat.color.set('#cbd5e1');
      lanternBulb.material.color.set('#f8fafc');
    }
  }
  applyLighting();

  // === 7. UI INTERACTION & CAMERA PRESETS ===
  const drawer = document.getElementById('spec-drawer');
  const specList = document.getElementById('spec-list');

  if (!isMobileViewport()) {
    drawer.classList.add('open');
  }

  function renderSpecZone(zoneKey) {
    activeZone = ZONE_SPECS[zoneKey] ? zoneKey : 'court';
    const data = ZONE_SPECS[activeZone];
    document.getElementById('zone-tag').textContent = data.tag;
    document.getElementById('zone-title').textContent = data.title;
    document.getElementById('zone-note').textContent = data.note;

    document.querySelectorAll('.zone-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.zone === activeZone);
    });

    specList.innerHTML = '';
    data.rows.forEach(([label, val]) => {
      const row = document.createElement('div');
      row.className = 'spec-row';
      row.innerHTML = `<span>${label}</span><strong>${val}</strong>`;
      specList.appendChild(row);
    });
  }
  renderSpecZone('court');

  document.querySelectorAll('.zone-tab').forEach((btn) => {
    btn.onclick = () => {
      const z = btn.dataset.zone;
      renderSpecZone(z);
      if (z === 'court') flyTo([-5.5, 8.2, 8.8], [COURT_X, 0.9, COURT_Z]);
      if (z === 'gazebo') flyTo([-6.5, 5.2, 11.8], [GAZEBO_X, 1.6, GAZEBO_Z]);
      if (z === 'compound') flyTo(INIT_RAW_POS, INIT_TARGET);
    };
  });

  document.getElementById('toggle-specs-btn').onclick = () => drawer.classList.toggle('open');
  document.getElementById('close-specs').onclick = () => drawer.classList.remove('open');

  document.getElementById('copy-specs-btn').onclick = async (e) => {
    const allText = ['court', 'gazebo', 'compound'].map(formatSpecText).join('\n\n');
    await navigator.clipboard?.writeText(allText);
    const btn = e.currentTarget;
    const prev = btn.textContent;
    btn.textContent = 'Đã sao chép toàn bộ thông số ✓';
    setTimeout(() => { btn.textContent = prev; }, 1800);
  };

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (isMobileViewport()) drawer.classList.remove('open');
      const mode = btn.dataset.cam;
      if (mode === 'overview') {
        flyTo(INIT_RAW_POS, INIT_TARGET);
      }
      if (mode === 'fpv') {
        setFpvMode(true, 'plaza');
      }
      if (mode === 'court') {
        renderSpecZone('court');
        flyTo([-5.5, 8.2, 8.8], [COURT_X, 0.9, COURT_Z]);
      }
      if (mode === 'gazebo') {
        renderSpecZone('gazebo');
        flyTo([-6.5, 5.2, 11.8], [GAZEBO_X, 1.6, GAZEBO_Z]);
      }
      if (mode === 'top') {
        showRoof = false;
        roofGroup.visible = false;
        document.getElementById('toggle-roof').classList.remove('active');
        flyTo([1.0, 46, 3.51], [1.0, 0, 3.5]);
      }
    };
  });

  const dimsBtn = document.getElementById('toggle-dims');
  dimsBtn.onclick = () => {
    showDims = !showDims;
    dimsGroup.visible = showDims;
    dimsBtn.classList.toggle('active', showDims);
  };

  const roofBtn = document.getElementById('toggle-roof');
  roofBtn.onclick = () => {
    showRoof = !showRoof;
    roofGroup.visible = showRoof;
    roofBtn.classList.toggle('active', showRoof);
    fpvObstacles = buildFpvObstacles(showRoof);
  };

  const lightBtn = document.getElementById('toggle-lighting');
  lightBtn.onclick = () => {
    isNight = !isNight;
    lightBtn.classList.toggle('active', isNight);
    lightBtn.textContent = isNight ? 'Đèn đêm' : 'Ban ngày';
    applyLighting();
  };

  document.querySelectorAll('[data-theme]').forEach((sw) => {
    sw.onclick = () => {
      document.querySelectorAll('[data-theme]').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      currentTheme = sw.dataset.theme;
      const oldMap = courtSurfaceMat.map;
      const tex = new THREE.CanvasTexture(drawCourtCanvas(THEMES[currentTheme]));
      tex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
      tex.colorSpace = THREE.SRGBColorSpace;
      courtSurfaceMat.map = tex;
      courtSurfaceMat.needsUpdate = true;
      if (oldMap) oldMap.dispose();
    };
  });

  // FPV Spot Buttons, Auto-360 Pan, Touch/Mouse Walk Pad & WASD Keyboard
  document.querySelectorAll('[data-spot]').forEach((btn) => {
    btn.onclick = () => jumpToFpvSpot(btn.dataset.spot);
  });

  const auto360Btn = document.getElementById('fpv-auto360');
  auto360Btn.onclick = () => {
    fpvAuto360 = !fpvAuto360;
    auto360Btn.classList.toggle('active', fpvAuto360);
  };

  document.querySelectorAll('[data-move]').forEach((btn) => {
    const dir = btn.dataset.move;
    const start = (ev) => {
      ev.preventDefault();
      fpvMove[dir] = true;
      btn.classList.add('pressed');
    };
    const stop = () => {
      fpvMove[dir] = false;
      btn.classList.remove('pressed');
    };
    btn.addEventListener('pointerdown', start);
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('pointercancel', stop);
  });

  const KEY_MAP = {
    KeyW: 'fwd', ArrowUp: 'fwd',
    KeyS: 'back', ArrowDown: 'back',
    KeyA: 'left', ArrowLeft: 'left',
    KeyD: 'right', ArrowRight: 'right',
  };
  window.addEventListener('keydown', (e) => {
    if (!isFpv || e.target.tagName === 'INPUT') return;
    const dir = KEY_MAP[e.code];
    if (dir) {
      e.preventDefault();
      fpvMove[dir] = true;
    }
  });
  window.addEventListener('keyup', (e) => {
    const dir = KEY_MAP[e.code];
    if (dir) fpvMove[dir] = false;
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };
  let fpvLooking = false;
  let lastLook = { x: 0, y: 0 };

  canvas.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    if (isFpv) {
      fpvLooking = true;
      fpvAuto360 = false;
      auto360Btn.classList.remove('active');
      lastLook = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isFpv || !fpvLooking) return;
    const dx = e.clientX - lastLook.x;
    const dy = e.clientY - lastLook.y;
    lastLook = { x: e.clientX, y: e.clientY };
    const sens = isMobileViewport() ? 0.0042 : 0.003;
    fpvYaw -= dx * sens;
    fpvPitch = Math.max(-1.05, Math.min(1.05, fpvPitch - dy * sens));
    syncFpvCameraRotation();
  });

  const stopFpvLook = () => { fpvLooking = false; };
  canvas.addEventListener('pointercancel', stopFpvLook);

  canvas.addEventListener('pointerup', (e) => {
    fpvLooking = false;
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(scene.children, true);
    const hitWithZone = hits.find((h) => h.object.userData?.zone && h.object !== skyDome);
    if (hitWithZone) {
      renderSpecZone(hitWithZone.object.userData.zone);
      drawer.classList.add('open');
    } else if (isMobileViewport()) {
      drawer.classList.remove('open');
    }
  });

  window.addEventListener('resize', () => {
    const aspect = getAspect();
    camera.fov = isFpv ? (aspect < 0.85 ? 68 : 60) : (aspect < 0.85 ? 50 : 42);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (!isFpv && currentRawPreset) {
      camera.position.copy(adaptCameraPos(currentRawPreset.pos, currentRawPreset.target));
      controls.target.set(...currentRawPreset.target);
    }
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());

    if (isFpv) {
      if (fpvAuto360) {
        fpvYaw -= dt * 0.42;
        syncFpvCameraRotation();
      }
      const fwdAxis = (fpvMove.fwd ? 1 : 0) - (fpvMove.back ? 1 : 0);
      const sideAxis = (fpvMove.right ? 1 : 0) - (fpvMove.left ? 1 : 0);
      if (fwdAxis !== 0 || sideAxis !== 0) {
        const len = Math.hypot(fwdAxis, sideAxis) || 1;
        const fNorm = fwdAxis / len;
        const sNorm = sideAxis / len;
        const totalDist = 5.0 * dt;
        const subSteps = 3; // sub-step so fast frames never tunnel through 14cm fences/nets
        const sinY = Math.sin(fpvYaw);
        const cosY = Math.cos(fpvYaw);
        let curX = camera.position.x;
        let curZ = camera.position.z;
        for (let s = 0; s < subSteps; s++) {
          const step = totalDist / subSteps;
          const nx = curX + (-sinY * fNorm + cosY * sNorm) * step;
          const nz = curZ + (-cosY * fNorm - sinY * sNorm) * step;
          [curX, curZ] = resolveFpvPosition(nx, nz, fpvObstacles);
        }
        camera.position.set(curX, computeFpvEyeHeight(curX, curZ), curZ);
      }
    } else {
      if (camTween) {
        camTween.t = Math.min(1, camTween.t + 0.055);
        const ease = 1 - Math.pow(1 - camTween.t, 3);
        camera.position.lerpVectors(camTween.fromPos, camTween.toPos, ease);
        controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, ease);
        if (camTween.t >= 1) camTween = null;
      }
      controls.update();
    }
    renderer.render(scene, camera);
  }
  animate();
}

async function runNodeSelfCheck() {
  const assert = (await import('node:assert/strict')).default;
  const c = SPEC.court;
  const g = SPEC.gazebo;
  const { roadX, courtPos, gazeboPos, hq2Pos } = SPEC.layout;

  // 1. Verify garden is completely deleted from SPEC and ZONE_SPECS
  assert.equal(SPEC.garden, undefined, 'Garden removed from SPEC');
  assert.equal(ZONE_SPECS.garden, undefined, 'Garden tab removed from ZONE_SPECS');

  // 2. Verify rotated court (padLength 18.30m along X, padWidth 10.60m along Z) clears Internal Road & Chòi Nghỉ
  const courtWestX = courtPos[0] - c.padLength / 2;  // 3.5 - 9.15 = -5.65m
  const roadEastEdge = roadX + 4.2 / 2;              // -8.2 + 2.1 = -6.10m
  assert.ok(courtWestX > roadEastEdge, `Court West edge (${courtWestX}m) clears internal road (${roadEastEdge}m)`);

  const courtSouthZ = courtPos[1] + c.padWidth / 2;  // -4.2 + 5.30 = +1.10m
  const gazeboNorthZ = gazeboPos[1] - g.depth / 2;   // +5.9 - 2.50 = +3.40m
  const gazeboSouthZ = gazeboPos[1] + g.depth / 2;   // +5.9 + 2.50 = +8.40m
  const hq2NorthZ = hq2Pos[1] - 17.5 / 2;            // +20.2 - 8.75 = +11.45m

  assert.ok(courtSouthZ < gazeboNorthZ, `Rotated Court South (${courtSouthZ}m) < Gazebo North (${gazeboNorthZ}m)`);
  assert.ok(gazeboSouthZ < hq2NorthZ, `Gazebo South (${gazeboSouthZ}m) < Red-Roof HQ North (${hq2NorthZ}m)`);

  // 3. Verify First-Person View eye height + obstacle collision & gate passage
  assert.equal(computeFpvEyeHeight(-8.0, 2.0), 1.68);
  assert.ok(computeFpvEyeHeight(courtPos[0], courtPos[1]) > 1.75, 'Eye steps up onto court pad');
  assert.ok(computeFpvEyeHeight(gazeboPos[0], gazeboPos[1]) > 1.95, 'Eye steps up onto gazebo plinth');

  const obs = buildFpvObstacles(true);
  function walkSteps(x0, z0, dx, dz, steps = 40) {
    let x = x0, z = z0;
    for (let i = 0; i < steps; i++) {
      [x, z] = resolveFpvPosition(x + dx / steps, z + dz / steps, obs);
    }
    return [x, z];
  }

  // a) Walking North from inside court (Z = -8.5) toward Z = -11.0 must stop inside North fence (-9.58)
  const [, stoppedNorthZ] = walkSteps(courtPos[0], -8.5, 0, -2.5);
  assert.ok(stoppedNorthZ > courtPos[1] - 5.38 + 0.25, `Blocked inside North fence (${stoppedNorthZ})`);

  // b) Walking East into center net from West court must stop before net (X = 3.5)
  const [stoppedNetX] = walkSteps(courtPos[0] - 1.2, courtPos[1], 2.4, 0);
  assert.ok(stoppedNetX < courtPos[0] - 0.3, `Blocked by center net (${stoppedNetX})`);

  // c) Walking South from inside court (Z = 0) straight through the 2.2m South Gate into Chòi Nghỉ (Z = 4.5) succeeds!
  const [, walkedToGazeboZ] = walkSteps(courtPos[0], 0, 0, 4.5);
  assert.ok(Math.abs(walkedToGazeboZ - 4.5) < 1e-4, `Walked smoothly through South Gate (${walkedToGazeboZ})`);

  // d) Walking South into Red-Roof HQ2 North wall (Z = 11.45) stops outside wall
  const [, blockedHqZ] = walkSteps(hq2Pos[0], 10.2, 0, 2.5);
  assert.ok(blockedHqZ < 11.45 - 0.25, `Blocked by Red-Roof HQ wall (${blockedHqZ})`);

  // e) Gazebo standing spot (X = gazeboPos[0], Z = gazeboPos[1] + 1.48) is collision-free
  const [spX, spZ] = resolveFpvPosition(gazeboPos[0], gazeboPos[1] + 1.48, obs);
  assert.ok(Math.hypot(spX - gazeboPos[0], spZ - (gazeboPos[1] + 1.48)) < 1e-6, 'Gazebo FPV spot is clear');

  console.log(`SELF_CHECK_OK: Rotated court + FPV collision (${obs.length} obstacles & open gates) verified.`);
}

if (typeof window !== 'undefined') {
  bootBrowser();
} else {
  runNodeSelfCheck();
}
