// Chocona, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAwMDAzMDMwMDAyMDIwMzAxMDQwNDAyMDIwMjA0MDQwMjAyMDIwNDA0MDIwMjAyIiwibiI6IjMsLTEsMTAsMCwwIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[8,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[10,2],[11,2],[15,2],[16,2],[20,2],[21,2]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nThen C2, C3, D3, E3, C4, D4, E4, C5, D5 and E5 are shaded cells, since the room at B2 needs 10 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Suppose A1 is a white cell.\nThen B1, C1 and A2 are shaded cells, since the room at A1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 5
    { hint: "Suppose B1 is a white cell.\nThen C1 and A2 are shaded cells, since the room at A1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 6
    { hint: "Suppose C1 is a shaded cell.\nThen A2 is a white cell, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 7
    { hint: "This room needs 3 shaded cells.",
      set: [[5,1]] },
    // 8
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 9
    { hint: "This room needs 10 shaded cells.",
      set: [[12,1],[13,1],[14,1],[17,1],[18,1],[19,1],[22,1],[23,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
