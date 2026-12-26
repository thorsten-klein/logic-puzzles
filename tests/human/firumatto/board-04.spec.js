// Firumatto, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCw0LDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDMsMCwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDEiLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A4 has only this room left: A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 2
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 3
    { hint: "A4 has only this room left: A4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 4
    { hint: "A4 has only this room left: A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 5
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only these rooms left: B1 B2 B3 B4, or B2, or B2 C2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only these rooms left: C3 C4 C5, or C4 C5 C6, or C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only these rooms left: C4 C5 C6, or C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only these rooms left: C2 C3, or C3, or C3 C4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only these rooms left: F2 F3 F4 F5, or F3 F4 F5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E5 E6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only these rooms left: C3 C4 C5, or C4 C5 C6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 21
    { hint: "C4 has only these rooms left: C3 C4 C5, or C4 C5 C6.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only these rooms left: F2 F3 F4 F5, or F3 F4 F5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only these rooms left: D2 D3 D4 D5, or D3 D4 D5 D6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 E1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 25
    { hint: "B1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 E1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 26
    { hint: "C1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 E1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 27
    { hint: "C1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 E1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 28
    { hint: "D1 has only these rooms left: A1 B1 C1 D1, or B1 C1 D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 B6.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D3 D4 D5 D6, or D3 E3.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E5 E6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 32
    { hint: "E5 has only this room left: E5 E6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[58,2]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: C2 D2, or D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only these rooms left: F1 F2, or F2 F3 F4 F5.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4 D5 D6.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3 F4 F5.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only these rooms left: A1 A2 A3, or A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only these rooms left: E1 E2 E3, or E2 E3, or E2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3 F4 F5.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 B6.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4 D5 D6.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: F2 F3 F4 F5.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4 B5 B6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4 D5 D6.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F2 F3 F4 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: A1 B1 C1 D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 D1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 50
    { hint: "C5 has only this room left: C4 C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 E2 E3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 D1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 E2 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A5 A6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B3 B4 B5 B6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
