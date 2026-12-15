// Context, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4xMS4uMC4uLi4uLjIuLi4uLi4xLi4yLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose A3 is a shaded cell.\nThen A2, B3 and A4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen B1 and A2 are white cells, since shaded cells must never touch by a side.\nThen B2 and C1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen C1 and B2 are white cells, since shaded cells must never touch by a side.\nThen C2 and D1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen A2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nThen C1, B2, D2 and C3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C2 must be a white cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nThen B2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen A2 and B3 are white cells, since shaded cells must never touch by a side.\nThen D1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 7
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[6,2]] },
    // 8
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[8,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose E3 is a shaded cell.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nThen E5 and D4 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen C5 is a white cell, since as a shaded cell this 2 could not be right, so it is white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 13
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and E5 are white cells, since shaded cells must never touch by a side.\nThen D5 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C5 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose D5 is a shaded cell.\nThen D4, C5 and E5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose D4 is a shaded cell.\nThen C4 is a white cell, since shaded cells must never touch by a side.\nThen C3 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen B3 is a white cell, since shaded cells must never touch by a side.\nThen B4 is a white cell, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen E5 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so D4 must be a white cell.",
      set: [[18,2]] },
    // 16
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[24,1]] },
    // 17
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[22,2]] },
    // 18
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[17,1],[21,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 21
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 22
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
