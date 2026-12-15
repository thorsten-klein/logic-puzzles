// Aqre, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDQwNDA0MDQwMDAwMDQwNDA0MDAwMDAwMDIwNDAzMDMwMjAyMDEwMzAzMDIwMTAxIiwibiI6IjQsMywxLDIsNiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[19,1],[23,1],[24,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 3
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 4
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 5
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[2,2]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen E1, D2, E2 and E3 are shaded cells, since the room at B1 needs 6 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose D2 is a white cell.\nThen E1, E2 and E3 are shaded cells, since the room at B1 needs 6 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nThen E2 and E3 are shaded cells, since the room at B1 needs 6 shaded cells.\nThen B2 is a white cell, since four shaded cells in a row are not allowed.\nNow a rule is broken at E2, E3, E4 and E5: Four shaded cells in a column are not allowed.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 10
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[5,2]] },
    // 11
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[9,2]] },
    // 12
    { hint: "This room needs 6 shaded cells.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nThen D3, D4 and C5 are white cells, since the room at D3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nThen D3 is a white cell, since four shaded cells in a column are not allowed.\nThen C5 is a white cell, since the room at D3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose D3 is a white cell.\nThen C5 is a shaded cell, since the room at D3 needs 1 shaded cells.\nThen B5 is a white cell, since four shaded cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[13,1]] },
    // 16
    { hint: "This room already has its 1 shaded cells.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose B3 is a white cell.\nThen A3 and C3 are shaded cells, since the room at A1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[11,1]] },
    // 18
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[16,2]] },
    // 19
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[12,2]] },
    // 20
    { hint: "Four white cells in a row are not allowed.",
      set: [[15,1]] },
    // 21
    { hint: "This room needs 4 shaded cells.",
      set: [[10,1]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nThen B5 is a shaded cell, since the room at A4 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
