// Snake Pit, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('snake-pit', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic25ha2UtcGl0IiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMSwyLDAsMTUsMSwwLDAsMSwxNCwwLDEzLDIsMiwxLDIsMCwxNCwwLDAsMCwxLDAsMCwxMywwLDE1LDAsMTYsMSwwLDE2LDEsMSwwLDEsMSJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: A1 B1 C1 D1 E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "F1 has only these rooms left: F1 F2 F3, or F1 F2 E3 F3, or F1 E2 F2.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 A3 A4 A5 A6 B6.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2 C3 C4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4 D5 D6 E6.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 8
    { hint: "E2 has only this room left: F1 E2 F2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 9
    { hint: "E2 has only this room left: F1 E2 F2.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[9,2]] },
    // 10
    { hint: "F2 has only this room left: F1 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A2 A3 A4 A5 A6 B6.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 12
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 C5 C6.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 14
    { hint: "D5 has only these rooms left: D2 D3 D4 D5 C6 D6, or D2 D3 D4 D5 D6 E6, or D2 D3 D4 C5 D5 C6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 C2 C3 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 16
    { hint: "C3 has only these rooms left: C1 C2 C3 C4, or B2 C2 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 17
    { hint: "C4 has only these rooms left: C1 C2 C3 C4, or B2 C2 C3 C4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 18
    { hint: "C4 has only these rooms left: C1 C2 C3 C4, or B2 C2 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 19
    { hint: "C4 has only these rooms left: C1 C2 C3 C4, or B2 C2 C3 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 20
    { hint: "C5 has only these rooms left: D2 D3 D4 C5 D5 C6, or B3 B4 B5 C5 C6, or C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 21
    { hint: "B6 has only this room left: A2 A3 A4 A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 22
    { hint: "D6 has only these rooms left: D2 D3 D4 D5 D6 E6, or D6 E6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 23
    { hint: "D6 has only these rooms left: D2 D3 D4 D5 D6 E6, or D6 E6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 24
    { hint: "E6 has only these rooms left: D2 D3 D4 D5 D6 E6, or D6 E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 25
    { hint: "E6 has only these rooms left: D2 D3 D4 D5 D6 E6, or D6 E6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3 D4 D5 D6 E6.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 27
    { hint: "E3 has only these rooms left: E3 F3 E4 E5, or E3 F3 D4 E4.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 28
    { hint: "F3 has only these rooms left: E3 F3 E4 E5, or E3 F3 D4 E4.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 29
    { hint: "E3 has only these rooms left: E3 F3 E4 E5, or E3 F3 D4 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 30
    { hint: "E4 has only these rooms left: E3 F3 E4 E5, or E3 F3 D4 E4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 31
    { hint: "F4 has only these rooms left: F4 F5 F6, or F4 E5 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A2 A3 A4 A5 A6 B6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D2 D3 D4 D5 D6 E6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 34
    { hint: "E4 has only this room left: E3 F3 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 35
    { hint: "E5 has only this room left: E3 F3 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 36
    { hint: "F5 has only this room left: F4 F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A2 A3 A4 A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 38
    { hint: "B5 has only this room left: B3 B4 B5 C5 C6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 39
    { hint: "C5 has only this room left: B3 B4 B5 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 40
    { hint: "D5 has only this room left: D2 D3 D4 D5 D6 E6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 D1 E1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 42
    { hint: "A6 has only this room left: A2 A3 A4 A5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 43
    { hint: "A2 has only these rooms left: A2 A3 A4, or A2 A3 A4 A5, or A2 A3 A4 A5 A6 B6.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 44
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 D1 E1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 46
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 D1 E1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 48
    { hint: "C2 has only this room left: B2 C2 C3 C4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 50
    { hint: "D1 has only this room left: A1 B1 C1 D1 E1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 51
    { hint: "D2 has only these rooms left: D2 D3, or D2 D3 D4, or D2 D3 D4 D5 D6 E6.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2 C3 C4.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
