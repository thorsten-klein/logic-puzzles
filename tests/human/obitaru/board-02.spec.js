// Obitaru, board 02 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('obitaru', 2, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoib2JpdGFydSIsImQiOnsibiI6OCwiZyI6Ii4uLi4uLi4uLi4uLi5vLi4uby5vbypvLi4qLi5vLi4uLi4uLi4uLi4uLi4uLi4qLi4ubzIuLi4uLi4uLi5vLi4ifX0',
  steps: [
    // 1
    { hint: "A loop C4–E8 would leave no loop for the black circle at F3.\nOnly one loop fits around the black circle at D7.",
      add: [[42,43,44,45,50,53,58,59,60,61]], remove: [] },
    // 2
    { hint: "Only one loop can pass through the white circle at E3.",
      add: [[12,13,14,20,22,28,29,30]], remove: [] },
    // 3
    { hint: "Only one loop fits around the black circle at G6.",
      add: [[36,37,38,39,44,47,52,53,54,55]], remove: [] },
    // 4
    { hint: "Only one loop can pass through the white circle at D3.",
      add: [[16,17,18,19,24,27,32,33,34,35]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
