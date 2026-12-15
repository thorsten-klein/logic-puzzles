// Aqre, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA0MDEwMTAxMDIwNDAzMDEwMDAyMDQwMDAwMDAwMjAwMDAwMDAwMDIwMDAwMDAwMDAyIiwibiI6IjksMCwyLC0xLDMifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[1,2],[2,2],[3,2],[7,2]] },
    // 2
    { hint: "Four white cells in a row are not allowed.",
      set: [[0,1]] },
    // 3
    { hint: "Four white cells in a row are not allowed.",
      set: [[4,1]] },
    // 4
    { hint: "This room needs 3 shaded cells.",
      set: [[5,1],[10,1]] },
    // 5
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[15,2]] },
    // 6
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[9,1]] },
    // 7
    { hint: "This room already has its 2 shaded cells.",
      set: [[14,2],[19,2],[24,2]] },
    // 8
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 9
    { hint: "Suppose B3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 10
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[12,2]] },
    // 12
    { hint: "Four white cells in a column are not allowed.",
      set: [[17,1]] },
    // 13
    { hint: "Suppose B4 is a white cell.\nThen D4, A5, B5, C5 and D5 are shaded cells, since the room at D2 needs 9 shaded cells.\nNow a rule is broken at D2, D3, D4 and D5: Four shaded cells in a column are not allowed.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[16,1]] },
    // 14
    { hint: "Suppose B5 is a white cell.\nThen D4, A5, C5 and D5 are shaded cells, since the room at D2 needs 9 shaded cells.\nNow a rule is broken at D2, D3, D4 and D5: Four shaded cells in a column are not allowed.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 15
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[6,2]] },
    // 16
    { hint: "Suppose D4 is a white cell.\nThen A5, C5 and D5 are shaded cells, since the room at D2 needs 9 shaded cells.\nNow a rule is broken at A5, B5, C5 and D5: Four shaded cells in a row are not allowed.\nThat is not possible, so D4 must be a shaded cell.",
      set: [[18,1]] },
    // 17
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[23,2]] },
    // 18
    { hint: "This room needs 9 shaded cells.",
      set: [[20,1],[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
