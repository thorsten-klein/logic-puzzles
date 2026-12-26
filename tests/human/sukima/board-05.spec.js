// Sukima, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukima', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3VraW1hIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwwLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAiLCJ4IjoiMDAxMDAxMDEwMDAwMTExMDAwMDAwMDAwMDAxMTExMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "A4 has only these rooms left: A4 A5 A6, or A4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 2
    { hint: "A6 has only these rooms left: A4 A5 A6, or none (it stays outside).\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 3
    { hint: "A1 has only this room left: A1 B1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 4
    { hint: "A1 has only this room left: A1 B1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 5
    { hint: "A4 has only these rooms left: A4 A5 A6, or A4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 6
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only these rooms left: none (it stays outside), or E1 E2 F2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only these rooms left: none (it stays outside), or E3 E4 F4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only these rooms left: none (it stays outside), or E3 E4 F4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: B4 C4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 11
    { hint: "E4 has only these rooms left: E3 E4 F4, or F3 E4 F4.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 13
    { hint: "A5 has only this room left: A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 15
    { hint: "D2 has only these rooms left: C2 D2 D3, or D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 17
    { hint: "E2 has only these rooms left: E1 E2 F2, or E2 F2 F3.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[9,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E1 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C2 D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 C4 D4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 22
    { hint: "B5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
