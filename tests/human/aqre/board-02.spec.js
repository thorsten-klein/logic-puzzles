// Aqre, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA0MDQwMzAzMDAwMTA0MDMwMzAwMDEwMjAyMDAwMDAxMDEwMjAwMDIwMTAxMDIwMjAyIiwibiI6IjAsNCwtMSw0LC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[4,2],[9,2],[13,2],[14,2],[18,2]] },
    // 2
    { hint: "Four white cells in a column are not allowed.",
      set: [[19,1]] },
    // 3
    { hint: "This room needs 4 shaded cells.",
      set: [[2,1],[3,1],[7,1],[8,1]] },
    // 4
    { hint: "Suppose C5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 5
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 6
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 7
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose C4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 9
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[12,2]] },
    // 10
    { hint: "Four white cells in a row are not allowed.",
      set: [[11,1]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nThen A2, A4, B4 and A5 are shaded cells, since the room at A2 needs 4 shaded cells.\nThen B2 is a white cell, since four shaded cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[10,1]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nThen A2, B4 and A5 are shaded cells, since the room at A2 needs 4 shaded cells.\nThen B2 is a white cell, since four shaded cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since four shaded cells in a row are not allowed.\nThen A2 is a white cell, since four shaded cells in a column are not allowed.\nThen B4 and A5 are shaded cells, since the room at A2 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 15
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[5,2]] },
    // 16
    { hint: "This room needs 4 shaded cells.",
      set: [[16,1],[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
