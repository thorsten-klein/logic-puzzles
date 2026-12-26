// Deddoanguru, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjYsImMiOjYsImciOiIzLDAsMCwwLDAsMCwwLDAsMSwzLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwyLDEsMSwwLDIsMiwwLDAsMCwxLDEsMCwwLDEsMSJ9fQ',
  steps: [
    // 1
    { hint: "B6 has only these rooms left: B6, or B6 C6, or B6 C6 D6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 2
    { hint: "F6 has only these rooms left: F5 F6, or F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 3
    { hint: "A3 has only these rooms left: A3 A4 A5 A6, or A3 B3 B4 B5.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 4
    { hint: "D3 has only these rooms left: E1 E2 D3 E3, or E2 F2 D3 E3, or C3 D3 B4 C4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 5
    { hint: "D3 has only these rooms left: E1 E2 D3 E3, or E2 F2 D3 E3, or C3 D3 B4 C4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 6
    { hint: "B6 has only these rooms left: B6, or B6 C6, or B6 C6 D6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 7
    { hint: "D1 has only these rooms left: B1 C1 D1 D2, or C1 D1 E1 D2, or D1 E1 F1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 8
    { hint: "D2 has only these rooms left: B1 C1 D1 D2, or C1 D1 E1 D2, or D1 E1 F1 D2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 9
    { hint: "D2 has only these rooms left: B1 C1 D1 D2, or C1 D1 E1 D2, or D1 E1 F1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 10
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 12
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 13
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 14
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "Every room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 16
    { hint: "A1 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 17
    { hint: "B1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 18
    { hint: "B1 has only this room left: B1 C1 D1 D2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 19
    { hint: "C1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "C1 has only this room left: B1 C1 D1 D2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 21
    { hint: "D1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 22
    { hint: "F1 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 23
    { hint: "A1 has only this room left: A1 A2 B2 B3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 24
    { hint: "B2 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 25
    { hint: "E1 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 26
    { hint: "E2 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 27
    { hint: "F1 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 28
    { hint: "B2 has only this room left: A1 A2 B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 29
    { hint: "A3 has only this room left: A3 A4 A5 A6.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 30
    { hint: "B3 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 31
    { hint: "B3 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 32
    { hint: "E2 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 33
    { hint: "F2 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 34
    { hint: "A3 has only this room left: A3 A4 A5 A6.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 35
    { hint: "A4 has only this room left: A3 A4 A5 A6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 36
    { hint: "F3 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 37
    { hint: "F4 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 38
    { hint: "A4 has only this room left: A3 A4 A5 A6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 39
    { hint: "A5 has only this room left: A3 A4 A5 A6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 40
    { hint: "A5 has only this room left: A3 A4 A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 41
    { hint: "F5 has only this room left: F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 42
    { hint: "Every room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 44
    { hint: "D3 has only this room left: E1 E2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 45
    { hint: "E3 has only this room left: E1 E2 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 47
    { hint: "D4 has only these rooms left: D4 D5 E5 D6, or D4 D5 C6 D6, or D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 48
    { hint: "D5 has only these rooms left: D4 D5 E5 D6, or D4 D5 C6 D6, or D4 D5 E5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: C5 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 53
    { hint: "C6 has only these rooms left: D4 D5 C6 D6, or C5 C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 54
    { hint: "B4 has only this room left: B4 C4 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 55
    { hint: "C5 has only this room left: C5 C6 D6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 56
    { hint: "D5 has only this room left: D4 D5 E5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 57
    { hint: "D5 has only this room left: D4 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 58
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 59
    { hint: "E5 has only this room left: D4 D5 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
