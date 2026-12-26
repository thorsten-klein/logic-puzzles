// Tapa, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4sLiw1LC4sLiwuLDUsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiw1LC4sLiwxMTIsNSwuLDI0LC4sLiwxMywuLC4sLiwuLC4sLiwuLC4sLiwuLDYsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDIyLC4sMywuLDQsLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[3,1],[11,1],[10,1],[9,1],[1,1]] },
    // 2
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[7,1],[15,1],[14,1],[13,1],[5,1]] },
    // 3
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[31,1],[30,1],[22,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[21,2]] },
    // 5
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[20,1],[28,1],[36,1]] },
    // 6
    { hint: "Every way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[37,1]] },
    // 7
    { hint: "No way to fit the blocks \"2 4\" around this clue shades these cells.",
      set: [[38,2]] },
    // 8
    { hint: "Every way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[24,1],[33,1],[40,1]] },
    // 9
    { hint: "Every way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[46,1],[47,1],[63,1],[62,1]] },
    // 10
    { hint: "No way to fit the blocks \"2 2\" around this clue shades these cells.",
      set: [[54,2]] },
    // 11
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[49,1]] },
    // 12
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[50,1],[51,1],[52,1]] },
    // 13
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[44,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[45,2]] },
    // 15
    { hint: "No way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[34,2]] },
    // 16
    { hint: "Every way to fit the blocks \"1 1 2\" around this clue shades these cells.",
      set: [[35,1]] },
    // 17
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[19,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[12,2]] },
    // 20
    { hint: "Every way to fit the blocks \"1 1 2\" around this clue shades these cells.",
      set: [[25,1]] },
    // 21
    { hint: "No way to fit the blocks \"1 1 2\" around this clue shades these cells.",
      set: [[17,2]] },
    // 22
    { hint: "No way to fit the blocks \"1 3\" around this clue shades these cells.",
      set: [[41,2]] },
    // 23
    { hint: "No way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[42,2]] },
    // 24
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[56,2]] },
    // 25
    { hint: "Suppose E1 is a white cell.\nNow B1 and F1 can no longer connect. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 26
    { hint: "Suppose A2 is a white cell.\nNow B1 and A4 can no longer connect. So A2 is a shaded cell.",
      set: [[8,1]] },
    // 27
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 28
    { hint: "Suppose A3 is a white cell.\nNow B1 and A4 can no longer connect. So A3 is a shaded cell.",
      set: [[16,1]] },
    // 29
    { hint: "Suppose H5 is a white cell.\nNow B1 and G6 can no longer connect. So H5 is a shaded cell.",
      set: [[39,1]] },
    // 30
    { hint: "Suppose A7 is a white cell.\nNow B1 and A6 can no longer connect. So A7 is a shaded cell.",
      set: [[48,1]] },
    // 31
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[58,2]] },
    // 32
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[60,1]] },
    // 33
    { hint: "Suppose F8 is a white cell.\nNow B1 and G8 can no longer connect. So F8 is a shaded cell.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
