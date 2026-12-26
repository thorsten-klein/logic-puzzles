// Foseruzu, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjYsImMiOjYsImciOiI0LDAsMCwwLDIsMCw0LDAsMCwwLDAsMCw0LDAsMCwwLDAsMCwwLDQsMywwLDAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "E1 has only this room left: D1 E1 F1 E2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 2
    { hint: "F1 has only this room left: D1 E1 F1 E2.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 3
    { hint: "E1 has only this room left: D1 E1 F1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 4
    { hint: "E2 has only this room left: D1 E1 F1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "E2 has only this room left: D1 E1 F1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 6
    { hint: "E2 has only this room left: D1 E1 F1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 7
    { hint: "F5 has only this room left: F4 E5 F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 8
    { hint: "F6 has only this room left: F4 E5 F5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 9
    { hint: "No room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 10
    { hint: "No room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 11
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 12
    { hint: "Every room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 13
    { hint: "B1 has only these rooms left: A1 B1 C1 C2, or A1 B1 C1 D1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 14
    { hint: "B1 has only these rooms left: A1 B1 C1 C2, or A1 B1 C1 D1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 15
    { hint: "Every room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 16
    { hint: "Every room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 C2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 18
    { hint: "C1 has only this room left: A1 B1 C1 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 19
    { hint: "C2 has only this room left: A1 B1 C1 C2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 20
    { hint: "C2 has only this room left: A1 B1 C1 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 21
    { hint: "C2 has only this room left: A1 B1 C1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 22
    { hint: "B2 has only these rooms left: A2 B2 B3 B4, or A2 B2 B3 C3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 23
    { hint: "B3 has only these rooms left: A2 B2 B3 B4, or A2 B2 B3 C3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 24
    { hint: "A3 has only these rooms left: A3 A4 B4 A5, or A3 A4 A5 A6, or A3 A4 A5 B5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 25
    { hint: "Every room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A2 B2 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 27
    { hint: "B3 has only this room left: A2 B2 B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 28
    { hint: "B4 has only this room left: A2 B2 B3 B4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 29
    { hint: "B4 has only this room left: A2 B2 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 30
    { hint: "B4 has only this room left: A2 B2 B3 B4.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 C4 B5 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 32
    { hint: "Every room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 34
    { hint: "D3 has only these rooms left: D1 D2 D3 D4, or D2 D3 D4 D5, or D2 D3 D4 E4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 35
    { hint: "C4 has only these rooms left: C3 C4 C5 C6, or C3 C4 B5 C5, or C3 C4 C5 D5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 36
    { hint: "C4 has only these rooms left: C3 C4 C5 C6, or C3 C4 B5 C5, or C3 C4 C5 D5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 37
    { hint: "Every room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 38
    { hint: "C5 has only these rooms left: C3 C4 B5 C5, or C3 C4 C5 D5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: F2 E3 F3 E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 A5 A6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 42
    { hint: "A5 has only this room left: A3 A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 43
    { hint: "A6 has only this room left: A3 A4 A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 44
    { hint: "C6 has only these rooms left: B5 B6 C6 D6, or D5 B6 C6 D6, or B6 C6 D6 E6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C3 C4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 E1 F1 E2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 48
    { hint: "D1 has only this room left: D1 E1 F1 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 49
    { hint: "D4 has only this room left: D2 D3 D4 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 50
    { hint: "D5 has only this room left: D2 D3 D4 D5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: F2 E3 F3 E4.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 52
    { hint: "E3 has only these rooms left: F2 E3 F3 E4, or E3 E4 E5 E6.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 53
    { hint: "F4 has only this room left: F4 E5 F5 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: F2 E3 F3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 55
    { hint: "E5 has only this room left: F4 E5 F5 F6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 56
    { hint: "E3 has only this room left: F2 E3 F3 E4.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 57
    { hint: "E5 has only this room left: F4 E5 F5 F6.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: C3 C4 B5 C5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
