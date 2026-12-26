// Raneko, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('raneko', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicmFuZWtvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMSwyLDAsMCwwLDAsMSwwLDQsMCwzLDAsMSwzLDAsNCwwLDEsMCwxLDAsMCwwLDEsMCIsIngiOiIuLi4uLi4uLi4yLi4uLi4uMy4uLi4uLi4yIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A2 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "B2 has only this room left: B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "B3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 5
    { hint: "C3 has only this room left: C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 6
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "D4 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "C5 has only this room left: A4 A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 9
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 10
    { hint: "B1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "B2 has only this room left: B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 12
    { hint: "C3 has only this room left: C3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 13
    { hint: "D3 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "A3 has only this room left: A2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 15
    { hint: "C3 has only this room left: C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 16
    { hint: "E3 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 17
    { hint: "C4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 18
    { hint: "D4 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 19
    { hint: "B1 has only this room left: B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 20
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 21
    { hint: "C1 has only this room left: B1 C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
