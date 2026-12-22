// Obitaru, board 04 (size 11), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('obitaru', 4, {
  size: 11,
  id: 'eyJ2IjoxLCJnIjoib2JpdGFydSIsImQiOnsibiI6MTEsImciOiIuLi4uLi4uLi4uLi5vLi4uLi4uLm8uLjMuLm9vLi5vMy4ub28uM28uLi5vLi4uLi4uLi4uLi4uLm8uLi5vLm8uby4uM28ubyouLi4xLi5vLi4uLi4uLi4uLi4uLi4uLi5vLi4ubypvLm8qLm8uLi4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Only one loop can pass through the white circle at J6.",
      add: [[63,64,65,74,76,85,86,87]], remove: [] },
    // 2
    { hint: "Only one loop can pass through the white circle at J4.",
      add: [[19,20,21,30,32,41,42,43]], remove: [] },
    // 3
    { hint: "Only one loop can pass through the white circle at F4.",
      add: [[25,26,27,36,38,47,48,49]], remove: [] },
    // 4
    { hint: "A loop A2–C6 would leave no loop for the black circle at B7.\nOnly one loop fits around the black circle at B3.",
      add: [[11,12,13,22,24,33,34,35]], remove: [] },
    // 5
    { hint: "A loop A6–E8 would leave no loop for the black circle at F7.\nOnly one loop fits around the black circle at B7.",
      add: [[55,56,57,66,68,77,78,79]], remove: [] },
    // 6
    { hint: "A loop E6–H9 would leave no loop for the black circle at G10.\nOnly one loop fits around the black circle at F7.",
      add: [[59,60,61,62,70,73,81,82,83,84]], remove: [] },
    // 7
    { hint: "Only one loop can pass through the white circle at F10.",
      add: [[93,94,95,96,104,107,115,116,117,118]], remove: [] },
    // 8
    { hint: "Only one loop can pass through the white circle at D10.",
      add: [[89,90,91,100,102,111,112,113]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
