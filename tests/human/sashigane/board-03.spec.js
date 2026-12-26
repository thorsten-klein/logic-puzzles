// Sashigane, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCw0MiwwLDAsMCwwLDAsNDEsNDEsNDAsMCwwLDAsMCw0LDAsNDAsMCwwLDEsMCw0MywwLDAsMCwwLDQsMCwwLDAsNDMsMCwwLDAsMCw4In19',
  steps: [
    // 1
    { hint: "B2 has only these rooms left: B2 B3 A4 B4, or B2 B3 B4 C4, or B2 A3 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "C2 has only these rooms left: C2 B3 C3, or C2 C3 D3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "C2 has only these rooms left: C2 B3 C3, or C2 C3 D3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "D2 has only these rooms left: C1 D1 D2, or D1 E1 D2, or D1 E1 F1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "D3 has only these rooms left: C2 C3 D3, or C3 D3 C4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "B2 has only these rooms left: B2 B3 A4 B4, or B2 B3 B4 C4, or B2 A3 B3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 7
    { hint: "C2 has only these rooms left: C2 B3 C3, or C2 C3 D3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 8
    { hint: "D3 has only these rooms left: C2 C3 D3, or C3 D3 C4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 9
    { hint: "D3 has only these rooms left: C2 C3 D3, or C3 D3 C4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 10
    { hint: "B2 has only these rooms left: B2 B3 A4 B4, or B2 B3 B4 C4, or B2 A3 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 11
    { hint: "C3 has only these rooms left: C2 C3 D3, or C3 D3 C4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 12
    { hint: "C3 has only these rooms left: C2 C3 D3, or C3 D3 C4.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 13
    { hint: "C2 has only this room left: C2 C3 D3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 14
    { hint: "C3 has only this room left: C2 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 15
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 16
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 17
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 19
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 20
    { hint: "No room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 21
    { hint: "Every room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 22
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 23
    { hint: "Every room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 24
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 26
    { hint: "D1 has only this room left: C1 D1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 28
    { hint: "Every room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3 B4 C4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 30
    { hint: "B3 has only these rooms left: B2 B3 A4 B4, or B2 B3 B4 C4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 31
    { hint: "B4 has only these rooms left: B2 B3 A4 B4, or B2 B3 B4 C4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A1 B1 A2 A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 33
    { hint: "B4 has only this room left: B2 B3 B4 C4.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 34
    { hint: "C4 has only this room left: B2 B3 B4 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 35
    { hint: "C5 has only these rooms left: B5 C5 C6, or C5 D5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 36
    { hint: "B6 has only this room left: B5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 37
    { hint: "C6 has only these rooms left: B5 C5 C6, or C5 D5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 39
    { hint: "E4 has only these rooms left: D4 E4 E5, or D4 E4 E5 E6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 40
    { hint: "D5 has only these rooms left: C5 D5 C6, or D5 D6 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 41
    { hint: "E5 has only these rooms left: D4 E4 E5, or D4 E4 E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 42
    { hint: "D6 has only these rooms left: F2 F3 F4 F5 D6 E6 F6, or D5 D6 E6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 43
    { hint: "E5 has only this room left: D4 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A1 B1 A2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 45
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 A6 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 47
    { hint: "C5 has only this room left: C5 D5 C6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 48
    { hint: "D5 has only this room left: C5 D5 C6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 49
    { hint: "E6 has only this room left: F2 F3 F4 F5 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 50
    { hint: "B5 has only this room left: B5 A6 B6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: E1 F1 E2 E3.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
