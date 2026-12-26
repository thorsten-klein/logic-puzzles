// Mubunanba, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDEsMCwwLDEsMCwxLDAsMSwwLDAsMiwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 5
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 6
    { hint: "No room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 7
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 8
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only these rooms left: none (it stays outside), or C2 D2 E2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: none (it stays outside), or A3 A4 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "A2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: D1 E1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 15
    { hint: "D1 has only these rooms left: none (it stays outside), or D1 E1 E2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B1 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 17
    { hint: "C2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 C4 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 C4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: D2 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 25
    { hint: "E4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4 B4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 27
    { hint: "B5 has only these rooms left: C4 B5 C5, or A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C3 C4 D4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 C4 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
