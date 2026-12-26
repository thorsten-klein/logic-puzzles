// Heyablock, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDIwMjAyMDAwMDAxMDIwMjAyMDMwMzA0MDIwMjAyMDMwMzA0MDIwMjAyMDMwMzA1MDUwNTA2MDMwMzA3MDcwNzA2IiwibiI6Ii0xLC0xLDEsLTEsLTEsMSwtMSwtMSIsInByZXNldCI6IjAwMDAyMjAwMjIyMjAwMDIyMjAwMDIwMjAwMjAwMDAwMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "Every room has at least one shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[1,2]] },
    // 3
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[3,2]] },
    // 4
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[22,1]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[28,2]] },
    // 6
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[27,1]] },
    // 7
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[33,2]] },
    // 8
    { hint: "Every room has at least one shaded cell.",
      set: [[32,1]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[31,2]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[7,1]] },
    // 11
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 12
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose A1 is a shaded cell.\nNow B1 and D1 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 14
    { hint: "Suppose A2 is a shaded cell.\nNow A1 and D1 can no longer connect. So A2 is a white cell.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose A3 is a shaded cell.\nNow A1 and D1 can no longer connect. So A3 is a white cell.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose C4 is a shaded cell.\nNow A1 and D1 can no longer connect. So C4 is a white cell.",
      set: [[20,2]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[19,1]] },
    // 18
    { hint: "Suppose A4 is a shaded cell.\nNow A1 and D1 can no longer connect. So A4 is a white cell.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose A5 is a shaded cell.\nNow A1 and D1 can no longer connect. So A5 is a white cell.",
      set: [[24,2]] },
    // 20
    { hint: "Suppose B5 is a shaded cell.\nNow A1 and D1 can no longer connect. So B5 is a white cell.",
      set: [[25,2]] },
    // 21
    { hint: "Suppose F5 is a shaded cell.\nNow A1 and E5 can no longer connect. So F5 is a white cell.",
      set: [[29,2]] },
    // 22
    { hint: "Every room has at least one shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
