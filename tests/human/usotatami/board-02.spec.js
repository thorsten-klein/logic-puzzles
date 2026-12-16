// Usotatami, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMDAwMjAxMDAyNTIwMDMwMzA1MzA0MyJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[2,1,2,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[2,3,2,3]], remove: [] },
    // 3
    { hint: "Suppose the clue at B2 uses A2–C2. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,1,1,1]], remove: [] },
    // 4
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,0,4,0]], remove: [] },
    // 5
    { hint: "Suppose the clue at B4 uses B4–C4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[3,1,3,1]], remove: [] },
    // 6
    { hint: "Suppose the clue at D5 uses C5–D5. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,3,4,3]], remove: [] },
    // 7
    { hint: "Suppose the clue at E5 uses E2–E5. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,4,4,4]], remove: [] },
    // 8
    { hint: "Suppose the clue at D2 uses C2–D2. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,3,1,3]], remove: [] },
    // 9
    { hint: "Suppose the clue at D4 uses C4–D4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[3,3,3,3]], remove: [] },
    // 10
    { hint: "Suppose the clue at B1 uses A1–B1. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,0,0,2]], remove: [] },
    // 11
    { hint: "Suppose the clue at C3 uses C2–C4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,2,4,2]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,1]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
