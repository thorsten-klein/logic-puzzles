// Aqre, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAzMDMwNjA2MDAwMDAzMDMwNjA2MDYwMDA1MDYwNjA2MDAwMDA1MDYwNjA0MDQwNDA1MDYwNjAyMDQwNDA1MDEwMTAyMDIwMiIsIm4iOiIxLDEsLTEsMCwwLDEsOSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[6,2],[7,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[21,2],[22,2],[23,2],[28,2],[29,2]] },
    // 3
    { hint: "Four white cells in a row are not allowed.",
      set: [[20,1]] },
    // 4
    { hint: "Suppose A5 is a shaded cell.\nThen A3, A4 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose A6 is a shaded cell.\nThen A3 and A4 are white cells, since the room at A3 already has its 1 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 6
    { hint: "Suppose E1 is a shaded cell.\nThen F1, F2, E3 and F3 are white cells, since the room at E1 already has its 1 shaded cells.\nNow a rule is broken at F1, F2, F3 and F4: Four shaded cells in a column are not allowed.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 7
    { hint: "Suppose E3 is a shaded cell.\nThen F1, F2 and F3 are white cells, since the room at E1 already has its 1 shaded cells.\nNow a rule is broken at F1, F2, F3 and F4: Four shaded cells in a column are not allowed.\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 8
    { hint: "Four white cells in a column are not allowed.",
      set: [[10,1]] },
    // 9
    { hint: "Four white cells in a column are not allowed.",
      set: [[34,1]] },
    // 10
    { hint: "Suppose C3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Suppose D6 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 12
    { hint: "Suppose F1 is a shaded cell.\nThen F2 and F3 are white cells, since the room at E1 already has its 1 shaded cells.\nNow a rule is broken at F2, F3, F4 and F5: Four shaded cells in a column are not allowed.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 13
    { hint: "Suppose F2 is a white cell.\nThen F3 is a shaded cell, since four white cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 14
    { hint: "This room already has its 1 shaded cells.",
      set: [[17,2]] },
    // 15
    { hint: "Four white cells in a column are not allowed.",
      set: [[35,1]] },
    // 16
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[32,2]] },
    // 17
    { hint: "This room needs 1 shaded cells.",
      set: [[31,1]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 19
    { hint: "Suppose C5 is a white cell.\nThen D5 is a shaded cell, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 20
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[8,2]] },
    // 21
    { hint: "Four white cells in a row are not allowed.",
      set: [[9,1]] },
    // 22
    { hint: "Suppose D3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a shaded cell.",
      set: [[15,1]] },
    // 23
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 24
    { hint: "Suppose D1 is a white cell.\nThen C1 is a shaded cell, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 25
    { hint: "Suppose C1 is a shaded cell.\nThen B3 and B4 are white cells, since the room at C1 already has its 9 shaded cells.\nNow a rule is broken at B1, B2, B3 and B4: Four shaded cells in a column are not allowed.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 26
    { hint: "Suppose A3 is a shaded cell.\nThen B3 is a white cell, since four shaded cells in a row are not allowed.\nThen A4 is a white cell, since the room at A3 already has its 1 shaded cells.\nThen B4 is a shaded cell, since the room at C1 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 27
    { hint: "Four white cells in a column are not allowed.",
      set: [[18,1]] },
    // 28
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a white cell, since four shaded cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 29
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
