/* Original autumn scenery, drawn in layered ink-like shapes for the runner. */
const County = (() => {
  const ink = '#26483f';
  const cream = '#fff0c5';
  const gold = '#df9d43';

  function polygon(ctx, points, color) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function stroke(ctx, points, color, width = 2) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function rectangle(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  function sky(ctx, time, scene, dusk) {
    rectangle(ctx, 0, 0, 1280, 550, dusk ? '#edbb97' : '#f4c183');
    rectangle(ctx, 0, 0, 1280, 124, dusk ? '#cb8c7c' : '#e8a56b');
    polygon(ctx, [[0, 124], [1280, 124], [1280, 201], [740, 171], [250, 195], [0, 169]], dusk ? '#dda28a' : '#eeb276');
    polygon(ctx, [[0, 220], [196, 226], [418, 204], [675, 217], [939, 201], [1280, 228], [1280, 247], [892, 229], [633, 241], [342, 229], [0, 247]], dusk ? '#e7af90' : '#f2bc7c');
    const sunX = scene === 'title' ? 1043 : 1016;
    ellipse(ctx, sunX, 204, 111, 111, dusk ? '#f6d5a8' : '#ffedb0');
    ellipse(ctx, sunX, 204, 96, 96, dusk ? '#ffe6bc' : '#fff1c6');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(sunX, 204, 96, 96, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let band = 0; band < 8; band++) {
      const sy = 136 + band * 20;
      stroke(ctx, [[sunX - 104, sy], [sunX + 104, sy]], dusk ? '#f7d9ad' : '#fae8b6', band % 3 === 0 ? 4 : 1.5);
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.42;
    stroke(ctx, [[sunX - 130, 212], [sunX - 164, 217]], cream, 2);
    stroke(ctx, [[sunX + 129, 167], [sunX + 161, 157]], cream, 2);
    stroke(ctx, [[sunX + 113, 107], [sunX + 134, 89]], cream, 2);
    ctx.restore();

    // Long, cut-paper cloud shapes carry the sunset across the whole scene.
    const drift = Math.sin(time * 0.035) * 14;
    ctx.save();
    ctx.translate(drift, 0);
    polygon(ctx, [[-50, 90], [205, 90], [177, 103], [310, 106], [278, 116], [67, 117], [99, 107], [-50, 105]], '#c56e48');
    polygon(ctx, [[385, 135], [651, 135], [615, 145], [772, 150], [734, 159], [503, 157], [538, 149], [360, 146]], '#d88450');
    polygon(ctx, [[720, 78], [1139, 78], [1098, 88], [1211, 94], [1170, 101], [844, 99], [884, 90], [699, 88]], '#cd784b');
    polygon(ctx, [[1075, 249], [1285, 249], [1285, 260], [1150, 260]], '#e7a465');
    stroke(ctx, [[32, 126], [230, 126]], '#f8d49a', 3);
    stroke(ctx, [[520, 169], [695, 169]], '#f8d49a', 3);
    stroke(ctx, [[737, 83], [1076, 83]], dusk ? '#bf7e73' : '#bd704c', 1.2);
    stroke(ctx, [[855, 94], [1157, 94]], dusk ? '#e2a28a' : '#e7a66f', 1.5);
    stroke(ctx, [[6, 95], [167, 95]], dusk ? '#b7766d' : '#b76747', 1.2);
    stroke(ctx, [[430, 141], [603, 141]], dusk ? '#ce8d7c' : '#c77b50', 1.5);
    ctx.restore();
    for (let bird = 0; bird < 5; bird++) {
      const bx = 760 + bird * 23 + Math.sin(time * 0.12) * 8;
      const by = 209 + Math.sin(bird * 2.7) * 16;
      stroke(ctx, [[bx - 6, by], [bx, by + 3], [bx + 6, by - 1]], '#a16c47', 1.8);
    }
  }

  function distantHills(ctx, scroll, dusk) {
    const offset = (scroll * 0.022) % 1280;
    for (let tile = -1; tile <= 1; tile++) {
      ctx.save();
      ctx.translate(tile * 1280 - offset, 0);
      // Each repeating ridge has matching endpoints, including its closing slope.
      polygon(ctx, [[0, 325], [33, 309], [67, 281], [96, 290], [148, 301], [195, 279], [226, 279], [248, 263], [291, 278], [330, 294], [383, 267], [404, 269], [440, 243], [487, 258], [560, 294], [621, 279], [650, 280], [680, 265], [729, 278], [792, 295], [857, 269], [878, 270], [909, 250], [961, 266], [1050, 293], [1117, 281], [1143, 285], [1169, 274], [1227, 305], [1280, 325], [1280, 460], [0, 460]], dusk ? '#9eab96' : '#a9ac85');
      polygon(ctx, [[440, 243], [450, 289], [487, 298], [521, 322], [560, 294], [487, 258]], dusk ? '#91a28f' : '#99a17a');
      polygon(ctx, [[248, 263], [241, 294], [263, 303], [291, 329], [330, 294]], dusk ? '#b0b298' : '#b7b58b');
      polygon(ctx, [[909, 250], [915, 284], [957, 299], [986, 318], [1050, 293], [961, 266]], dusk ? '#8e9f8d' : '#99a17a');
      polygon(ctx, [[0, 352], [60, 339], [112, 324], [158, 329], [204, 339], [270, 316], [298, 317], [323, 302], [378, 317], [450, 338], [530, 314], [554, 318], [582, 302], [646, 320], [717, 342], [775, 322], [808, 324], [833, 310], [895, 325], [971, 340], [1037, 320], [1067, 320], [1102, 305], [1190, 330], [1280, 352], [1280, 460], [0, 460]], dusk ? '#72968b' : '#789985');
      polygon(ctx, [[0, 369], [85, 357], [127, 358], [160, 345], [210, 357], [251, 373], [315, 354], [348, 355], [385, 341], [447, 357], [522, 368], [593, 352], [623, 354], [660, 340], [727, 356], [805, 370], [887, 351], [920, 353], [955, 341], [1034, 356], [1102, 369], [1187, 350], [1221, 353], [1240, 357], [1280, 369], [1280, 480], [0, 480]], dusk ? '#3d786f' : '#497e6c');
      // Small irregular stands break the ridge crest without obscuring the lane.
      for (let stand = 0; stand < 12; stand++) {
        const sx = 49 + stand * 107;
        const sy = 374 + Math.sin(stand * 1.9) * 8;
        polygon(ctx, [[sx - 8, sy], [sx - 3, sy - 9], [sx, sy - 5], [sx + 3, sy - 16], [sx + 8, sy - 6], [sx + 12, sy - 10], [sx + 18, sy], [sx + 24, sy - 6], [sx + 30, sy + 5]], dusk ? '#3d786f' : '#497e6c');
      }
      stroke(ctx, [[15, 366], [154, 345], [202, 361]], '#96ad81', 2);
      stroke(ctx, [[377, 340], [451, 354]], '#96ad81', 2);
      stroke(ctx, [[943, 342], [1018, 354]], '#96ad81', 2);
      stroke(ctx, [[382, 273], [420, 257]], dusk ? '#b1b59c' : '#c0ba8d', 1.2);
      stroke(ctx, [[875, 277], [905, 262]], dusk ? '#b1b59c' : '#c0ba8d', 1.2);
      ctx.restore();
    }
  }

  function harvestFields(ctx, scroll) {
    rectangle(ctx, 0, 392, 1280, 158, '#e7b55f');
    ctx.fillStyle = '#b8a65d';
    ctx.beginPath();
    ctx.moveTo(0, 390);
    ctx.bezierCurveTo(240, 352, 424, 412, 650, 390);
    ctx.bezierCurveTo(910, 359, 1080, 387, 1280, 370);
    ctx.lineTo(1280, 453);
    ctx.bezierCurveTo(790, 428, 430, 425, 0, 471);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ce994b';
    ctx.beginPath();
    ctx.moveTo(0, 431);
    ctx.bezierCurveTo(350, 365, 641, 434, 896, 407);
    ctx.bezierCurveTo(1100, 389, 1160, 398, 1280, 420);
    ctx.lineTo(1280, 472);
    ctx.bezierCurveTo(886, 445, 352, 444, 0, 514);
    ctx.closePath();
    ctx.fill();
    for (let row = 0; row < 5; row++) {
      ctx.beginPath();
      ctx.moveTo(-30, 447 + row * 15);
      ctx.bezierCurveTo(363, 390 + row * 12, 674, 447 + row * 10, 1310, 423 + row * 17);
      ctx.strokeStyle = row % 2 ? '#e2b460' : '#d4a14d';
      ctx.lineWidth = row % 2 ? 3 : 1.5;
      ctx.stroke();
    }
    // Short strokes follow the curving furrows, like a few engraved ink passes.
    for (let furrow = 0; furrow < 13; furrow++) {
      const fx = 20 + furrow * 109 - (scroll * 0.12) % 109;
      const fy = 430 + Math.sin(furrow * 0.7) * 7;
      stroke(ctx, [[fx, fy], [fx + 26, fy - 2]], '#e8bd72', 1.5);
      stroke(ctx, [[fx + 41, fy + 13], [fx + 71, fy + 11]], '#bd8c49', 1);
    }
    const offset = (scroll * 0.16) % 140;
    for (let x = -140; x < 1400; x += 140) {
      const px = x - offset;
      const py = 411 + Math.sin(x * 0.01) * 12;
      stroke(ctx, [[px, py + 15], [px + 1, py - 7]], '#9e9c56', 2);
      stroke(ctx, [[px, py + 6], [px - 9, py], [px, py + 10], [px + 10, py + 2]], '#9e9c56', 2);
    }
    ctx.fillStyle = '#f0c66f';
    ctx.beginPath();
    ctx.moveTo(0, 499);
    ctx.bezierCurveTo(330, 470, 760, 492, 1280, 469);
    ctx.lineTo(1280, 550);
    ctx.lineTo(0, 550);
    ctx.fill();
  }

  function barn(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // Silo and cupola sit behind the gambrel roof.
    rectangle(ctx, 69, -192, 48, 189, '#9c9e7c');
    ellipse(ctx, 93, -190, 24, 8, '#6d8171');
    polygon(ctx, [[69, -193], [73, -209], [93, -221], [113, -209], [117, -193]], '#517469');
    for (let line = -177; line < -10; line += 25) stroke(ctx, [[71, line], [115, line]], '#788d74', 2);
    rectangle(ctx, 88, -192, 5, 187, '#b5b38c');
    polygon(ctx, [[82, -125], [117, -104], [117, -2], [82, 0]], '#843e32');
    polygon(ctx, [[0, -209], [31, -195], [88, -159], [117, -104], [94, -121], [61, -177]], '#614737');
    stroke(ctx, [[95, -121], [117, -104], [117, -2]], '#d9aa70', 3);
    for (let plank = 0; plank < 4; plank++) stroke(ctx, [[88 + plank * 7, -112 + plank * 4], [88 + plank * 7, -5]], '#9d5940', 1.5);
    rectangle(ctx, -82, -125, 164, 125, '#a84435');
    polygon(ctx, [[0, -208], [-61, -176], [-94, -121], [94, -121], [61, -176]], '#8b3e34');
    polygon(ctx, [[0, -209], [61, -177], [95, -122], [80, -122], [51, -169], [0, -196], [-51, -169], [-80, -122], [-95, -122], [-61, -177]], '#493f37');
    stroke(ctx, [[-94, -122], [-61, -178], [0, -211], [61, -178], [94, -122]], cream, 4);
    stroke(ctx, [[-80, -129], [-54, -173], [0, -202], [54, -173], [80, -129]], '#a56547', 2);
    for (let shingle = 0; shingle < 5; shingle++) {
      const sx = 7 + shingle * 10;
      stroke(ctx, [[sx, -194 + shingle * 5.6], [sx + 5, -181 + shingle * 5.6]], '#78503a', 1);
    }
    for (let plank = -69; plank <= 70; plank += 13) stroke(ctx, [[plank, -118], [plank, -4]], '#c46446', 1.5);
    rectangle(ctx, -84, -125, 168, 7, '#efcf91');
    rectangle(ctx, -82, -8, 164, 8, '#e9b775');
    rectangle(ctx, -81, -119, 7, 119, '#e4ba82');
    rectangle(ctx, 74, -119, 7, 119, '#e4ba82');
    rectangle(ctx, -37, -83, 74, 82, '#653d31');
    stroke(ctx, [[-38, -1], [-38, -84], [38, -84], [38, -1]], '#f3d89e', 5);
    stroke(ctx, [[0, -82], [0, -2]], '#e7bc80', 3);
    stroke(ctx, [[-33, -77], [-3, -6], [-33, -6], [-3, -77]], '#d7aa72', 3);
    stroke(ctx, [[3, -77], [33, -6], [3, -6], [33, -77]], '#d7aa72', 3);
    rectangle(ctx, -16, -167, 32, 25, '#dfbf87');
    rectangle(ctx, -11, -163, 22, 17, '#365e51');
    stroke(ctx, [[0, -162], [0, -146]], '#d5b984', 2);
    rectangle(ctx, -13, -223, 26, 22, '#b45a3e');
    polygon(ctx, [[-20, -222], [0, -237], [20, -222]], '#4e5544');
    rectangle(ctx, -4, -217, 8, 11, '#e3c68d');
    stroke(ctx, [[0, -237], [0, -253], [17, -253]], '#5d634b', 2);
    polygon(ctx, [[17, -257], [23, -253], [17, -249]], '#5d634b');
    ctx.restore();
  }

  function windmill(ctx, x, y, time, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    stroke(ctx, [[-24, 0], [0, -139], [24, 0]], '#577363', 5);
    stroke(ctx, [[-16, -42], [16, -42], [-10, -80], [10, -80], [-4, -115], [4, -115]], '#577363', 2);
    ctx.save();
    ctx.translate(0, -147);
    ctx.rotate(time * 0.12);
    for (let blade = 0; blade < 8; blade++) {
      ctx.rotate(Math.PI / 4);
      polygon(ctx, [[4, -12], [10, -52], [-7, -57], [-4, -18]], '#e3d6a4');
      stroke(ctx, [[0, 0], [0, -48]], '#6c826b', 2);
    }
    ellipse(ctx, 0, 0, 8, 8, '#567766');
    ctx.restore();
    polygon(ctx, [[8, -147], [62, -157], [62, -137]], '#8c9a75');
    ctx.restore();
  }

  function autumnTree(ctx, x, y, scale, shade = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const leaf = shade ? '#b7643d' : '#c97a3c';
    const light = shade ? '#d68e46' : '#dfa34c';
    polygon(ctx, [[-10, 0], [-6, -113], [3, -113], [9, 0]], '#5a6c4d');
    stroke(ctx, [[0, -39], [-32, -88]], '#5a6c4d', 6);
    stroke(ctx, [[0, -58], [31, -105]], '#5a6c4d', 5);
    polygon(ctx, [[-58, -70], [-70, -94], [-51, -107], [-60, -126], [-34, -138], [-25, -161], [-4, -155], [12, -175], [34, -150], [53, -149], [54, -125], [72, -107], [57, -83], [63, -64], [32, -55], [8, -63], [-19, -52], [-35, -67]], leaf);
    polygon(ctx, [[-59, -113], [-34, -138], [-25, -161], [-4, -155], [12, -175], [34, -150], [53, -149], [29, -126], [36, -104], [9, -112], [-13, -92], [-28, -108]], light);
    polygon(ctx, [[-56, -77], [-31, -83], [-19, -64], [-6, -84], [11, -73], [29, -92], [48, -82], [60, -93], [57, -83], [63, -64], [32, -55], [8, -63], [-19, -52], [-35, -67]], '#a75e36');
    stroke(ctx, [[0, -7], [-1, -105], [-24, -128]], '#756c45', 3);
    stroke(ctx, [[-1, -69], [28, -126]], '#756c45', 2);
    for (let fleck = 0; fleck < 9; fleck++) {
      const fx = -41 + ((fleck * 29) % 84);
      const fy = -130 + ((fleck * 17) % 56);
      stroke(ctx, [[fx, fy], [fx + 5, fy - 3]], '#edb15b', 2);
    }
    ctx.restore();
  }

  function fence(ctx, scroll) {
    const offset = (scroll * 0.31) % 150;
    stroke(ctx, [[0, 478], [1280, 478]], '#b88649', 5);
    stroke(ctx, [[0, 498], [1280, 498]], '#c69553', 5);
    for (let x = -150; x < 1430; x += 150) {
      const px = x - offset;
      polygon(ctx, [[px - 6, 515], [px - 6, 461], [px, 453], [px + 6, 461], [px + 6, 515]], '#a67843');
      stroke(ctx, [[px - 3, 466], [px - 3, 509]], '#e3b66b', 2);
      stroke(ctx, [[px + 8, 480], [px + 139, 496]], '#c89754', 3);
    }
  }

  function farmLandmarks(ctx, scroll, time, scene) {
    const offset = (scroll * 0.11) % 1750;
    const treeShift = scene === 'title' ? 0 : 190;
    for (let tile = -1; tile <= 1; tile++) {
      const origin = tile * 1750 - offset;
      barn(ctx, origin + (scene === 'title' ? 1060 : 850), 430, 0.66);
      windmill(ctx, origin + 690, 413, time, 0.58);
      autumnTree(ctx, origin + 1225 + treeShift, 457, 0.86, 1);
      autumnTree(ctx, origin + 1330 + treeShift, 443, 0.63, 0);
      autumnTree(ctx, origin + 105 + treeShift, 453, 0.93, 1);
      autumnTree(ctx, origin + 178 + treeShift, 445, 0.64, 0);
      rectangle(ctx, origin + 393, 410, 88, 17, '#ac8350');
      polygon(ctx, [[origin + 384, 411], [origin + 435, 377], [origin + 488, 411]], '#667960');
      stroke(ctx, [[origin + 420, 427], [origin + 420, 415], [origin + 441, 415], [origin + 441, 427]], '#dcc083', 2);
    }
  }

  function cookhouse(ctx, time) {
    // Arched openings preserve the countryside view behind the kitchen.
    ctx.beginPath();
    ctx.rect(0, 129, 1280, 340);
    for (let window = 0; window < 4; window++) {
      const cx = 164 + window * 318;
      ctx.moveTo(cx - 130, 460);
      ctx.lineTo(cx - 130, 287);
      ctx.arc(cx, 287, 130, Math.PI, Math.PI * 2);
      ctx.lineTo(cx + 130, 460);
      ctx.closePath();
    }
    ctx.fillStyle = '#cba671';
    ctx.fill('evenodd');
    for (let window = 0; window < 4; window++) {
      const cx = 164 + window * 318;
      ctx.beginPath();
      ctx.moveTo(cx - 130, 459);
      ctx.lineTo(cx - 130, 287);
      ctx.arc(cx, 287, 130, Math.PI, Math.PI * 2);
      ctx.lineTo(cx + 130, 459);
      ctx.strokeStyle = '#957d56';
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    rectangle(ctx, 0, 75, 1280, 60, '#714b36');
    rectangle(ctx, 0, 78, 1280, 7, '#b27a49');
    rectangle(ctx, 0, 128, 1280, 8, '#dfb36e');
    for (let x = 40; x < 1280; x += 160) {
      stroke(ctx, [[x, 92], [x + 111, 92], [x + 122, 96], [x + 72, 96]], '#98623e', 2);
      ellipse(ctx, x + 137, 113, 3, 3, '#d2a86c');
    }
    rectangle(ctx, 0, 460, 1280, 27, '#b5a36f');
    rectangle(ctx, 0, 460, 1280, 5, '#f0d492');
    rectangle(ctx, 1215, 136, 29, 375, '#9d7950');
    rectangle(ctx, 1219, 136, 6, 375, '#d6b477');
    // Copper pots have solid, recognisable silhouettes above the running lane.
    for (let pot = 0; pot < 3; pot++) {
      ctx.save();
      ctx.translate(532 + pot * 94, 136);
      ctx.rotate(Math.sin(time * 0.7 + pot) * 0.025);
      stroke(ctx, [[0, 0], [0, 67]], '#6c6950', 3);
      ellipse(ctx, 0, 86, 25, 25, '#945f3f');
      ellipse(ctx, -3, 82, 20, 19, '#b9844d');
      stroke(ctx, [[-9, 73], [-14, 80]], '#ebc183', 3);
      stroke(ctx, [[23, 83], [49, 76]], '#715841', 7);
      ctx.restore();
    }
    rectangle(ctx, 907, 423, 273, 20, '#68735a');
    rectangle(ctx, 916, 443, 256, 55, '#a07b4e');
    rectangle(ctx, 916, 443, 256, 5, '#e4bf7e');
    for (let drawer = 0; drawer < 4; drawer++) {
      rectangle(ctx, 927 + drawer * 60, 453, 48, 31, '#b38d57');
      stroke(ctx, [[944 + drawer * 60, 460], [957 + drawer * 60, 460]], '#6b6a4e', 3);
    }
    ellipse(ctx, 974, 417, 28, 7, '#e4ce98');
    ellipse(ctx, 974, 413, 20, 9, '#c18b4f');
    rectangle(ctx, 1117, 392, 23, 29, '#647865');
    stroke(ctx, [[1124, 391], [1115, 365]], '#776947', 5);
    stroke(ctx, [[1133, 391], [1143, 368]], '#776947', 4);
    ellipse(ctx, 1112, 361, 7, 10, '#98764b');
    // A cloth, kettle and drying herbs make this a working harvest kitchen.
    rectangle(ctx, 1137, 436, 27, 47, '#eddbad');
    for (let check = 0; check < 4; check++) {
      stroke(ctx, [[1140 + check * 7, 437], [1140 + check * 7, 481]], '#b76f4e', 1.4);
      stroke(ctx, [[1138, 443 + check * 11], [1163, 443 + check * 11]], '#b76f4e', 1.4);
    }
    polygon(ctx, [[1033, 418], [1029, 400], [1037, 388], [1060, 388], [1068, 400], [1065, 418]], '#537668');
    stroke(ctx, [[1038, 387], [1038, 377], [1058, 377], [1058, 387]], '#4e6654', 4);
    polygon(ctx, [[1031, 397], [1020, 389], [1011, 390], [1027, 408]], '#537668');
    stroke(ctx, [[1042, 393], [1039, 401]], '#91a180', 2);
    ellipse(ctx, 1048, 386, 14, 3, '#a5ae86');
    stroke(ctx, [[1167, 138], [1167, 198]], '#735f42', 2);
    for (let herb = 0; herb < 6; herb++) {
      const hx = 1167 + (herb - 2.5) * 5;
      const hy = 202 + (herb % 3) * 7;
      stroke(ctx, [[1167, 190], [hx, hy + 23]], '#6c7e51', 2);
      ellipse(ctx, hx - 3, hy + 4, 4, 9, '#7c8b56');
      ellipse(ctx, hx + 3, hy + 13, 4, 8, '#647b51');
    }
    stroke(ctx, [[880, 136], [880, 178]], '#655c42', 3);
    polygon(ctx, [[863, 175], [897, 175], [906, 194], [854, 194]], '#9a7645');
    ellipse(ctx, 880, 194, 26, 5, '#f2ce85');
    ellipse(ctx, 880, 200, 7, 9, '#ffdfa0');
    for (let nail = 0; nail < 3; nail++) ellipse(ctx, 1227, 190 + nail * 112, 2, 2, '#6e6143');
  }

  function riverBanks(ctx, scroll) {
    rectangle(ctx, 0, 392, 1280, 158, '#8eab89');
    ctx.beginPath();
    ctx.moveTo(0, 405);
    ctx.bezierCurveTo(280, 377, 519, 401, 712, 403);
    ctx.bezierCurveTo(938, 405, 1112, 374, 1280, 389);
    ctx.lineTo(1280, 463);
    ctx.lineTo(0, 481);
    ctx.closePath();
    ctx.fillStyle = '#6c987f';
    ctx.fill();
    // A broad curving river replaces the ploughed farm fields on the last leg.
    ctx.beginPath();
    ctx.moveTo(0, 432);
    ctx.bezierCurveTo(240, 399, 476, 422, 697, 435);
    ctx.bezierCurveTo(899, 446, 1074, 401, 1280, 415);
    ctx.lineTo(1280, 475);
    ctx.bezierCurveTo(1091, 452, 942, 491, 700, 473);
    ctx.bezierCurveTo(427, 449, 233, 437, 0, 483);
    ctx.closePath();
    ctx.fillStyle = '#72a69c';
    ctx.fill();
    for (let ripple = 0; ripple < 18; ripple++) {
      const rx = (ripple * 83 - scroll * 0.055) % 1450;
      const ry = 435 + Math.sin(ripple * 1.1) * 15;
      stroke(ctx, [[rx, ry], [rx + 21 + (ripple % 3) * 9, ry]], ripple % 3 ? '#a8bda2' : '#d4c49d', ripple % 3 ? 1.2 : 2);
    }
    ctx.beginPath();
    ctx.moveTo(0, 486);
    ctx.bezierCurveTo(289, 437, 512, 478, 749, 489);
    ctx.bezierCurveTo(932, 504, 1092, 461, 1280, 478);
    ctx.lineTo(1280, 550);
    ctx.lineTo(0, 550);
    ctx.closePath();
    ctx.fillStyle = '#b6b17b';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 514);
    ctx.bezierCurveTo(390, 481, 674, 533, 1280, 499);
    ctx.lineTo(1280, 550);
    ctx.lineTo(0, 550);
    ctx.closePath();
    ctx.fillStyle = '#d7bf80';
    ctx.fill();
    const offset = (scroll * 0.18) % 270;
    for (let reed = -1; reed < 6; reed++) {
      const x = reed * 270 - offset;
      const y = 485 + Math.sin(reed * 1.2) * 8;
      stroke(ctx, [[x, y], [x - 4, y - 25]], '#6e8b65', 2);
      stroke(ctx, [[x + 7, y], [x + 13, y - 33]], '#6e8b65', 2);
      stroke(ctx, [[x + 12, y - 26], [x + 14, y - 37]], '#8c7851', 4);
      polygon(ctx, [[x - 2, y], [x - 15, y - 18], [x - 8, y - 13], [x + 1, y - 3]], '#7f956c');
      ellipse(ctx, x + 80, y + 5, 19, 5, '#929979');
      ellipse(ctx, x + 83, y + 2, 16, 4, '#bcc19b');
    }
  }

  function countyLine(ctx, scroll, scene, gateX) {
    const offset = (scroll * 0.17) % 1500;
    for (let tile = -1; tile <= 1; tile++) {
      const base = tile * 1500 - offset;
      for (let tree = 0; tree < 4; tree++) {
        const tx = base + 650 + tree * 92;
        const height = 102 + (tree % 2) * 33;
        rectangle(ctx, tx - 4, 419 - height, 8, height + 12, '#597761');
        polygon(ctx, [[tx, 413 - height], [tx - 24, 389 - height * 0.45], [tx - 11, 385 - height * 0.45], [tx - 37, 402 - height * 0.22], [tx - 19, 400 - height * 0.22], [tx - 47, 425], [tx + 47, 425], [tx + 19, 400 - height * 0.22], [tx + 37, 402 - height * 0.22], [tx + 11, 385 - height * 0.45], [tx + 24, 389 - height * 0.45]], tree % 2 ? '#61836b' : '#397461');
        stroke(ctx, [[tx + 2, 425 - height], [tx + 13, 405 - height * 0.45]], '#7c9b78', 1.5);
      }
      autumnTree(ctx, base + 180, 459, 0.89, 0);
      autumnTree(ctx, base + 1260, 457, 1.04, 1);
    }
    // The sign is a real landmark reached at the end of the course.
    if (scene === 'escaped' || gateX < 1445) {
      const gx = scene === 'escaped' ? 795 : gateX;
      rectangle(ctx, gx - 140, 246, 14, 304, '#506b4c');
      rectangle(ctx, gx + 116, 246, 14, 304, '#506b4c');
      stroke(ctx, [[gx - 136, 309], [gx - 136, 544]], '#a5ac76', 2);
      stroke(ctx, [[gx + 120, 309], [gx + 120, 544]], '#a5ac76', 2);
      polygon(ctx, [[gx - 162, 236], [gx + 151, 236], [gx + 142, 299], [gx - 151, 299]], '#2b6253');
      stroke(ctx, [[gx - 153, 242], [gx + 143, 242]], '#e9bd6a', 3);
      ctx.textAlign = 'center';
      ctx.fillStyle = cream;
      ctx.font = 'bold 27px Georgia, serif';
      ctx.fillText('COUNTY LINE', gx - 5, 267);
      ctx.font = 'bold 11px sans-serif';
      ctx.letterSpacing = '3px';
      ctx.fillText('FREE BIRDS WELCOME', gx - 5, 287);
      ctx.letterSpacing = '0px';
      for (let flag = 0; flag < 7; flag++) {
        const fx = gx - 116 + flag * 36;
        polygon(ctx, [[fx, 313], [fx + 26, 313], [fx + 13, 337]], flag % 2 ? '#d7963e' : '#b24d35');
      }
      stroke(ctx, [[gx - 126, 310], [gx + 116, 310]], '#5c714e', 2);
    }
  }

  function track(ctx, scroll) {
    rectangle(ctx, 0, 550, 1280, 170, '#d79648');
    rectangle(ctx, 0, 550, 1280, 69, '#f5ce83');
    rectangle(ctx, 0, 550, 1280, 5, '#fff0bf');
    polygon(ctx, [[0, 615], [1280, 615], [1280, 624], [1041, 620], [834, 627], [500, 620], [225, 625], [0, 620]], '#b77c3d');
    rectangle(ctx, 0, 627, 1280, 5, '#e4ad5d');
    const offset = (scroll * 0.92) % 210;
    for (let tile = -1; tile <= 7; tile++) {
      const x = tile * 210 - offset;
      stroke(ctx, [[x + 8, 576], [x + 36, 576]], '#e5b467', 2);
      stroke(ctx, [[x + 109, 596], [x + 147, 596]], '#e5b467', 2);
      ellipse(ctx, x + 82, 589, 3, 1.5, '#bb8f52');
      ellipse(ctx, x + 173, 568, 2.5, 1.5, '#c89956');
      polygon(ctx, [[x + 69, 645], [x + 77, 641], [x + 83, 647], [x + 77, 650]], '#bd843e');
    }
    // A restrained engraved verge stays below the control hints and play lane.
    const vergeOffset = (scroll * 0.47) % 390;
    for (let verge = -1; verge < 5; verge++) {
      const x = verge * 390 + 48 - vergeOffset;
      polygon(ctx, [[x - 19, 650], [x - 24, 637], [x - 15, 641], [x - 18, 625], [x - 9, 638], [x - 7, 620], [x - 2, 643], [x + 8, 629], [x + 4, 645], [x + 18, 639], [x + 12, 650]], '#ad7a3d');
      stroke(ctx, [[x - 7, 646], [x - 7, 629]], '#d9a658', 1);
      polygon(ctx, [[x + 133, 648], [x + 141, 636], [x + 152, 634], [x + 164, 642], [x + 166, 649]], '#b78242');
      polygon(ctx, [[x + 133, 648], [x + 141, 636], [x + 152, 634], [x + 157, 640]], '#e0ae63');
      stroke(ctx, [[x + 215, 637], [x + 242, 637]], '#bc8541', 1.5);
    }
    rectangle(ctx, 0, 650, 1280, 70, '#bd8040');
  }

  function draw(ctx, state = {}) {
    const scroll = state.scroll || 0;
    const time = state.time || 0;
    const scene = state.scene || 'run';
    const leg = scene === 'caught' ? 1 : state.leg || 0;
    const dusk = leg === 2 || scene === 'escaped';
    ctx.save();
    sky(ctx, time, scene, dusk);
    distantHills(ctx, scroll, dusk);
    if (dusk) {
      riverBanks(ctx, scroll);
      countyLine(ctx, scroll, scene, state.gateX);
    } else {
      harvestFields(ctx, scroll);
      farmLandmarks(ctx, scroll, time, scene);
    }
    fence(ctx, scroll);
    if (leg === 1) cookhouse(ctx, time);
    track(ctx, scroll);
    ctx.restore();
  }

  return { draw };
})();
