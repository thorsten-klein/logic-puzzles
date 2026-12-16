// Usotatami, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('usotatami', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidXNvdGF0YW1pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDU0MDAwMDAyMDMzMzAwNjAwMDAxMDAwMjAyMDIyMjQyMDIwIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[5,2,5,2]], remove: [] },
    // 4
    { hint: "Suppose the clue at C5 uses B5–D5. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,2,4,2]], remove: [] },
    // 5
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,3,2]], remove: [] },
    // 6
    { hint: "Suppose the clue at F2 uses F1–F4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,5,1,5]], remove: [] },
    // 7
    { hint: "Suppose the clue at A3 uses A3–A4. Then the clue at C2 has no rectangle left. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,0,3,0]], remove: [] },
    // 8
    { hint: "Suppose the clue at C2 uses B2–D2. Then no rectangle can cover B3. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,2,1,2]], remove: [] },
    // 9
    { hint: "Suppose the clue at E5 uses E3–E5. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 10
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,3,4]], remove: [] },
    // 11
    { hint: "Suppose the clue at C1 uses C1. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,2,0,3]], remove: [] },
    // 12
    { hint: "Suppose the clue at D3 uses D2–D5. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[1,3,5,3]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[5,4,5,4]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,5,5,5]], remove: [] },
    // 15
    { hint: "Suppose the clue at B6 uses B2–B6. Then four rectangles would meet at one point. So it does not.\nSuppose the clue at B1 uses B1–B4. Then four rectangles would meet at one point. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,1,2,1]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,5,1]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
