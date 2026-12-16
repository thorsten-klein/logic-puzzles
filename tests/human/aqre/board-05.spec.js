// Aqre, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA2MDYwNjA1MDUwNTA2MDIwMjA1MDUwNTAyMDIwNDAzMDMwMzAyMDIwNDA0MDMwMzAwMDEwNDA0MDMwMzAwMDEwMTAxMDEwMyIsIm4iOiIwLDMsLTEsNSwwLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[24,2],[30,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[14,2],[20,2],[21,2],[26,2],[27,2]] },
    // 3
    { hint: "Four white cells in a column are not allowed.",
      set: [[8,1]] },
    // 4
    { hint: "Four white cells in a column are not allowed.",
      set: [[32,1]] },
    // 5
    { hint: "Four white cells in a row are not allowed.",
      set: [[25,1]] },
    // 6
    { hint: "Suppose D6 is a shaded cell.\nThen B6 and E6 are white cells, since the room at B5 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 7
    { hint: "Four white cells in a column are not allowed.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose B6 is a white cell.\nThen E6 is a shaded cell, since the room at B5 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 9
    { hint: "This room already has its 3 shaded cells.",
      set: [[34,2]] },
    // 10
    { hint: "Suppose B4 is a white cell.\nThen A4 and E4 are shaded cells, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 11
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose A2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 13
    { hint: "Suppose A3 is a white cell.\nThen A4 is a shaded cell, since four white cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 14
    { hint: "Suppose A4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 15
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[0,2]] },
    // 16
    { hint: "Suppose B2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 17
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[9,2]] },
    // 18
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 19
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 20
    { hint: "Suppose E1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 21
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[1,2]] },
    // 22
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[5,2]] },
    // 23
    { hint: "Suppose E2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 24
    { hint: "Suppose E3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 25
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[22,2]] },
    // 26
    { hint: "Four white cells in a row are not allowed.",
      set: [[23,1]] },
    // 27
    { hint: "Suppose F3 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 28
    { hint: "Suppose E5 is a shaded cell.\nThen F5 and F6 are white cells, since the room at D3 already has its 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 29
    { hint: "Four white cells in a row are not allowed.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
