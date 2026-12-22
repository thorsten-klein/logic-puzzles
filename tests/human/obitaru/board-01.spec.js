// Obitaru, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('obitaru', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoib2JpdGFydSIsImQiOnsibiI6NiwiZyI6Ii4uLi4uLi5vLi4qLi4qLi4uLi4uby4uLi5vLi4wLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only one loop can pass through the white circle at C4.",
      add: [[6,7,8,12,14,18,20,24,25,26]], remove: [] },
    // 2
    { hint: "A loop D1–F4 would leave no loop for the black circle at E5.\nOnly one loop fits around the black circle at E2.",
      add: [[3,4,5,9,11,15,16,17]], remove: [] },
    // 3
    { hint: "Only one loop fits around the black circle at E5.",
      add: [[21,22,23,27,29,33,34,35]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
