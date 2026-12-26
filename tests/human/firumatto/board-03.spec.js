// Firumatto, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDEsMCwwLDAsMCwwLDAsMSwwLDAsMiwwLDAiLCJwcmVzZXQiOiIwMTAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 3
    { hint: "F4 has only this room left: F4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 4
    { hint: "A6 has only this room left: A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 5
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 6
    { hint: "C2 has only this room left: C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 7
    { hint: "F4 has only this room left: F4.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 8
    { hint: "F4 has only this room left: F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 9
    { hint: "A6 has only this room left: A6.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only these rooms left: B1 B2, or B1 B2 B3, or B1 B2 B3 B4.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only these rooms left: B1 B2, or B1 B2 B3, or B1 B2 B3 B4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only these rooms left: E2, or E2 E3 E4.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only these rooms left: C3 C4, or C3 C4 C5, or C3 C4 C5 C6.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D2 D3, or D2 D3 D4 D5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D2 D3, or D2 D3 D4 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only these rooms left: E2 E3 E4, or E3 E4 E5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only these rooms left: C3 C4, or C3 C4 C5, or C3 C4 C5 C6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only these rooms left: D2 D3 D4 D5, or D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 19
    { hint: "E4 has only these rooms left: E2 E3 E4, or E3 E4 E5, or E4 E5 E6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only these rooms left: A2 A3 A4 A5, or A3 A4 A5, or A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only these rooms left: B1 B2 B3, or B1 B2 B3 B4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only these rooms left: B1 B2 B3 B4, or B4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: B5 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only these rooms left: C3 C4 C5 C6, or C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only these rooms left: C3 C4 C5, or C3 C4 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D5 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 35
    { hint: "E4 has only these rooms left: E3 E4 E5, or E4 E5 E6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 B6.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E3 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only these rooms left: C1 D1 E1, or C1 D1 E1 F1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only these rooms left: C1 D1 E1, or C1 D1 E1 F1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only these rooms left: B1 B2 B3, or B1 B2 B3 B4.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only these rooms left: B1 B2 B3, or B1 B2 B3 B4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F2 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B1 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
