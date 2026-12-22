// Obitaru, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('obitaru', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoib2JpdGFydSIsImQiOnsibiI6OSwiZyI6Ii5vLi4uLi4uLi4uLi4qLm8uLi4xLi4uby4uLi4uLi4uLi5vLi4uLi4uLm8qLi4ubzNvLm8uLi4uLm8uLi4uLi4uLi4uby4qLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "A loop A1–D5 would leave no loop for the black circle at E2.\nOnly one loop fits around the black circle at B3.",
      add: [[0,1,2,9,11,18,20,27,28,29]], remove: [] },
    // 2
    { hint: "Only one loop can pass through the white circle at D7.",
      add: [[38,39,40,47,49,56,57,58]], remove: [] },
    // 3
    { hint: "Only one loop can pass through the white circle at G2.",
      add: [[3,4,5,6,12,15,21,22,23,24]], remove: [] },
    // 4
    { hint: "A loop G4–I7 would leave no loop for the black circle at H8.\nOnly one loop fits around the black circle at H5.",
      add: [[33,34,35,42,44,51,52,53]], remove: [] },
    // 5
    { hint: "Only one loop can pass through the white circle at F8.",
      add: [[59,60,61,62,68,71,77,78,79,80]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
