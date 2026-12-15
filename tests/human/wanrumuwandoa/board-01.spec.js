// Wanrumuwandoa, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAzMDAwNDA0MDQwMzAyMDUwNTA1MDMwMzAzMDMwMTAxMDEwMTAxMDEwMTAxMDEwMTAxIiwibiI6Ii0xLDIsLTEsLTEsMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1 is a shaded cell.\nThen C1, E1 and D2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 2
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B2 and A3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose A3 is a shaded cell.\nThen B3 and A4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nThen B3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen C3 and B4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[6,1]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose D2 is a shaded cell.\nThen E2 and D3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 9
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[2,1]] },
    // 10
    { hint: "This room already has its 1 shaded cells.",
      set: [[4,2]] },
    // 11
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[9,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 13
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and E5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose C3 is a shaded cell.\nThen D3 and C4 are white cells, since shaded cells must never touch by a side.\nThen A4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen B4 and A5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 16
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[13,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 18
    { hint: "Suppose A4 is a white cell.\nThen B4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen C4 and B5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 21
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
