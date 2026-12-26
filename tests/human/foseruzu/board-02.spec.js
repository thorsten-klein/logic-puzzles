// Foseruzu, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('foseruzu', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZm9zZXJ1enUiLCJkIjp7InIiOjYsImMiOjYsImciOiIzLDAsMCwzLDQsMCwwLDAsMywwLDAsMCwwLDAsMCw0LDAsMCwyLDAsMCwwLDAsNCwwLDQsNCw0LDAsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "A5 has only these rooms left: A3 A4 B4 A5, or A5 A6 B6 C6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 2
    { hint: "A1 has only these rooms left: A1 B1 A2 A3, or A1 B1 A2 B2, or A1 B1 C1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 3
    { hint: "A4 has only this room left: A3 A4 B4 A5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 4
    { hint: "B4 has only this room left: A3 A4 B4 A5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 5
    { hint: "B5 has only these rooms left: B5 A6 B6 C6, or B5 B6 C6 D6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 6
    { hint: "B4 has only this room left: A3 A4 B4 A5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 7
    { hint: "B4 has only this room left: A3 A4 B4 A5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 8
    { hint: "A1 has only these rooms left: A1 B1 A2 A3, or A1 B1 A2 B2, or A1 B1 C1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 9
    { hint: "A4 has only this room left: A3 A4 B4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 10
    { hint: "A5 has only this room left: A3 A4 B4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 11
    { hint: "A6 has only these rooms left: B5 A6 B6 C6, or C5 A6 B6 C6, or A6 B6 C6 D6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 12
    { hint: "B6 has only these rooms left: B5 A6 B6 C6, or C5 A6 B6 C6, or A6 B6 C6 D6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 13
    { hint: "B5 has only this room left: B5 A6 B6 C6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 14
    { hint: "C6 has only this room left: B5 A6 B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 15
    { hint: "C6 has only this room left: B5 A6 B6 C6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 16
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 17
    { hint: "Every room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 18
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 19
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: C1 D1 C2 D2, or D1 E1 D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 B4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D1 E1 D2 D3, or E1 E2 D3 E3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B3 C3 C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 25
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 29
    { hint: "E1 has only this room left: E1 E2 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 30
    { hint: "E2 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 31
    { hint: "E2 has only this room left: E1 E2 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 32
    { hint: "E3 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 33
    { hint: "F2 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 34
    { hint: "F3 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 35
    { hint: "F4 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 36
    { hint: "F4 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 38
    { hint: "B3 has only these rooms left: C1 C2 B3 C3, or B2 B3 C3 C4, or B3 C3 C4 C5.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 D6 E6 F6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 41
    { hint: "A2 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 42
    { hint: "B2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 43
    { hint: "B1 has only this room left: A1 B1 A2 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 44
    { hint: "A3 has only this room left: A3 A4 B4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 45
    { hint: "C4 has only this room left: B3 C3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 47
    { hint: "C1 has only these rooms left: C1 D1 C2 D2, or C1 D1 D2 D3.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 48
    { hint: "C2 has only this room left: C1 D1 C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 49
    { hint: "D2 has only this room left: C1 D1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 50
    { hint: "C1 has only this room left: C1 D1 C2 D2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 51
    { hint: "C3 has only this room left: B3 C3 C4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 53
    { hint: "D4 has only this room left: D4 E4 E5 F5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 54
    { hint: "D3 has only this room left: E1 E2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 55
    { hint: "E4 has only this room left: D4 E4 E5 F5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 56
    { hint: "E5 has only this room left: D4 E4 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 57
    { hint: "E5 has only this room left: D4 E4 E5 F5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 58
    { hint: "F5 has only this room left: D4 E4 E5 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
