/* Original articulated characters, drawn at any resolution from canvas paths. */
const Cast = (() => {
  const ink = '#203b37';
  const cream = '#fff1c6';
  const gold = '#e9a83e';

  function shape(ctx, path, fill, stroke = ink, width = 2.5) {
    const outline = new Path2D(path);
    ctx.fillStyle = fill;
    ctx.fill(outline);
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(outline);
    }
  }

  function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(ctx, points, color, width) {
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function tailFeather(ctx, angle, index) {
    ctx.save();
    ctx.translate(-22, -51);
    ctx.rotate(angle);
    const outline = new Path2D('M0 0 C17 -7 48 -16 61 -9 C66 -6 68 -2 65 1 L62 3 L65 5 C63 12 58 14 51 12 C31 13 12 5 0 0Z');
    ctx.fillStyle = ['#bd5634', '#dc7b38', '#e6a73e'][index % 3];
    ctx.fill(outline);
    ctx.save();
    ctx.clip(outline);
    ctx.fillStyle = '#713c2c';
    ctx.fillRect(45, -18, 10, 38);
    ctx.fillStyle = cream;
    ctx.fillRect(57, -18, 5, 38);
    shape(ctx, 'M7 1 Q31 3 57 9 L56 15 L6 7Z', '#713c2c', null);
    line(ctx, [13, -3, 41, -8], '#f2bd64', 1.5);
    for (let i = 0; i < 4; i++) {
      const shaft = 20 + i * 8;
      line(ctx, [shaft, 0, shaft + 6, -5], '#8a4c31', 0.8);
      line(ctx, [shaft + 1, 1, shaft + 6, 6], '#8a4c31', 0.8);
    }
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.stroke(outline);
    line(ctx, [4, 0, 55, 1], '#854a2e', 1.6);
    ctx.restore();
  }

  function turkeyFoot(ctx, x, y, near) {
    const color = near ? '#efb443' : '#bf8637';
    const toes = [x + 13, y - 1, x + 9, y + 3, x + 7, y - 5];
    for (let i = 0; i < toes.length; i += 2) {
      line(ctx, [x, y - 2, toes[i], toes[i + 1]], ink, 5.8);
      line(ctx, [x, y - 2, toes[i], toes[i + 1]], color, 3.3);
    }
    line(ctx, [x - 2, y - 3, x - 7, y], color, 2.8);
  }

  function foldedWing(ctx, time) {
    ctx.save();
    ctx.translate(-8, -55);
    ctx.rotate(Math.sin(time * 9) * 0.035);
    shape(ctx, 'M-22 -15 C-6 -26 18 -17 29 -3 Q27 1 21 0 Q26 9 18 10 Q20 17 11 16 Q7 23 -1 17 Q-9 21 -14 13 Q-23 13 -23 5 Q-31 1 -22 -6 Q-28 -10 -22 -15Z', '#a96b3c');
    shape(ctx, 'M-20 -13 Q2 -22 21 -4 Q5 -9 -6 -3 Q-12 -1 -20 -6Z', '#d18b44', null);
    shape(ctx, 'M-16 4 Q0 11 20 8 L13 16 L1 14 L-3 18 Q-13 16 -16 4Z', '#805036', null);
    shape(ctx, 'M-23 -7 Q-12 -4 -3 4 L-7 7 Q-18 3 -23 -2Z', '#e9b665', null);
    line(ctx, [-16, -11, -3, -8, 13, -1], '#f0c779', 1.7);
    line(ctx, [-16, -3, -5, 2, 10, 5], '#e4a652', 1.5);
    line(ctx, [-17, 6, -8, 10, 0, 12], '#dc9951', 1.2);
    ctx.restore();
  }

  function turkey(ctx, x, feetY, scale = 1, pose = {}) {
    const time = pose.time || 0;
    const mode = pose.mode || 'run';
    const running = mode === 'run';
    const step = running ? Math.sin(time * 17) : 0;
    const bob = running ? Math.abs(Math.cos(time * 17)) * 3 : Math.sin(time * 3) * 1.5;
    ctx.save();
    ctx.translate(x, feetY);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (pose.shield) {
      ctx.save();
      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = '#f1c35a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (mode === 'duck') ctx.ellipse(-2, -31, 95, 32, 0, 0, Math.PI * 2);
      else ctx.ellipse(-2, -63, 90, 73, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // The bent knees and splayed toes retain a strong silhouette while running.
    const leftStride = mode === 'jump' ? -13 : step * 17;
    const rightStride = mode === 'jump' ? 18 : -step * 17;
    const leftLift = running ? Math.max(0, Math.cos(time * 17)) * 7 : 0;
    const rightLift = running ? Math.max(0, -Math.cos(time * 17)) * 7 : 0;
    line(ctx, [-12, -30, -21 + leftStride, -15, -8 + leftStride, -4 - leftLift], ink, 8);
    line(ctx, [-12, -30, -21 + leftStride, -15, -8 + leftStride, -4 - leftLift], '#bd8639', 4);
    turkeyFoot(ctx, -8 + leftStride, -3 - leftLift, false);
    line(ctx, [11, -29, 11 + rightStride, -15, 23 + rightStride, -4 - rightLift], ink, 8);
    line(ctx, [11, -29, 11 + rightStride, -15, 23 + rightStride, -4 - rightLift], gold, 4);
    turkeyFoot(ctx, 23 + rightStride, -3 - rightLift, true);
    line(ctx, [12, -23, 16, -21], '#ffe3a0', 1.2);

    ctx.translate(0, -bob);
    if (mode === 'duck') {
      ctx.translate(0, -1);
      ctx.scale(1.08, 0.51);
      ctx.translate(0, 10);
    }
    const fanSpread = mode === 'duck' ? 0.19 : 0.293;
    for (let i = 0; i < 7; i++) tailFeather(ctx, -2.92 + i * fanSpread + Math.sin(time * 5) * 0.018, i);

    shape(ctx, 'M-43 -65 C-35 -88 3 -91 23 -73 C34 -66 35 -47 22 -33 C4 -16 -32 -21 -44 -39 C-49 -47 -49 -56 -43 -65Z', '#624537');
    shape(ctx, 'M-41 -65 Q-27 -88 -2 -80 L21 -73 Q8 -76 -6 -65 L-32 -56Z', '#845338', null);
    shape(ctx, 'M-43 -48 Q-26 -26 -3 -30 Q16 -31 27 -48 Q31 -36 18 -29 Q-18 -11 -40 -36Z', '#433b32', null);
    foldedWing(ctx, time);
    ellipse(ctx, -22, -77, 4, 2, '#c68b47', -0.3);
    ellipse(ctx, -11, -78, 3, 2, '#c68b47', 0.1);
    line(ctx, [-35, -40, -31, -36], '#af763b', 1.1);
    line(ctx, [-28, -34, -23, -32], '#af763b', 1.1);
    line(ctx, [1, -29, 5, -30], '#af763b', 1.1);

    // A long curved neck, bright eyes and the red snood read as a turkey.
    shape(ctx, 'M13 -57 C24 -66 20 -91 30 -105 C37 -117 54 -114 61 -104 C68 -90 58 -80 48 -78 C42 -74 48 -61 39 -54 C32 -47 20 -49 13 -57Z', '#4b9290');
    shape(ctx, 'M29 -102 Q33 -113 41 -113 Q31 -97 33 -86 Q29 -68 35 -56 L23 -55 Q18 -63 24 -76Z', '#79b3a0', null);
    shape(ctx, 'M48 -80 Q41 -64 39 -56 Q32 -49 24 -55 L29 -63 Q42 -67 43 -81Z', '#327771', null);
    ellipse(ctx, 46, -100, 10.5, 12, cream, -0.1);
    if (mode === 'celebrate') {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.stroke(new Path2D('M40 -99 Q46 -108 53 -99'));
    } else {
      ellipse(ctx, mode === 'caught' ? 47 : 50, -100, mode === 'caught' ? 3 : 4.3, mode === 'caught' ? 4 : 6.2, ink);
      ellipse(ctx, mode === 'caught' ? 48 : 51, -103, 1.2, 1.8, '#ffffff');
    }
    const startled = mode === 'caught' || mode === 'jump';
    shape(ctx, startled ? 'M57 -97 L78 -93 L62 -86 L75 -79 L55 -81Z' : 'M57 -96 L78 -88 L57 -82Z', gold);
    if (startled) shape(ctx, 'M60 -88 L73 -91 L63 -84 L71 -80 L59 -82Z', '#683b31', null);
    else {
      ctx.strokeStyle = '#88452e';
      ctx.lineWidth = 1.8;
      ctx.stroke(new Path2D(mode === 'celebrate' ? 'M61 -88 Q68 -83 73 -88' : 'M61 -88 Q67 -85 73 -88'));
    }
    shape(ctx, 'M57 -111 C67 -116 71 -104 66 -97 C62 -91 69 -84 65 -78 C61 -72 56 -78 59 -85 C61 -93 57 -95 61 -102 Q64 -107 57 -106Z', '#bb4140', '#82352e', 1.5);
    line(ctx, [64, -108, 66, -104], '#ec7b61', 1.6);
    shape(ctx, 'M39 -81 C41 -74 49 -73 47 -65 C45 -57 37 -61 35 -66 C31 -73 34 -78 39 -81Z', '#c54b42', '#82352e', 1.5);
    ellipse(ctx, 38, -85, 3.5, 2, '#8bb7a2', -0.3);
    line(ctx, mode === 'caught' ? [37, -114, 45, -117, 52, -113] : [38, -114, 47, -116, 53, -113], ink, 2.7);
    line(ctx, [29, -91, 30, -88], '#b5d1ae', 1.1);
    line(ctx, [28, -84, 29, -82], '#b5d1ae', 1.1);

    // A little harvest scarf gives Giblet a recognisable independent identity.
    const scarfFlutter = Math.sin(time * 13) * 4;
    shape(ctx, `M24 -72 C13 -73 4 -80 -4 ${-76 + scarfFlutter} L-17 ${-85 + scarfFlutter} L-13 -73 L-19 -67 C-4 -63 8 -63 24 -65Z`, '#f6dc9c');
    shape(ctx, 'M25 -74 Q33 -67 43 -72 L42 -64 Q33 -59 24 -65Z', '#f6dc9c');
    line(ctx, [28, -71, 28, -64], '#b54331', 2);
    line(ctx, [35, -69, 35, -63], '#b54331', 2);
    ellipse(ctx, 23, -68, 5, 5.5, '#e9a83e');

    if (mode === 'jump' || mode === 'celebrate') {
      ctx.save();
      ctx.translate(-4, -56);
      ctx.rotate(-0.8 + Math.sin(time * 14) * 0.3);
      shape(ctx, 'M-11 -3 C-28 -22 -42 -31 -44 -22 C-47 -13 -37 3 -24 9 C-15 14 -7 8 -11 -3Z', '#b77a43');
      line(ctx, [-16, 1, -37, -19], gold, 2);
      ctx.restore();
    }
    if (pose.hit > 0) {
      ctx.globalAlpha = Math.min(0.4, pose.hit);
      ellipse(ctx, 0, -57, 44, 37, '#fff1c6');
    }
    ctx.restore();
  }

  function farmerArm(ctx, near, stride, mode) {
    ctx.save();
    if (near && mode === 'search') {
      ctx.translate(12, -92);
      shape(ctx, 'M-5 -3 Q10 -9 18 3 Q29 2 32 -13 L32 -34 L44 -34 Q48 -3 32 13 Q12 25 -1 11Z', '#b54331');
      shape(ctx, 'M1 10 Q22 23 39 -5 L42 -20 L42 -3 Q35 16 23 18 Q9 20 1 10Z', '#8f3b30', null);
      line(ctx, [6, 1, 15, 9, 27, 6], '#e4a46a', 1.4);
      line(ctx, [33, -18, 43, -18], '#e4a46a', 1.4);
      shape(ctx, 'M30 -34 L44 -36 L45 -29 L32 -27Z', '#e3aa65', ink, 1.4);
      shape(ctx, 'M31 -35 L29 -41 L6 -43 Q0 -44 3 -48 L24 -47 Q27 -52 31 -49 L43 -43 L43 -35Z', '#e9b77d', ink, 1.6);
      line(ctx, [8, -45, 25, -44], '#b6784f', 1);
    } else if (near) {
      ctx.translate(12, -92);
      ctx.rotate(mode === 'foiled' ? 0.75 : -0.08 + stride * 0.17);
      shape(ctx, 'M-5 -3 C10 -10 18 4 26 0 L36 -8 L45 2 C30 19 13 20 0 10Z', '#b54331');
      shape(ctx, 'M1 7 Q20 16 39 0 L43 2 Q26 20 11 15Z', '#8f3b30', null);
      line(ctx, [6, -1, 14, 5, 25, 6], '#e4a46a', 1.4);
      line(ctx, [27, -1, 34, 7], '#e4a46a', 1.5);
      shape(ctx, 'M34 -10 L40 -15 L49 -2 L43 3Z', '#e3aa65', ink, 1.5);
      shape(ctx, 'M39 -15 L39 -22 Q41 -27 44 -24 L45 -17 L50 -22 Q54 -24 55 -20 L50 -15 L55 -17 Q60 -18 59 -14 L53 -10 L58 -11 Q63 -10 59 -6 L50 0 Q45 2 43 -4Z', '#e9b77d', ink, 1.7);
      line(ctx, [47, -14, 51, -11], '#b6784f', 1.3);
      line(ctx, [48, -8, 53, -7], '#b6784f', 1.1);
    } else {
      ctx.translate(-22, -91);
      ctx.rotate(mode === 'foiled' ? -0.35 : -stride * 0.35);
      shape(ctx, 'M0 -5 C-14 -6 -23 4 -23 17 L-12 23 Q-9 12 3 10Z', '#ac4633');
      shape(ctx, 'M-21 8 L-12 14 L-14 21 L-23 17Z', '#e2a56a', ink, 1.4);
      line(ctx, [-14, 0, -10, 6], '#e4a46a', 1.5);
      shape(ctx, 'M-23 17 Q-34 20 -32 27 Q-32 32 -27 29 Q-26 34 -21 30 Q-15 33 -13 27 L-14 22Z', '#dca16a', ink, 1.7);
      line(ctx, [-26, 24, -23, 28], '#a96b43', 1);
      line(ctx, [-21, 23, -19, 28], '#a96b43', 1);
    }
    ctx.restore();
  }

  function farmer(ctx, x, feetY, scale = 1, pose = {}) {
    const time = pose.time || 0;
    const mode = pose.mode || 'run';
    const stride = mode === 'run' ? Math.sin(time * 12) : 0;
    ctx.save();
    ctx.translate(x, feetY);
    ctx.scale(scale, scale * (pose.dodge === 'duck' ? 0.7 : 1));
    if (pose.dodge === 'jump') ctx.translate(0, -18);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    line(ctx, [-20, -47, -25 + stride * 20, -24, -38 + stride * 17, -9], ink, 17);
    line(ctx, [-20, -47, -25 + stride * 20, -24, -38 + stride * 17, -9], '#37645b', 11);
    line(ctx, [2, -45, 12 - stride * 20, -24, 25 - stride * 19, -7], ink, 18);
    line(ctx, [2, -45, 12 - stride * 20, -24, 25 - stride * 19, -7], '#47776a', 12);
    shape(ctx, `M${-47 + stride * 17} -13 L${-34 + stride * 17} -13 L${-24 + stride * 17} -4 Q${-20 + stride * 17} 1 ${-28 + stride * 17} 1 L${-49 + stride * 17} 1Z`, '#563f30');
    shape(ctx, `M${19 - stride * 19} -13 L${31 - stride * 19} -13 L${43 - stride * 19} -4 Q${47 - stride * 19} 1 ${39 - stride * 19} 1 L${18 - stride * 19} 1Z`, '#563f30');
    ctx.translate(0, -Math.abs(stride) * 3);
    if (mode === 'search') {
      ctx.translate(5, -1);
      ctx.rotate(0.1 + Math.sin(time * 1.5) * 0.015);
    }

    // Sleeves pivot at each shoulder, with separate cuffs and open fingers.
    farmerArm(ctx, false, stride, mode);
    shape(ctx, 'M-26 -98 C-7 -111 14 -103 21 -87 L19 -47 C6 -36 -22 -37 -34 -49 L-35 -78Z', '#b54331');
    line(ctx, [-30, -86, 17, -86], '#e1a464', 2);
    line(ctx, [-32, -73, 18, -73], '#e1a464', 2);
    line(ctx, [-19, -99, -19, -50], '#e1a464', 2);
    line(ctx, [-5, -102, -5, -48], '#e1a464', 2);
    line(ctx, [9, -98, 9, -48], '#e1a464', 2);
    shape(ctx, 'M-28 -97 L-20 -100 L-15 -75 L3 -77 L6 -101 L13 -98 L11 -73 L19 -65 L18 -44 Q-6 -34 -31 -45 L-31 -65 L-24 -72Z', '#447368');
    shape(ctx, 'M-27 -62 L-21 -67 L-17 -51 Q-1 -42 17 -48 L17 -43 Q-10 -35 -30 -45Z', '#31574f', null);
    line(ctx, [-27, -61, -27, -48, -17, -44], '#87a28a', 1.3);
    line(ctx, [-2, -42, -2, -36], '#c0b688', 1.2);
    shape(ctx, 'M-17 -65 L5 -65 L5 -52 Q-6 -46 -17 -53Z', '#376258', '#203b37', 1.5);
    line(ctx, [-14, -61, -14, -55, -6, -52, 2, -55], '#8eaa8b', 1);
    shape(ctx, 'M-25 -53 L-19 -54 L-17 -47 L-24 -46Z', '#b9975b', ink, 1);
    line(ctx, [-24, -51, -19, -49], '#f1d19a', 1);
    ellipse(ctx, -20, -74, 2.3, 2.3, gold);
    ellipse(ctx, 9, -75, 2.3, 2.3, gold);

    if (mode !== 'search') farmerArm(ctx, true, stride, mode);

    shape(ctx, 'M-4 -121 L14 -125 L19 -103 Q8 -95 -1 -104Z', '#d69561');
    shape(ctx, 'M-11 -133 C-8 -150 15 -153 26 -140 L28 -127 L36 -122 Q38 -116 27 -114 C23 -102 7 -102 -1 -109 L-8 -119Z', '#e9b77d');
    shape(ctx, 'M-10 -132 Q-3 -140 0 -138 L1 -120 Q5 -109 15 -107 L8 -104 Q-4 -106 -7 -119Z', '#cf8c5d', null);
    ellipse(ctx, -9, -124, 5.5, 7, '#d79663');
    ellipse(ctx, 20, -129, 7.2, 7.4, cream, -0.1);
    const pupilX = mode === 'search' ? 20 + Math.sin(time * 1.8) * 3 : mode === 'foiled' ? 17.5 : 23;
    ellipse(ctx, pupilX, -128, 2.8, mode === 'foiled' ? 3.8 : 4.8, ink);
    ellipse(ctx, pupilX + 1, -130, 0.9, 1.3, '#ffffff');
    line(ctx, mode === 'foiled' ? [15, -139, 23, -142, 27, -139] : [15, -138, 27, -134], ink, 2.5);
    shape(ctx, 'M0 -114 C5 -122 13 -120 17 -116 C22 -123 29 -121 33 -116 Q27 -108 18 -113 Q8 -106 0 -114Z', '#f0d9ac', ink, 1.5);
    line(ctx, [5, -115, 11, -114], '#bfac87', 1);
    line(ctx, [23, -116, 28, -116], '#bfac87', 1);
    if (mode === 'caught') {
      shape(ctx, 'M9 -108 Q18 -103 26 -110 Q24 -100 15 -101Z', '#563e32', ink, 1.2);
      shape(ctx, 'M12 -107 L23 -108 L21 -105 L14 -105Z', cream, null);
    } else if (mode === 'foiled' || mode === 'search') {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.stroke(new Path2D('M9 -104 Q17 -113 25 -105'));
    } else {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.stroke(new Path2D('M10 -107 Q17 -103 24 -109'));
    }
    ellipse(ctx, 5, -122, 4, 2.3, '#d58b61', -0.3);
    line(ctx, [29, -123, 32, -122], '#f5c991', 1.4);
    shape(ctx, 'M-13 -132 L-19 -142 L-8 -146 L-2 -131 L-2 -120 L-8 -119Z', '#e8dac2', ink, 1.5);
    line(ctx, [-13, -133, -8, -130], '#a9a48b', 1);
    line(ctx, [-11, -127, -6, -125], '#a9a48b', 1);

    ctx.save();
    if (mode === 'foiled') {
      ctx.translate(-7, -17 + Math.sin(time * 3) * 5);
      ctx.rotate(-0.2);
    }
    shape(ctx, 'M-18 -150 L-14 -166 Q4 -175 22 -161 L23 -148Z', '#d9a755');
    shape(ctx, 'M-11 -164 Q0 -168 9 -164 L15 -152 L-12 -151Z', '#edc678', null);
    shape(ctx, 'M-18 -153 Q3 -160 23 -152 L24 -144 L-18 -143Z', '#884c31');
    shape(ctx, 'M-33 -148 Q0 -158 36 -147 Q42 -144 30 -139 Q1 -138 -31 -141 Q-40 -142 -33 -148Z', '#e7bb6c');
    line(ctx, [-26, -145, 28, -143], '#b17d40', 1.5);
    for (let i = 0; i < 5; i++) line(ctx, [-10 + i * 6, -163, -9 + i * 6, -157], '#b98442', 0.9);
    line(ctx, [-21, -145, -13, -146], '#f7d795', 1);
    line(ctx, [2, -146, 13, -145], '#f7d795', 1);
    ctx.restore();
    if (mode === 'search') farmerArm(ctx, true, stride, mode);
    ctx.restore();
  }

  return { turkey, farmer };
})();
