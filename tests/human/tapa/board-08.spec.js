// Tapa, board 08 (size 7, Special rule: each shaded cell has a shaded diagonal neighbour), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 8, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwyLDEsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDE0LDYsLiwuLC4sNSwuLC4sLiwuLC4sMCwuLC4sLiwuLC4sLiwuLDIsLiwuLC4sLiwuLC4sLiwuLC4sMywuIiwibyI6ImRpYWcifX0',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[17,1]] },
    // 2
    { hint: "Every way to fit the blocks \"6\" around this clue shades these cells.",
      set: [[12,1],[13,1],[20,1],[27,1],[26,1]] },
    // 3
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[5,1]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 5
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[33,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 7
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[16,1],[24,1]] },
    // 8
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[25,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 10
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[10,2],[11,2]] },
    // 11
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[8,1]] },
    // 12
    { hint: "No way to fit the blocks \"0\" around this clue shades these cells.",
      set: [[21,2],[22,2],[30,2],[36,2],[35,2],[28,2]] },
    // 13
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[42,2]] },
    // 14
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[43,2]] },
    // 15
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[15,1],[31,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 17
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[7,1]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[14,2]] },
    // 19
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[1,1]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[0,2]] },
    // 21
    { hint: "Every way to fit the blocks \"1\" around this clue shades these cells.",
      set: [[4,1]] },
    // 22
    { hint: "Every way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[38,1]] },
    // 23
    { hint: "No way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[45,2],[44,2]] },
    // 24
    { hint: "Every shaded cell needs a shaded diagonal neighbour.",
      set: [[46,1]] },
    // 25
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[39,1],[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
