// Sukima, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCwwLDEsMCwxLDAsMCwwLDAsMCwwLDEsMCwwLDAsMSwwLDAsMCwxLDAsMCIsIngiOiIwMTAwMDAxMDAwMDEwMDAxMTAwMDEwMDAxIn19',
  steps: [
    // 1
    { hint: "E1 has only these rooms left: none (it stays outside), or E1 E2 E3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "A2 has only this room left: A1 A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 D1 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "D1 has only these rooms left: C1 D1 C2, or none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 D1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 14
    { hint: "C5 has only this room left: B5 C5 D5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 15
    { hint: "D4 has only this room left: C3 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
