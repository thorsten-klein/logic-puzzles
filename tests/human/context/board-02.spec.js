// Context, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4xMS4wLjEuLi4uLjAuLi4uMS4uLjIuMS4uMi4xMC4uMTEuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose F1 is a shaded cell.\nThen E1 and F2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 2
    { hint: "Suppose F6 is a shaded cell.\nThen F5 and E6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B2 and A3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 5
    { hint: "Suppose E2 is a shaded cell.\nThen E1, D2, F2 and E3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 6
    { hint: "Suppose D1 is a shaded cell.\nThen C1, E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen C2 and B1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose B2 is a shaded cell.\nThen B1, C2 and B3 are white cells, since shaded cells must never touch by a side.\nThen A1 and C1 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen A1 and C1 are white cells, since shaded cells must never touch by a side.\nThen C2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen D2 and C3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose F3 is a shaded cell.\nThen F2, E3 and F4 are white cells, since shaded cells must never touch by a side.\nThen E4 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen D4 and E5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 10
    { hint: "Suppose B3 is a shaded cell.\nThen A3, C3 and B4 are white cells, since shaded cells must never touch by a side.\nThen A1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose E6 is a shaded cell.\nThen E5 and D6 are white cells, since shaded cells must never touch by a side.\nThen E4, D5 and F5 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen F4 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen F2 and E3 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 12
    { hint: "Suppose D5 is a shaded cell.\nThen D4, C5, E5 and D6 are white cells, since shaded cells must never touch by a side.\nThen E4 and F5 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen F4 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen F2 and E3 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so D5 must be a white cell.",
      set: [[27,2]] },
    // 13
    { hint: "Suppose B6 is a shaded cell.\nThen B5, A6 and C6 are white cells, since shaded cells must never touch by a side.\nThen C5 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen C4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 14
    { hint: "Suppose B4 is a shaded cell.\nThen C4 and B5 are white cells, since shaded cells must never touch by a side.\nThen A3 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nThen A1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D2 and C3 are white cells, since shaded cells must never touch by a side.\nThen C5 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen C6 is a white cell, since shaded cells must never touch by a side.\nThen D6 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D4 is a shaded cell, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen D3 and E4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose B5 is a white cell.\nThen C6 is a white cell, since as a shaded cell this 1 could not be right, so it is white.\nThen C5 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen C4 is a white cell, since shaded cells must never touch by a side.\nThen D4 and D6 are shaded cells, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen D3 and E4 are white cells, since shaded cells must never touch by a side.\nThen E5 is a white cell, since as a shaded cell this 1 could not be right, so it is white.\nThen F5 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F4 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 18
    { hint: "Suppose C4 is a shaded cell.\nThen C3 and D4 are white cells, since shaded cells must never touch by a side.\nThen C6 is a white cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen D6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E5 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen E4 and F5 are white cells, since shaded cells must never touch by a side.\nThen D3 is a shaded cell, since this white 2 needs exactly 2 shaded side neighbours.\nThen D2 and E3 are white cells, since shaded cells must never touch by a side.\nThen C1 is a white cell, since as a shaded cell this 1 could not be right, so it is white.\nThen A1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen A3 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F4 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen F2 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 19
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[32,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 21
    { hint: "Suppose A6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 22
    { hint: "Suppose E3 is a shaded cell.\nThen D3 and E4 are white cells, since shaded cells must never touch by a side.\nThen F2 and F4 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nThen D4 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen F5 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nThen C3 is a shaded cell, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen C2 is a white cell, since shaded cells must never touch by a side.\nThen C1 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen A1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen E1 is a white cell, since as a shaded cell this 0 could not be right, so it is white.\nThen A3 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 23
    { hint: "Suppose E1 is a shaded cell.\nThen D2 and F2 are white cells, since this shaded 0 needs exactly 0 shaded corner neighbours.\nThen C1 is a white cell, since as a shaded cell this 1 could not be right, so it is white.\nThen A1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C2 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nThen A3 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen F4 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen E4 and F5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 24
    { hint: "Suppose A1 is a white cell.\nThen C1 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C2 is a white cell, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen D3 is a white cell, since shaded cells must never touch by a side.\nThen A3 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen D4 is a shaded cell, since as a white cell this 2 could not be right, so it is shaded.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nThen C3 and E5 are shaded cells, since this shaded 2 needs exactly 2 shaded corner neighbours.\nThen F5 is a white cell, since shaded cells must never touch by a side.\nThen F4 is a shaded cell, since as a white cell this 1 could not be right, so it is shaded.\nThen F2 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 25
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[2,2]] },
    // 26
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[8,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 29
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[12,2]] },
    // 30
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[21,2]] },
    // 31
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[15,1],[22,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 34
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
