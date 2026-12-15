// Chocona, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAzMDMwMzAzMDMwMzAzMDAwMDAwMDEwNDA0MDQwMDAxMDEwMjA0MDIwMTAyMDIwMjAyIiwibiI6Ii0xLDAsNSw2LDMifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[10,2],[15,2],[16,2],[20,2]] },
    // 2
    { hint: "Suppose C4 is a white cell.\nThen E4, B5, C5, D5 and E5 are shaded cells, since the room at C4 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 3
    { hint: "Suppose C3 is a white cell.\nThen B3, D3 and D4 are shaded cells, since the room at B3 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 5
    { hint: "This room needs 3 shaded cells.",
      set: [[13,1],[18,1]] },
    // 6
    { hint: "Suppose E4 is a white cell.\nThen B5, C5, D5 and E5 are shaded cells, since the room at C4 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[19,1]] },
    // 7
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "Suppose C5 is a white cell.\nThen B5, D5 and E5 are shaded cells, since the room at C4 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[22,1]] },
    // 9
    { hint: "Suppose B5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a white cell.",
      set: [[21,2]] },
    // 10
    { hint: "This room needs 5 shaded cells.",
      set: [[23,1],[24,1]] },
    // 11
    { hint: "Suppose A1 is a white cell.\nThen B1, C1, D1, E1, A2 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 12
    { hint: "Suppose B1 is a white cell.\nThen C1, D1, E1, A2 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 13
    { hint: "Suppose A2 is a white cell.\nThen C1, D1, E1 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 14
    { hint: "Suppose B2 is a white cell.\nThen C1, D1 and E1 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 15
    { hint: "Suppose C2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 16
    { hint: "Suppose C1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 17
    { hint: "This room needs 6 shaded cells.",
      set: [[3,1],[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
