// Obitaru, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('obitaru', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoib2JpdGFydSIsImQiOnsibiI6MTIsImciOiIuLi4uLi4uLi4uLi4uLi4qby4ubypvLi4uLm8uLm8uLi5vLi4uLi4uLi4uLi4uLi4uLi4uMm8uLm8zby4uLi4uLi4uLi4uLi4uLi4uLi4uLi5vLi5vLipvLi4uLi5vLi4uLi4uLm8zLm8uLi4uLi5vLi5vLi5vLi4ubypvLi4uLi5vMy4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Only one loop fits around the black circle at K11.",
      add: [[93,94,95,105,107,117,119,129,131,141,142,143]], remove: [] },
    // 2
    { hint: "A loop H1–J4 would leave no loop for the black circle at J5.\nOnly one loop fits around the black circle at I2.",
      add: [[7,8,9,19,21,31,32,33]], remove: [] },
    // 3
    { hint: "Only one loop can pass through the white circle at J7.",
      add: [[44,45,46,56,58,68,70,80,81,82]], remove: [] },
    // 4
    { hint: "Only one loop can pass through the white circle at I9.",
      add: [[89,90,91,92,101,104,113,114,115,116]], remove: [] },
    // 5
    { hint: "A loop D3–F7 would leave no loop for the black circle at C8.\nOnly one loop fits around the black circle at E5.",
      add: [[27,28,29,39,41,51,53,63,64,65]], remove: [] },
    // 6
    { hint: "Only one loop can pass through the white circle at C3.",
      add: [[2,3,4,14,16,26,28,38,39,40]], remove: [] },
    // 7
    { hint: "A loop A7–D10 would leave no loop for the black circle at C11.\nOnly one loop fits around the black circle at C8.",
      add: [[72,73,74,75,84,87,96,97,98,99]], remove: [] },
    // 8
    { hint: "Only one loop can pass through the white circle at D11.",
      add: [[109,110,111,121,123,133,134,135]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
