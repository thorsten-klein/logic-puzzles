// Usotatami, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDQwMDMyMDQwMjAzMDMyMzAwMDIwMDMwMTAwMjAwMzAwMjQwIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,5,0,5]], remove: [] },
    // 2
    { hint: "Suppose the clue at D2 uses C2–E2. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,3,1,3]], remove: [] },
    // 3
    { hint: "Suppose the clue at B3 uses A3–B3. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[2,1,2,1]], remove: [] },
    // 4
    { hint: "Suppose the clue at E1 uses D1–E1. Then four rectangles would meet at one point. So it does not.\nOnly one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,0,3]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,4,0]], remove: [] },
    // 6
    { hint: "Suppose the clue at E1 uses E1. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,4,1,4]], remove: [] },
    // 7
    { hint: "Suppose the clue at D6 uses B6–D6. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
    // 8
    { hint: "Suppose the clue at B2 uses B2–C2. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,1,1,1]], remove: [] },
    // 9
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,2,5,2]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,5,1]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 12
    { hint: "Suppose the clue at D5 uses D5–F5. Then no rectangle can cover D4. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,3,4,3]], remove: [] },
    // 13
    { hint: "Suppose the clue at F2 uses F2–F5. Then no rectangle can cover D4. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,5,5,5]], remove: [] },
    // 14
    { hint: "Suppose the clue at E6 uses E6. Then no rectangle can cover D4. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,4,5,4]], remove: [] },
    // 15
    { hint: "Suppose the clue at D3 uses D3. Then no rectangle can cover D4. So it does not.\nSuppose the clue at D3 uses D3–D4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[2,3,2,4]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,3,3,4]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
