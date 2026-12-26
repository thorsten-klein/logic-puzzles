// Context, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEuLjExLi4uLi4uLi4xLjIuLi4yLi4uLjAifX0',
  steps: [
    // 1
    { hint: "Suppose D5 is a shaded cell.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nNow the 0 at E5 can not have 0 shaded side neighbours. So D5 is a white cell.",
      set: [[23,2]] },
    // 2
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[19,2]] },
    // 3
    { hint: "Suppose E3 is a white cell.\nThen E5 and D4 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nNow the 0 at E5 can not have 0 shaded corner neighbours. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 6
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[8,2],[18,2],[12,2]] },
    // 7
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[4,2]] },
    // 8
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[3,1]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 10
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[7,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 12
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[0,2]] },
    // 13
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[24,1]] },
    // 14
    { hint: "Suppose B1 is a shaded cell.\nNow A1 and C1 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 15
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[5,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 17
    { hint: "Suppose B3 is a shaded cell.\nNow A1 and E1 can no longer connect. So B3 is a white cell.",
      set: [[11,2]] },
    // 18
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[15,2]] },
    // 19
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[20,1],[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
