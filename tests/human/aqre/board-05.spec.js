// Aqre, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwMzA0MDQwNDA0MDQwMzA0MDQwNDA0MDQwNDA0MDQwNDAxMDEwMDA0MDQwNjA1MDUwMDAwMDQwNjA1MDUwMDAwMDIwNiIsIm4iOiIxLDIsMCwwLDksMiwyIn19',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[18,1],[19,1]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[34,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[2,2],[8,2]] },
    // 4
    { hint: "Suppose F5 is a white cell.\nThen F4 and F6 are shaded cells, since the room at F4 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 5
    { hint: "Suppose D6 is a shaded cell.\nThen C4, C5, D5 and C6 are white cells, since the room at C4 already has its 1 shaded cells.\nThen C3 is a shaded cell, since four white cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 6
    { hint: "Suppose B6 is a white cell.\nThen C6 is a shaded cell, since four white cells in a row are not allowed.\nThen C4, C5 and D5 are white cells, since the room at C4 already has its 1 shaded cells.\nThen C3 is a shaded cell, since four white cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nThen C4 is a shaded cell, since four white cells in a column are not allowed.\nThen D4 is a white cell, since four shaded cells in a row are not allowed.\nThen C5, D5 and C6 are white cells, since the room at C4 already has its 1 shaded cells.\nThen D3 is a shaded cell, since four white cells in a column are not allowed.\nThen F6 is a shaded cell, since four white cells in a row are not allowed.\nThen F4 is a white cell, since the room at F4 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a shaded cell.",
      set: [[14,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[3,1]] },
    // 9
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[4,1]] },
    // 10
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 11
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[9,1]] },
    // 12
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[15,1]] },
    // 13
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[21,2]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[16,1]] },
    // 15
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[13,2]] },
    // 16
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[17,2]] },
    // 17
    { hint: "Suppose C6 is a shaded cell.\nThen C4, C5 and D5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 18
    { hint: "Four white cells in a row are not allowed.",
      set: [[35,1]] },
    // 19
    { hint: "This room already has its 2 shaded cells.",
      set: [[23,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 21
    { hint: "Suppose A5 is a shaded cell.\nThen B5 and A6 are white cells, since the room at A5 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nThen A6 is a shaded cell, since the room at A5 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 23
    { hint: "This room already has its 2 shaded cells.",
      set: [[30,2]] },
    // 24
    { hint: "Suppose E4 is a white cell.\nThen C4 is a shaded cell, since four white cells in a row are not allowed.\nThen C5 and D5 are white cells, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 25
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[10,2]] },
    // 26
    { hint: "This room already has its 9 shaded cells.",
      set: [[0,2],[1,2],[6,2],[7,2],[11,2],[12,2]] },
    // 27
    { hint: "Suppose C5 is a shaded cell.\nThen D5 is a white cell, since four shaded cells in a row are not allowed.\nThen C4 is a white cell, since the room at C4 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[26,2]] },
    // 28
    { hint: "Suppose C4 is a white cell.\nThen D5 is a shaded cell, since the room at C4 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
