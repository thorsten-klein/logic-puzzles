// Jemini, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwzLDAsMCwwLDQsMCwxLDAsMCw0LDAsMCwwLDAsMCwwLDAsMSwwLDQsMCwxLDAsMCw0LDAsNCwwLDAsNCwwLDQsMCwxLDAiLCJ4IjoiMCwzLDQsNiw3LDEwLDExLDE1LDE2LDE5LDIyLDIzLDI0LDI1LDI2LDI3LDI4LDMyLDMzLDQzLDUxLDUzIn19',
  steps: [
    // 1
    { hint: "B1 has only these rooms left: B1, or B1 C1, or B1 C1 D1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 2
    { hint: "F5 has only this room left: F5 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 3
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 4
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 5
    { hint: "Every room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 6
    { hint: "Every room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: F1 F2 F3 F4, or F1 F2 E3 F3 F4.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only these rooms left: C2 C3 C4, or C2 C3 C4 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "Every room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 12
    { hint: "A2 has only these rooms left: A1 A2 B2, or A1 A2 B2 B3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 13
    { hint: "A3 has only these rooms left: A3 A4, or A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B4 B5 C5 B6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E1 D2 E2 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C2 C3 C4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 19
    { hint: "Every room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 D2 E2 D3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 21
    { hint: "E3 has only these rooms left: E3 E4, or E3 E4 E5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E1 D2 E2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B4 B5 C5 B6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
