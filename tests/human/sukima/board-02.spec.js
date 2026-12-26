// Sukima, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMSwwLDAsMCwwLDAsMCwxLDEsMCIsIngiOiIwMTAwMTAwMTAwMDEwMDAwMTAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "B2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "C5 has only these rooms left: C4 D4 C5, or C4 B5 C5, or A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 3
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 4
    { hint: "E2 has only these rooms left: D1 D2 E2, or none (it stays outside).\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 5
    { hint: "D1 has only these rooms left: C1 D1 D2, or D1 D2 D3, or D1 D2 E2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[23,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C1 D1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 8
    { hint: "C3 has only these rooms left: C3 D3 C4, or C3 D3 D4, or C3 D3 E3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[10,2]] },
    // 9
    { hint: "D2 has only this room left: C1 D1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 10
    { hint: "D5 has only this room left: D4 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3 E3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C3 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 13
    { hint: "D3 has only this room left: C3 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[11,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A2 A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
