// Chocona, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA1MDUwNTAxMDEwMDA1MDQwNDAxMDEwMDA1MDQwNDA2MDYwMDA1MDQwNDA0MDYwMzA1MDIwMjAzMDMwMzAyMDIwMjAzMDMwMyIsIm4iOiIzLDIsMCwwLDYsMCwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[5,1],[11,1],[17,1]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[25,2],[26,2],[30,2],[31,2],[32,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[23,2],[27,2],[28,2],[29,2],[33,2],[34,2],[35,2]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[6,2],[12,2],[18,2],[24,2]] },
    // 5
    { hint: "Suppose B2 is a white cell.\nThen C2, B3, C3, B4, C4 and D4 are shaded cells, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen B3, C3, B4, C4 and D4 are shaded cells, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose B3 is a white cell.\nThen C3, B4, C4 and D4 are shaded cells, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "Suppose C3 is a white cell.\nThen B4, C4 and D4 are shaded cells, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nThen C4 and D4 are shaded cells, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nThen D4 is a shaded cell, since the room at B2 needs 6 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 11
    { hint: "This room already has its 6 shaded cells.",
      set: [[21,2]] },
    // 12
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 14
    { hint: "Suppose E1 is a white cell.\nThen D1 and E2 are shaded cells, since the room at D1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 15
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 16
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose D1 is a shaded cell.\nThen E2 is a white cell, since the room at D1 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 18
    { hint: "This room needs 2 shaded cells.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
