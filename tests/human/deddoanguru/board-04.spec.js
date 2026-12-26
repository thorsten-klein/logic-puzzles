// Deddoanguru, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('deddoanguru', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZGVkZG9hbmd1cnUiLCJkIjp7InIiOjYsImMiOjYsImciOiIyLDIsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMywwLDIsMCwyLDAsMCwwLDAsMCwyLDIsMiwwLDIsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: A1 A2 B2 A3, or A1 A2 A3 B3, or A1 A2 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A5 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 3
    { hint: "A5 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 4
    { hint: "A6 has only these rooms left: B4 B5 A6 B6, or A5 A6 B6, or B5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 5
    { hint: "B6 has only these rooms left: B4 B5 A6 B6, or A5 A6 B6, or B5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 6
    { hint: "A1 has only these rooms left: A1 A2 B2 A3, or A1 A2 A3 B3, or A1 A2 B2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 7
    { hint: "A5 has only this room left: A5 A6 B6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 8
    { hint: "B5 has only these rooms left: A3 B3 B4 B5, or B3 B4 C4 B5, or B4 C4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 9
    { hint: "B6 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 11
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 C3 D3 D4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 14
    { hint: "C2 has only these rooms left: B1 C1 C2, or B1 C1 D1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 C3 D3 D4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3 A4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 C3 D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 B3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 21
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 C3 D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: C5 D5 C6 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: C5 D5 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 26
    { hint: "B2 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 27
    { hint: "B1 has only these rooms left: B1 C1 C2, or B1 C1 D1 C2, or B1 C1 D1 D2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "C1 has only these rooms left: B1 C1 C2, or B1 C1 D1 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 30
    { hint: "D2 has only this room left: D2 C3 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 31
    { hint: "D3 has only this room left: D2 C3 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 32
    { hint: "D4 has only this room left: D2 C3 D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 34
    { hint: "A2 has only this room left: A1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 35
    { hint: "A3 has only these rooms left: A3 B3 A4, or A3 B3 B4 B5.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 37
    { hint: "E1 has only these rooms left: E1 F1 E2, or E1 F1 E2 F2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 39
    { hint: "F3 has only these rooms left: E3 F3 E4 F4, or E3 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 40
    { hint: "F4 has only these rooms left: E3 F3 E4 F4, or E3 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 41
    { hint: "E3 has only these rooms left: E3 F3 E4 F4, or E3 F3 F4.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 42
    { hint: "E6 has only these rooms left: E4 E5 E6 F6, or E5 F5 E6 F6, or E5 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 43
    { hint: "E5 has only these rooms left: E4 E5 E6 F6, or E5 F5 E6 F6, or E5 E6 F6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[58,2]] },
    // 44
    { hint: "F5 has only this room left: E5 F5 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 45
    { hint: "E4 has only this room left: E3 F3 E4 F4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 46
    { hint: "E4 has only this room left: E3 F3 E4 F4.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 47
    { hint: "E5 has only this room left: E5 F5 E6 F6.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 48
    { hint: "E3 has only this room left: E3 F3 E4 F4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3 A4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 50
    { hint: "A3 has only this room left: A3 B3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 51
    { hint: "Every room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
