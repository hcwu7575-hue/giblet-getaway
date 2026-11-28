/* Original farm and kitchen silhouettes share the characters' printed palette. */
const Hazards = (() => {
  const ink = '#203b37';
  const cream = '#fff1c6';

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

  function oval(ctx, x, y, rx, ry, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function oven(ctx, time) {
    shape(ctx, 'M-39 -72 L39 -72 L39 -8 Q0 0 -39 -8Z', '#c4d2b4');
    shape(ctx, 'M29 -65 L38 -65 L38 -9 L29 -6Z', '#8ba58f', null);
    shape(ctx, 'M-37 -61 L-34 -61 L-34 -12 L-37 -13Z', '#eef0cc', null);
    shape(ctx, 'M-42 -79 L42 -79 L42 -64 L-42 -64Z', cream);
    shape(ctx, 'M-33 -58 L33 -58 L33 -15 L-33 -15Z', '#35504a');
    shape(ctx, 'M-26 -52 L26 -52 L26 -23 L-26 -23Z', '#a65332', ink, 1.5);
    shape(ctx, 'M-24 -50 L-11 -50 L-24 -33Z', '#b47a4a', null);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-25, -51, 50, 28);
    ctx.clip();
    for (let i = 0; i < 4; i++) {
      const flame = Math.sin(time * 7 + i * 2) * 4;
      ctx.save();
      ctx.translate(-18 + i * 12, -25);
      shape(ctx, `M-7 4 Q-12 -4 -3 -12 Q-5 ${-20 + flame} 3 -25 Q1 -11 8 -8 Q14 2 5 6Z`, '#e9a83e', null);
      shape(ctx, 'M-3 3 Q-6 -2 1 -10 Q0 -3 5 0 L4 4Z', '#ffe3a0', null);
      ctx.restore();
    }
    ctx.restore();
    shape(ctx, 'M-20 -61 L20 -61 L20 -56 L-20 -56Z', '#e6b065', ink, 1.5);
    shape(ctx, 'M-18 -61 L17 -61 L16 -59 L-18 -59Z', '#ffdda0', null);
    for (const x of [-35, 35]) {
      oval(ctx, x, -53, 1.2, 1.2, '#e7dbac');
      oval(ctx, x, -19, 1.2, 1.2, '#e7dbac');
    }
    for (let i = -1; i <= 1; i++) {
      oval(ctx, i * 23, -71, 4, 4, '#b54331');
      oval(ctx, i * 23 - 1, -72, 1, 1, cream);
    }
    shape(ctx, 'M-30 -82 Q-24 -88 -16 -82 L-16 -79 L-30 -79Z', '#41635a');
    shape(ctx, 'M12 -82 Q22 -89 31 -82 L31 -79 L12 -79Z', '#41635a');
    shape(ctx, 'M-33 -7 L-23 -7 L-25 0 L-34 0Z', ink);
    shape(ctx, 'M23 -7 L33 -7 L34 0 L25 0Z', ink);
    // Small heat curls advertise a hot obstacle before the collision.
    ctx.strokeStyle = '#ad5832';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      const drift = Math.sin(time * 3 + i) * 3;
      const curl = new Path2D(`M${i * 19} -91 Q${i * 19 - 8 + drift} -98 ${i * 19} -104 Q${i * 19 + 7 + drift} -110 ${i * 19} -116`);
      ctx.stroke(curl);
    }
  }

  function knife(ctx, time) {
    ctx.save();
    ctx.translate(0, Math.sin(time * 3) * 2);
    shape(ctx, 'M-68 0 Q-60 -23 -39 -32 Q-12 -36 18 -35 L18 -11 Q-28 -7 -68 0Z', '#b6cbbd');
    shape(ctx, 'M-65 -2 Q-46 -14 -29 -18 L17 -26 L17 -33 Q-13 -34 -38 -30 Q-53 -21 -65 -2Z', '#dde3c8', null);
    shape(ctx, 'M-67 0 Q-28 -13 18 -17 L18 -11 Q-28 -7 -67 0Z', '#fff7d8', null);
    shape(ctx, 'M-43 -26 L-14 -31 L-30 -23 L-54 -11Z', '#f8f3d3', null);
    shape(ctx, 'M18 -39 L25 -39 L25 -8 L18 -8Z', '#e8b65d');
    shape(ctx, 'M25 -36 Q43 -32 64 -35 L65 -13 Q43 -16 25 -12Z', '#a35035');
    for (const x of [35, 54]) oval(ctx, x, -24, 2.2, 2.2, '#efd391');
    ctx.strokeStyle = '#738d80';
    ctx.lineWidth = 1.2;
    ctx.stroke(new Path2D('M-28 -24 L-23 -20 M-16 -26 L-11 -22 M-4 -27 L1 -23 M7 -28 L12 -24'));
    ctx.strokeStyle = '#f4d190';
    ctx.stroke(new Path2D('M30 -33 Q45 -29 60 -32'));
    ctx.restore();
  }

  function hay(ctx) {
    shape(ctx, 'M-41 -48 Q-38 -55 -26 -54 L29 -54 Q39 -53 41 -42 L41 -9 Q40 -2 31 -2 L-33 -2 Q-42 -4 -41 -14Z', '#ddb354');
    shape(ctx, 'M-37 -48 Q0 -56 34 -48 L36 -40 Q-2 -47 -38 -39Z', '#edc56a', null);
    shape(ctx, 'M31 -51 Q40 -51 40 -41 L40 -9 L32 -3 L29 -3Z', '#be8b40', null);
    ctx.save();
    ctx.strokeStyle = '#b17b37';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 10; i++) {
      const x = -35 + i * 7;
      ctx.stroke(new Path2D(`M${x} -47 L${x + 3} -35 M${x - 1} -30 L${x + 2} -18 M${x + 1} -13 L${x + 2} -7`));
    }
    ctx.restore();
    shape(ctx, 'M-25 -54 L-19 -54 L-19 -2 L-25 -2Z', '#79563b', ink, 1);
    shape(ctx, 'M19 -54 L25 -54 L25 -2 L19 -2Z', '#79563b', ink, 1);
  }

  function corn(ctx, time) {
    ctx.save();
    ctx.rotate(-0.24 + Math.sin(time * 3) * 0.08);
    shape(ctx, 'M-4 19 C-17 11 -19 -1 -17 -10 Q-8 -4 -4 6 C-7 -11 -5 -20 2 -23 C11 -17 12 -4 7 9 Q15 -5 20 -6 C19 8 11 18 -4 19Z', '#7c8e43');
    shape(ctx, 'M-6 11 L-8 -8 Q-7 -23 1 -24 Q10 -20 9 -8 L6 11Z', '#edb848', ink, 1.8);
    shape(ctx, 'M-3 -18 Q0 -23 3 -18 L3 8 L0 11Z', '#f8d47a', null);
    ctx.strokeStyle = '#ad7836';
    ctx.lineWidth = 1;
    ctx.stroke(new Path2D('M-1 -21 L-1 9 M4 -19 L4 8 M-7 -12 L8 -12 M-7 -6 L9 -6 M-6 0 L8 0 M-5 6 L7 6'));
    shape(ctx, 'M-4 19 C-10 8 -9 3 -12 -4 Q0 2 3 14 Q10 6 15 1 C15 14 8 21 -4 19Z', '#6f8541', ink, 1.6);
    ctx.restore();
  }

  function pumpkin(ctx, time) {
    ctx.save();
    ctx.rotate(Math.sin(time * 3) * 0.05);
    shape(ctx, 'M-2 -14 Q-5 -22 1 -25 L7 -24 Q2 -20 4 -13Z', '#596f3e');
    shape(ctx, 'M0 -14 C-17 -25 -28 -6 -20 9 C-16 20 -8 22 0 18 C10 23 21 15 23 4 C27 -14 13 -23 0 -14Z', '#da7438');
    shape(ctx, 'M14 -15 Q29 -7 20 11 Q13 22 2 17 Q16 14 17 1Z', '#b75431', null);
    shape(ctx, 'M0 -14 C-14 -14 -15 13 0 18 C13 15 15 -11 0 -14Z', '#eea047', '#ad5832', 1.5);
    shape(ctx, 'M-17 -7 Q-15 -13 -11 -12 L-13 1 Q-16 5 -18 1Z', '#f5b35a', null);
    shape(ctx, 'M-3 -10 Q1 -15 4 -10 L3 -5 L-2 -4Z', '#ffd383', null);
    shape(ctx, 'M-3 -4 L4 -6 L3 1 L8 2 L-2 12 L0 4 L-6 3Z', cream, ink, 1.2);
    ctx.restore();
  }

  function maizeStalk(ctx, x, height, sway, index, front) {
    ctx.save();
    ctx.translate(x, 0);
    const stem = new Path2D(`M0 1 Q${sway * 0.2} ${-height * 0.5} ${sway} ${-height}`);
    ctx.strokeStyle = front ? '#bfa259' : '#c2a465';
    ctx.lineWidth = front ? 3 : 2.5;
    ctx.stroke(stem);
    const leafColor = front ? ['#8d954c', '#778646', '#a5a25c'][index % 3] : ['#b4ac6b', '#94a069', '#a6a568'][index % 3];
    for (let leaf = 0; leaf < 4; leaf++) {
      const direction = (leaf + index) % 2 ? 1 : -1;
      const leafY = -height * (0.24 + leaf * 0.15);
      const leafX = sway * (0.24 + leaf * 0.15);
      const reach = direction * (front ? 28 : 22);
      shape(ctx, `M${leafX} ${leafY} Q${leafX + reach * 0.5} ${leafY - 19} ${leafX + reach} ${leafY - 12} Q${leafX + reach * 0.55} ${leafY - 8} ${leafX} ${leafY + 8}Z`, leafColor, front ? '#526c43' : '#77875a', 1.2);
      ctx.strokeStyle = front ? '#c2bd77' : '#d0c18a';
      ctx.lineWidth = 0.9;
      ctx.stroke(new Path2D(`M${leafX} ${leafY + 3} Q${leafX + reach * 0.45} ${leafY - 9} ${leafX + reach * 0.85} ${leafY - 12}`));
    }
    if (!front) {
      ctx.strokeStyle = '#a77f44';
      ctx.lineWidth = 1.4;
      ctx.stroke(new Path2D(`M${sway} ${-height + 4} L${sway - 1} ${-height - 7} M${sway} ${-height + 1} L${sway - 8} ${-height - 5} M${sway} ${-height + 4} L${sway + 7} ${-height - 3} M${sway} ${-height + 7} L${sway - 10} ${-height + 1} M${sway} ${-height + 8} L${sway + 9} ${-height + 2}`));
      if (index % 3 === 1) {
        ctx.save();
        ctx.translate(sway * 0.6 + 6, -height * 0.58);
        ctx.rotate(0.35);
        shape(ctx, 'M-4 12 Q-8 0 -4 -12 Q0 -20 4 -12 Q8 1 3 12Z', '#efd49a', '#9e9b5e', 1.1);
        ctx.strokeStyle = '#c0a45f';
        ctx.lineWidth = 0.8;
        ctx.stroke(new Path2D('M0 -12 L0 11 M-5 -5 L5 -5 M-5 0 L5 0 M-5 5 L5 5'));
        shape(ctx, 'M-4 13 Q-12 3 -9 -3 Q-2 1 0 10 Q5 5 9 1 Q7 12 -4 13Z', '#8e995a', '#6f8050', 1);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // x is the left edge of a shelter span. Both passes stay inside that span.
  function cornCover(ctx, x, ground, width, time = 0, front = false) {
    if (width <= 0) return;
    ctx.save();
    ctx.translate(x, ground);
    ctx.beginPath();
    ctx.rect(0, -103, width, 110);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const spacing = front ? 19 : 28;
    const count = Math.ceil(width / spacing) + 1;
    for (let i = 0; i <= count; i++) {
      const stalkX = i * spacing + Math.sin(i * 4.7) * 6;
      const height = front ? 48 + ((i * 17) % 13) : 78 + ((i * 11) % 14);
      const sway = Math.sin(time * 1.6 + i * 0.7) * 3.5;
      maizeStalk(ctx, stalkX, height, sway, i, front);
    }
    if (front) {
      shape(ctx, `M0 -15 Q${width * 0.2} -22 ${width * 0.4} -13 Q${width * 0.7} -21 ${width} -14 L${width} 4 L0 4Z`, '#798547', null);
      ctx.strokeStyle = '#b5ad64';
      ctx.lineWidth = 1.2;
      for (let i = 4; i < width; i += 11) {
        ctx.stroke(new Path2D(`M${i} 1 L${i - 3} -9 M${i} 1 L${i + 5} -12`));
      }
      // A chalk quill on a wooden sign distinguishes refuge from a bale hazard.
      ctx.save();
      ctx.translate(Math.max(16, width - 30), -27);
      ctx.rotate(-0.08);
      shape(ctx, 'M-3 0 L3 0 L3 30 L-3 30Z', '#8a7546', '#536346', 1.3);
      shape(ctx, 'M-16 -19 L15 -19 L18 -15 L16 4 L-16 4 L-18 0Z', '#55765b', '#304e41', 1.7);
      shape(ctx, 'M-12 -16 L11 -16 L12 -14 L-12 -14Z', '#779275', null);
      shape(ctx, 'M-8 -1 Q-7 -15 6 -15 Q10 -6 -5 0 L-9 4 L-10 3Z', '#f7efd2', null);
      ctx.strokeStyle = '#55765b';
      ctx.lineWidth = 1;
      ctx.stroke(new Path2D('M-7 0 L4 -12 M-2 -6 L-2 -12 M0 -8 L5 -8'));
      ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, kind, x, y, time = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    switch (kind) {
      case 'oven': oven(ctx, time); break;
      case 'knife': knife(ctx, time); break;
      case 'hay': hay(ctx); break;
      case 'corn': corn(ctx, time); break;
      case 'pumpkin': pumpkin(ctx, time); break;
    }
    ctx.restore();
  }

  return { draw, cornCover };
})();
