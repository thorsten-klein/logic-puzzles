// Aqre, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDIwMjA2MDYwNjAyMDIwMjA1MDYwNjA0MDQwNDA1MDUwMDAzMDQwNDAxMDEwMTAzMDMwMzAxMDEwMTAzMDMwMzAxMDEwMSIsIm4iOiIwLDQsMyw0LC0xLDAsMyJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[17,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[9,2],[15,2],[16,2]] },
    // 3
    { hint: "Four white cells in a row are not allowed.",
      set: [[14,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 6
    { hint: "Suppose F1 is a shaded cell.\nThen E1 is a white cell, since four shaded cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose E1 is a white cell.\nThen E2 and F2 are shaded cells, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 8
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 10
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose E2 is a white cell.\nThen F2 is a shaded cell, since the room at D1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 12
    { hint: "This room already has its 3 shaded cells.",
      set: [[11,2]] },
    // 13
    { hint: "Four white cells in a column are not allowed.",
      set: [[23,1]] },
    // 14
    { hint: "Suppose A1 is a shaded cell.\nThen A2 and B2 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 15
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 16
    { hint: "This room already has its 3 shaded cells.",
      set: [[7,2]] },
    // 17
    { hint: "Suppose A3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 18
    { hint: "Suppose B3 is a white cell.\nThen B4 is a shaded cell, since four white cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 19
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 20
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose B4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 23
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[31,2]] },
    // 24
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 25
    { hint: "This room needs 4 shaded cells.",
      set: [[26,1],[32,1]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[21,1]] },
    // 27
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[22,1]] },
    // 28
    { hint: "Suppose E5 is a shaded cell.\nThen D5 is a white cell, since four shaded cells in a row are not allowed.\nThen F5, D6, E6 and F6 are white cells, since the room at D4 already has its 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 29
    { hint: "Suppose F5 is a shaded cell.\nThen D5, D6, E6 and F6 are white cells, since the room at D4 already has its 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 30
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
