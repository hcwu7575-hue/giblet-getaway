/* Foreground storytelling uses the same articulated cast as the live runner. */
const StoryScenes = (() => {
  const ink = '#203b37';
  const cream = '#fff1c6';
  const gold = '#e9a83e';

  function shape(ctx, path, fill, outline = ink, width = 2.5) {
    const geometry = new Path2D(path);
    ctx.fillStyle = fill;
    ctx.fill(geometry);
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = width;
      ctx.stroke(geometry);
    }
  }

  function line(ctx, points, color, width = 2) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function shadow(ctx, x, y, width) {
    ellipse(ctx, x, y, width, 10, '#c59652');
    ellipse(ctx, x, y - 1, width * 0.62, 5, '#b58b4d');
  }

  function looseFeather(ctx, x, y, angle, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    shape(ctx, 'M-22 0 C-11 -15 15 -18 24 -5 C25 7 -3 15 -22 0Z', color, ink, 1.5);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -1, 24, 9, -0.1, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = cream;
    ctx.fillRect(14, -18, 6, 40);
    ctx.restore();
    line(ctx, [[-29, 2], [18, -3]], '#805134', 1.5);
    line(ctx, [[-8, 0], [-2, -7]], '#805134', 1);
    line(ctx, [[0, -1], [7, 5]], '#805134', 1);
    ctx.restore();
  }

  function countySign(ctx) {
    ctx.save();
    ctx.translate(1119, 567);
    ctx.rotate(-0.058);
    shape(ctx, 'M-10 8 L7 5 L12 66 L-5 69Z', '#7d6445');
    line(ctx, [[-3, 17], [0, 61]], '#c09a60', 2);
    shape(ctx, 'M-137 -26 L98 -26 L137 0 L104 29 L-133 25 L-138 11 L-131 2Z', '#326254', ink, 3);
    shape(ctx, 'M-137 -26 L98 -26 L137 0 L131 5 L97 -18 L-133 -18Z', '#6c8560', null);
    line(ctx, [[-125, 19], [98, 22], [124, 2]], '#163e37', 3);
    line(ctx, [[-120, -11], [-75, -11]], '#5d7c5b', 1.5);
    line(ctx, [[-53, 13], [9, 13]], '#5d7c5b', 1.2);
    ellipse(ctx, -119, -1, 3, 3, '#d3ad67');
    ellipse(ctx, 91, -2, 3, 3, '#d3ad67');
    ctx.textAlign = 'center';
    ctx.fillStyle = cream;
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText('COUNTY LINE', -17, 5);
    line(ctx, [[76, -3], [107, -3], [99, -10]], cream, 3);
    line(ctx, [[107, -3], [99, 4]], cream, 3);
    ctx.restore();
  }

  function title(ctx, time) {
    shadow(ctx, 666, 551, 52);
    shadow(ctx, 929, 558, 104);
    Cast.farmer(ctx, 664, 548, 1.08, { mode: 'run', time: time + 0.23 });
    // Large negative space under the tucked feet makes the jump read instantly.
    ctx.save();
    ctx.translate(923, 524 + Math.sin(time * 2) * 3);
    ctx.rotate(-0.055);
    Cast.turkey(ctx, 0, 0, 2.28, { mode: 'jump', time });
    ctx.restore();
    looseFeather(ctx, 746, 381, -0.45 + Math.sin(time) * 0.12, 0.67, '#d78b3b');
    looseFeather(ctx, 723, 441, 0.6 + Math.sin(time + 1) * 0.12, 0.4, '#bc6134');
    looseFeather(ctx, 793, 486, -0.1 + Math.sin(time + 2) * 0.12, 0.48, '#e3aa49');
    line(ctx, [[746, 515], [793, 515]], '#a37945', 3);
    line(ctx, [[764, 527], [812, 527]], '#a37945', 2);
    line(ctx, [[790, 538], [841, 538]], '#c69a52', 2);
    line(ctx, [[713, 402], [686, 405]], '#b58b4d', 2);
    line(ctx, [[704, 413], [680, 416]], '#b58b4d', 1.5);
    // Dust is rendered as carved crescent shapes, keeping the road readable.
    shape(ctx, 'M575 553 Q558 536 574 529 Q586 525 592 535 Q582 532 581 539 Q583 546 596 550Z', '#e7b466', null);
    shape(ctx, 'M615 563 Q600 548 609 541 Q616 537 622 543 Q614 542 615 549 Q618 555 634 558Z', '#e7b466', null);
    countySign(ctx);
  }

  function hamperBack(ctx) {
    ellipse(ctx, 933, 449, 155, 35, '#745134');
    ellipse(ctx, 933, 444, 151, 29, '#ca9958');
    ellipse(ctx, 933, 442, 137, 21, '#574735');
    // Cloth is visible only between the neck and the curved wicker rim.
    shape(ctx, 'M803 439 Q841 423 870 439 L894 463 L836 479 L798 457Z', '#e9d7a6', '#b98951', 2);
    line(ctx, [[811, 440], [839, 466]], '#b8543c', 3);
    line(ctx, [[826, 435], [854, 460]], '#b8543c', 3);
    line(ctx, [[815, 453], [850, 438]], '#b8543c', 3);
  }

  function hamperFront(ctx) {
    const basket = new Path2D('M780 444 Q928 480 1088 444 L1067 555 Q1062 579 1023 585 L847 585 Q808 579 803 555Z');
    ctx.fillStyle = '#ca9855';
    ctx.fill(basket);
    ctx.save();
    ctx.clip(basket);
    for (let strip = 0; strip < 18; strip++) {
      const x = 776 + strip * 19;
      shape(ctx, `M${x} 440 L${x + 11} 440 L${x + 21} 591 L${x + 12} 591Z`, strip % 2 ? '#d9ac6b' : '#b78346', null);
      line(ctx, [[x + 11, 443], [x + 22, 587]], '#a97840', 1);
    }
    for (let row = 0; row < 9; row++) {
      const y = 463 + row * 15;
      ctx.beginPath();
      ctx.moveTo(780, y - 9);
      ctx.quadraticCurveTo(932, y + 18, 1090, y - 9);
      ctx.strokeStyle = row % 2 ? '#f0c783' : '#946b3f';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(780, y - 4);
      ctx.quadraticCurveTo(932, y + 23, 1090, y - 4);
      ctx.strokeStyle = '#ba8a4e';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#644c33';
    ctx.lineWidth = 4;
    ctx.stroke(basket);
    ctx.beginPath();
    ctx.moveTo(780, 444);
    ctx.quadraticCurveTo(929, 480, 1088, 444);
    ctx.strokeStyle = '#f0c581';
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(782, 449);
    ctx.quadraticCurveTo(929, 484, 1086, 449);
    ctx.strokeStyle = '#8c653b';
    ctx.lineWidth = 2;
    ctx.stroke();
    shape(ctx, 'M815 559 Q930 578 1075 556 L1070 570 Q935 591 822 572Z', '#b08044', '#87603a', 2);
    // A crooked paper parcel tag supplies the caught scene's gentle joke.
    ctx.save();
    ctx.translate(932, 519);
    ctx.rotate(-0.08);
    line(ctx, [[-23, -50], [-8, -29]], '#6c5638', 2);
    shape(ctx, 'M-79 -26 L65 -26 L80 -10 L80 30 L-79 30Z', cream, '#80613b', 2);
    ellipse(ctx, -65, -13, 3, 3, '#80613b');
    ctx.fillStyle = '#805339';
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('TABLE FOR ONE', 0, 3);
    ctx.font = '11px Georgia, serif';
    ctx.fillText('Giblet, reluctantly.', 0, 19);
    ctx.restore();
  }

  function hamperLid(ctx, time) {
    ctx.save();
    ctx.translate(1104, 405);
    ctx.rotate(-0.78 + Math.sin(time * 1.2) * 0.025);
    ctx.scale(1, 0.63);
    ellipse(ctx, 0, 0, 107, 60, '#a47440');
    ellipse(ctx, 0, -4, 103, 55, '#dab173');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -4, 97, 49, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let x = -95; x <= 95; x += 15) line(ctx, [[x, -63], [x + 12, 59]], '#ac7b43', 5);
    for (let y = -53; y <= 50; y += 12) line(ctx, [[-111, y], [111, y]], '#bd8b4f', 5);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, -4, 101, 54, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#674f34';
    ctx.lineWidth = 4;
    ctx.stroke();
    shape(ctx, 'M-21 -5 C-21 -31 21 -31 21 -5 L13 -5 C13 -20 -13 -20 -13 -5Z', '#825b35', '#674f34', 2);
    ctx.restore();
  }

  function caught(ctx, time) {
    shadow(ctx, 940, 593, 157);
    shadow(ctx, 1198, 556, 43);
    hamperBack(ctx);
    Cast.turkey(ctx, 932, 574, 2.12, { mode: 'caught', time: 0 });
    ctx.save();
    ctx.translate(1201, 552);
    ctx.scale(-1, 1);
    Cast.farmer(ctx, 0, 0, 1.2, { mode: 'caught', time });
    ctx.restore();
    hamperLid(ctx, time);
    hamperFront(ctx);
    looseFeather(ctx, 822, 333 + Math.sin(time) * 5, -0.4, 0.55, '#d28b3d');
    looseFeather(ctx, 771, 395 + Math.sin(time + 1) * 6, 0.65, 0.45, '#b96134');
    looseFeather(ctx, 1029, 284 + Math.sin(time + 2) * 4, 0.7, 0.48, '#e0a547');
    line(ctx, [[1074, 328], [1082, 316]], '#a96b43', 2);
    line(ctx, [[1086, 338], [1101, 332]], '#a96b43', 2);
    line(ctx, [[1088, 350], [1107, 352]], '#a96b43', 2);
  }

  function escaped(ctx, time) {
    shadow(ctx, 1012, 600, 103);
    shadow(ctx, 640, 553, 35);
    // Bell stays on the farm side of the gate. Giblet takes his first free step.
    Cast.farmer(ctx, 644, 548, 0.74, { mode: 'foiled', time });
    Cast.turkey(ctx, 1010, 587, 2.22, { mode: 'celebrate', time });
    looseFeather(ctx, 812, 421 + Math.sin(time) * 4, -0.55, 0.62, '#dda044');
    looseFeather(ctx, 953, 213 + Math.sin(time + 1) * 5, 0.65, 0.48, '#be6534');
    looseFeather(ctx, 1224, 470 + Math.sin(time + 2) * 4, -0.25, 0.58, '#e8ad47');
    for (let bit = 0; bit < 15; bit++) {
      const x = 695 + ((bit * 79) % 540);
      const y = 249 + ((bit * 53) % 245);
      // Keep the gate lettering and the hero's face clear of confetti.
      if ((x < 952 && y < 334) || (x > 1040 && x < 1185 && y > 320 && y < 420)) continue;
      ctx.save();
      ctx.translate(x, y + Math.sin(time * 1.5 + bit) * 5);
      ctx.rotate(bit * 0.7 + Math.sin(time + bit) * 0.2);
      ctx.fillStyle = [gold, '#b54331', cream, '#4c8471'][bit % 4];
      ctx.fillRect(-3, -7, 6, 14);
      ctx.restore();
    }
    // Scarf-coloured triumph strokes reinforce the lifted wing's action.
    line(ctx, [[857, 370], [840, 362]], '#b87a3e', 3);
    line(ctx, [[869, 354], [859, 337]], '#b87a3e', 3);
    line(ctx, [[887, 347], [887, 328]], '#b87a3e', 2);
  }

  function draw(ctx, mode, time = 0) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (mode === 'caught') caught(ctx, time);
    else if (mode === 'escaped') escaped(ctx, time);
    else title(ctx, time);
    ctx.restore();
  }

  return { draw };
})();
