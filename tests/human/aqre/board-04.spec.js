// Aqre, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMDUwNTA1MDUwMDAxMDEwNTAzMDAwMDAxMDEwMzAzMDMwMDAxMDEwMzA0MDQwMDAxMDEwMTA0MDQwNjAxMDIwMjAyMDIwNiIsIm4iOiIxLDksMiwtMSwwLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[21,2],[22,2],[27,2],[28,2]] },
    // 2
    { hint: "Suppose E2 is a shaded cell.\nThen F1, F2, F3 and F4 are white cells, since the room at F1 already has its 1 shaded cells.\nNow a rule is broken at F1, F2, F3 and F4: Four shaded cells in a column are not allowed.\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 3
    { hint: "Four white cells in a column are not allowed.",
      set: [[16,1]] },
    // 4
    { hint: "Suppose F2 is a shaded cell.\nThen F1, F3 and F4 are white cells, since the room at F1 already has its 1 shaded cells.\nThen C4 is a shaded cell, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 5
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[0,1]] },
    // 6
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[2,1]] },
    // 8
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[3,2]] },
    // 9
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 10
    { hint: "Suppose F1 is a shaded cell.\nThen F3 and F4 are white cells, since the room at F1 already has its 1 shaded cells.\nThen F5 is a shaded cell, since four white cells in a column are not allowed.\nThen C4 is a shaded cell, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[6,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[8,1]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 14
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[7,2]] },
    // 15
    { hint: "Suppose B3 is a white cell.\nThen A3, A4, B4, A5, B5, C5 and A6 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 16
    { hint: "Suppose C3 is a shaded cell.\nThen C4 is a white cell, since four shaded cells in a column are not allowed.\nThen D3 is a white cell, since four shaded cells in a row are not allowed.\nThen D6 is a shaded cell, since four white cells in a column are not allowed.\nThen B4 and F4 are shaded cells, since four white cells in a row are not allowed.\nThen F3 is a white cell, since the room at F1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 17
    { hint: "Suppose A5 is a white cell.\nThen A3, A4, B4, B5, C5 and A6 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nThen C5 is a shaded cell, since four white cells in a row are not allowed.\nThen A3, A4, B4 and A6 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 19
    { hint: "Suppose A6 is a white cell.\nThen A3, A4, B4 and C5 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so A6 must be a shaded cell.",
      set: [[30,1]] },
    // 20
    { hint: "Suppose B4 is a white cell.\nThen C4 is a shaded cell, since four white cells in a row are not allowed.\nThen A3, A4 and C5 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 21
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[31,2]] },
    // 22
    { hint: "Suppose C5 is a white cell.\nThen F5 is a shaded cell, since four white cells in a row are not allowed.\nThen A3 and A4 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 23
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[12,1]] },
    // 24
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[18,2]] },
    // 25
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 26
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[17,1]] },
    // 27
    { hint: "This room already has its 1 shaded cells.",
      set: [[23,2]] },
    // 28
    { hint: "Four white cells in a row are not allowed.",
      set: [[20,1]] },
    // 29
    { hint: "Suppose C6 is a white cell.\nThen D6 and E6 are shaded cells, since the room at B6 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose D6 is a white cell.\nThen E6 is a shaded cell, since the room at B6 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
