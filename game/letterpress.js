// Hand-cut sign lettering. Each glyph is a little wood block in a 50 × 70 grid.
const Letterpress = (() => {
  const blocks = {
    A: [51, 'M0 70L14 0H36L51 70H33L31 56H19L17 70ZM22 42H29L25 16Z'],
    B: [48, 'M1 0H36L46 9V28L39 34L48 42V60L37 70H1ZM18 13V29H27L30 26V16L27 13ZM18 41V57H28L31 54V44L28 41Z'],
    C: [48, 'M11 0H38L47 9V23H30V16L27 13H21L17 17V53L21 57H27L30 54V47H47V61L38 70H11L0 59V11Z'],
    D: [49, 'M1 0H34L48 14V56L34 70H1ZM18 14V56H26L31 51V19L26 14Z'],
    E: [43, 'M1 0H42V15H18V28H38V42H18V55H43V70H1Z'],
    G: [50, 'M12 0H39L49 10V23H32V17L29 14H21L17 18V52L21 56H29L32 53V43H24V31H49V61L39 70H12L0 58V12Z'],
    H: [50, 'M1 0H19V27H32V0H49V70H32V42H19V70H1Z'],
    I: [31, 'M0 0H31V13H24V57H31V70H0V57H7V13H0Z'],
    L: [43, 'M1 0H20V54H42V70H1Z'],
    P: [48, 'M1 0H36L47 11V36L37 46H18V70H1ZM18 14V32H27L30 29V17L27 14Z'],
    S: [47, 'M11 0H36L46 10V22H30V16L27 13H20L17 16V23L20 26L37 31L47 40V60L37 70H11L0 59V47H17V54L20 57H28L31 54V46L28 43L11 38L1 29V10Z'],
    T: [47, 'M0 0H47V16H33V70H14V16H0Z'],
    U: [50, 'M1 0H19V53L22 57H28L32 53V0H49V59L38 70H12L1 59Z'],
    W: [68, 'M0 0H17L21 46L27 12H41L47 46L51 0H68L58 70H40L34 40L28 70H10Z'],
    Y: [52, 'M0 0H19L26 25L34 0H52L35 43V70H17V43Z'],
    '!': [21, 'M1 0H20L17 46H5ZM3 53H18V70H3Z'],
  };
  const blocksByLetter = new Map(Object.entries(blocks).map(([letter, [width, path]]) =>
    [letter, { width, path: new Path2D(path) }]));

  function measure(word) {
    return Array.from(word).reduce((sum, ch) => sum + blocksByLetter.get(ch).width + 4, -4);
  }

  function inkWord(ctx, word, color) {
    ctx.save();
    ctx.fillStyle = color;
    for (const letter of word) {
      const block = blocksByLetter.get(letter);
      ctx.fill(block.path, 'evenodd');
      ctx.translate(block.width + 4, 0);
    }
    ctx.restore();
  }

  function headline(ctx, word, x, y, width, height, face, extrusion) {
    const scaleX = (width - 10) / measure(word);
    ctx.save();
    ctx.translate(x + 6, y);
    ctx.transform(scaleX, 0, -0.075 * height / 70, height / 70, 0, 0);
    ctx.save();
    ctx.translate(3.5, 4.2);
    inkWord(ctx, word, extrusion);
    ctx.restore();
    inkWord(ctx, word, face);
    ctx.restore();
  }

  function quill(ctx, x, y, size, fill, vein) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    const feather = new Path2D('M2 20Q0 11 9 5Q16 1 23 2Q22 9 18 13L14 13L15 15Q10 20 4 19L1 23L0 22Z');
    ctx.fillStyle = fill;
    ctx.fill(feather);
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = vein;
    ctx.stroke(new Path2D('M3 20Q9 12 19 6M8 14L8 10M12 11L16 11'));
    ctx.restore();
  }

  function canvasFor(canvas, width, height) {
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    return ctx;
  }

  function title(canvas) {
    const ctx = canvasFor(canvas, 449, 176);
    headline(ctx, 'GIBLET', 0, 2, 356, 77, '#193e37', '#d7a455');
    headline(ctx, 'GETAWAY', 0, 86, 445, 81, '#b8492e', '#643e31');
    ctx.save();
    ctx.translate(368, 10);
    ctx.rotate(-0.09);
    quill(ctx, 0, 4, 56, '#c38a3e', '#f8dfa1');
    ctx.strokeStyle = '#925f34';
    ctx.lineWidth = 2;
    ctx.stroke(new Path2D('M4 44L-6 51M18 49L6 55M28 49L24 54'));
    ctx.restore();
  }

  function result(canvas, won) {
    const ctx = canvasFor(canvas, 454, 88);
    headline(ctx, won ? 'ESCAPED!' : 'CAUGHT!', 1, 2, 449, 78,
      won ? '#1e5946' : '#a7372e', won ? '#d1a14f' : '#d79c51');
  }
  return { title, result, quill };
})();
