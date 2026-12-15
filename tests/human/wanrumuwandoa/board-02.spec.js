// Wanrumuwandoa, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDUwNTAxMDEwMzAyMDIwNTA2MDEwNzAyMDIwNTA2MDYwNzAyMDIwMDA2MDYwNjA4MDAwMDAwMDYwNjA4MDQwNDA0MDQwNiIsIm4iOiItMSwtMSwzLC0xLDIsLTEsMCwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[9,2],[15,2],[16,2],[21,2],[22,2],[23,2],[28,2],[29,2],[35,2]] },
    // 2
    { hint: "Suppose E2 is a white cell.\nNow a rule is broken.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 5
    { hint: "Suppose F3 is a white cell.\nNow a rule is broken.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 6
    { hint: "Suppose F1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose D5 is a white cell.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose B6 is a white cell.\nThen C6 and E6 are shaded cells, since the room at B6 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 15
    { hint: "This room needs 2 shaded cells.",
      set: [[34,1]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B2 and A3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 18
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2 and C3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a white cell.",
      set: [[8,2]] },
    // 19
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[14,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 22
    { hint: "Suppose B4 is a white cell.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 24
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 25
    { hint: "This room needs 3 shaded cells.",
      set: [[0,1],[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
