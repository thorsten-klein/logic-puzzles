// Tapa, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tapa', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFwYSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4sLiwuLC4sLiwuLC4sMywuLDIsLiwuLC4sMywuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiw1LC4sLiwuLDE0LC4sLiwuLC4sNCwuLC4sLiwuLDgsLiwuLC4sLiw0LC4sLiwuIn19',
  steps: [
    // 1
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[8,1]] },
    // 2
    { hint: "No way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[2,2],[3,2],[10,2],[17,2],[16,2]] },
    // 3
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[12,1]] },
    // 4
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[29,1],[36,1],[43,1]] },
    // 5
    { hint: "Every way to fit the blocks \"8\" around this clue shades these cells.",
      set: [[32,1],[33,1],[34,1],[41,1],[48,1],[47,1],[46,1],[39,1]] },
    // 6
    { hint: "No way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[19,2]] },
    // 7
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[5,1],[6,1]] },
    // 8
    { hint: "No way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[20,2]] },
    // 9
    { hint: "Every way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[25,1]] },
    // 10
    { hint: "Every way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[37,1],[38,1]] },
    // 11
    { hint: "No 2×2 block may be all shaded.",
      set: [[31,2]] },
    // 12
    { hint: "No 2×2 block may be all shaded.",
      set: [[44,2]] },
    // 13
    { hint: "No way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[22,2]] },
    // 14
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[11,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[4,2]] },
    // 16
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[21,1]] },
    // 17
    { hint: "Suppose E3 is a white cell.\nThen G4 is a shaded cell, since every way to fit the blocks \"5\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 18
    { hint: "No way to fit the blocks \"5\" around this clue shades these cells.",
      set: [[27,2]] },
    // 19
    { hint: "Suppose C4 is a shaded cell.\nThen D4 is a white cell, since no way to fit the blocks \"1 4\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 20
    { hint: "Every way to fit the blocks \"1 4\" around this clue shades these cells.",
      set: [[24,1]] },
    // 21
    { hint: "Suppose A5 is a white cell.\nThen A7 is a shaded cell, since every way to fit the blocks \"4\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[28,1]] },
    // 22
    { hint: "No way to fit the blocks \"4\" around this clue shades these cells.",
      set: [[42,2]] },
    // 23
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a shaded cell, since every way to fit the blocks \"3\" around this clue shades these cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 24
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[15,1]] },
    // 25
    { hint: "No way to fit the blocks \"2\" around this clue shades these cells.",
      set: [[1,2]] },
    // 26
    { hint: "Every way to fit the blocks \"3\" around this clue shades these cells.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
