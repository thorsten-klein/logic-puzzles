// Mubunanba, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mubunanba', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibXVidW5hbmJhIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDEsMCwwLDIsMSwwLDEsMCwwLDEsMCwxLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 4
    { hint: "A5 has only this room left: B4 A5 B5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 5
    { hint: "A5 has only this room left: B4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 6
    { hint: "B5 has only this room left: B4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 7
    { hint: "C5 has only these rooms left: D4 C5 D5, or C5 D5 E5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 8
    { hint: "C5 has only these rooms left: D4 C5 D5, or C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 9
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 A3 A4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 12
    { hint: "A1 has only these rooms left: none (it stays outside), or A1 B1 B2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 14
    { hint: "C2 has only these rooms left: none (it stays outside), or C2 C3 C4, or C2 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 17
    { hint: "B3 has only these rooms left: C2 B3 C3, or B3 C3 B4, or B3 C3 D3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[9,2]] },
    // 18
    { hint: "C3 has only these rooms left: C2 B3 C3, or B3 C3 B4, or B3 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 19
    { hint: "C4 has only these rooms left: D3 C4 D4, or B4 C4 D4, or C4 D4 E4.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[14,2]] },
    // 20
    { hint: "D5 has only this room left: C5 D5 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 21
    { hint: "D5 has only this room left: C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 22
    { hint: "E5 has only this room left: C5 D5 E5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: B3 C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 24
    { hint: "D2 has only these rooms left: none (it stays outside), or D2 E2 E3.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A2 A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B4 A5 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 C3 D3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 30
    { hint: "C3 has only this room left: B3 C3 D3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[10,2]] },
    // 31
    { hint: "D3 has only this room left: B3 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 32
    { hint: "D4 has only this room left: C4 D4 E4.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 33
    { hint: "E3 has only this room left: D2 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
