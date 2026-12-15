// Aqre, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDEwMDAwMDAwMTAxMDQwMDAwMDMwMzA0MDAwMDAyMDMwMDAwMDAwMjAzMDMwMDAwIiwibiI6IjMsNCwxLDMsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 4 shaded cells.",
      set: [[0,1],[1,1],[5,1],[6,1]] },
    // 2
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[11,1]] },
    // 3
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[16,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen A3 is a white cell, since four shaded cells in a column are not allowed.\nThen A5 is a white cell, since the room at A4 already has its 1 shaded cells.\nThen B5 and C5 are shaded cells, since the room at A3 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 5
    { hint: "This room needs 1 shaded cells.",
      set: [[20,1]] },
    // 6
    { hint: "Suppose B5 is a white cell.\nThen A3 and C5 are shaded cells, since the room at A3 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[21,1]] },
    // 7
    { hint: "Suppose A3 is a shaded cell.\nThen C5 is a white cell, since the room at A3 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 8
    { hint: "This room needs 3 shaded cells.",
      set: [[22,1]] },
    // 9
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[23,2]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nThen D4 is a shaded cell, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[17,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 12
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[7,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[18,1]] },
    // 14
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since four shaded cells in a row are not allowed.\nThen E1, D2, E2, D3, E3, E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 15
    { hint: "Suppose D1 is a shaded cell.\nThen E1, D2, E2, D3, E3, E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 16
    { hint: "Suppose E1 is a shaded cell.\nThen D2, E2, D3, E3, E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow a rule is broken at E2, E3, E4 and E5: Four shaded cells in a column are not allowed.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 17
    { hint: "Suppose D2 is a shaded cell.\nThen E2, D3, E3, E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 18
    { hint: "Suppose E2 is a shaded cell.\nThen D3, E3, E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 19
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since four shaded cells in a row are not allowed.\nThen E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed.\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 20
    { hint: "Suppose E3 is a shaded cell.\nThen E4 and E5 are white cells, since the room at C1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 21
    { hint: "Four white cells in a column are not allowed.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
