// Heyablock, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDAwMTAxMDEwMjAwMDEwMTAxMDIwMzAxMDEwMTA0MDMwNTA1MDUwNDA2MDUwNTA1MDciLCJuIjoiLTEsMSwtMSwtMSwtMSwxLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[20,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[24,1]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[15,2]] },
    // 4
    { hint: "Every room has at least one shaded cell.",
      set: [[10,1]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[5,2]] },
    // 6
    { hint: "Every room has at least one shaded cell.",
      set: [[0,1]] },
    // 7
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[1,2]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[11,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[19,2]] },
    // 10
    { hint: "Every room has at least one shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[9,2]] },
    // 12
    { hint: "Every room has at least one shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[3,2]] },
    // 14
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 15
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[21,2]] },
    // 16
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose B2 is a shaded cell.\nNow B1 and A2 can no longer connect. So B2 is a white cell.",
      set: [[6,2]] },
    // 18
    { hint: "Suppose D2 is a shaded cell.\nNow B1 and E2 can no longer connect. So D2 is a white cell.",
      set: [[8,2]] },
    // 19
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[7,1]] },
    // 20
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[2,2],[12,2]] },
    // 21
    { hint: "Suppose B4 is a shaded cell.\nNow B1 and A4 can no longer connect. So B4 is a white cell.",
      set: [[16,2]] },
    // 22
    { hint: "Suppose D4 is a shaded cell.\nNow B1 and E4 can no longer connect. So D4 is a white cell.",
      set: [[18,2]] },
    // 23
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
