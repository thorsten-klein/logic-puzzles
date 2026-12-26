// Context, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMTAyMS4uMC4uLi4uLi4uMTAuLjEuLi4uMy4uMS4yMS4uMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B1 is a shaded cell.\nThen A1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A1 can not have 0 shaded side neighbours. So B1 is a white cell.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose E1 is a shaded cell.\nThen D1 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at D1 can not have 0 shaded side neighbours. So E1 is a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose F1 is a white cell.\nThen E2 and D1 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at D1 can not have 0 shaded corner neighbours. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 5
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[10,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 8
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[3,2]] },
    // 9
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[2,2]] },
    // 10
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[8,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 13
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[0,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 15
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[13,2],[15,2]] },
    // 16
    { hint: "Suppose F3 is a shaded cell.\nNow B1 and F2 can no longer connect. So F3 is a white cell.",
      set: [[17,2]] },
    // 17
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[23,1]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 20
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[35,2],[28,2]] },
    // 21
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[34,2]] },
    // 22
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A4 can not have 0 shaded side neighbours. So A3 is a white cell.",
      set: [[12,2]] },
    // 23
    { hint: "Suppose B4 is a shaded cell.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A4 can not have 0 shaded side neighbours. So B4 is a white cell.",
      set: [[19,2]] },
    // 24
    { hint: "Suppose A5 is a shaded cell.\nThen A4 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at A4 can not have 0 shaded side neighbours. So A5 is a white cell.",
      set: [[24,2]] },
    // 25
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[31,2]] },
    // 26
    { hint: "As a shaded cell this 3 could not be right, so it is white.",
      set: [[26,2]] },
    // 27
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[21,2]] },
    // 28
    { hint: "Suppose B5 is a white cell.\nThen C4, C6 and D5 are shaded cells, since this white 3 needs exactly 3 shaded side neighbours.\nNow the 1 at D4 can not have 1 shaded side neighbours. So B5 is a shaded cell.",
      set: [[25,1]] },
    // 29
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[18,2]] },
    // 30
    { hint: "Suppose C6 is a white cell.\nThen C4 and D5 are shaded cells, since this white 3 needs exactly 3 shaded side neighbours.\nNow the 1 at D4 can not have 1 shaded side neighbours. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 32
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[30,2]] },
    // 33
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[27,2]] },
    // 34
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
