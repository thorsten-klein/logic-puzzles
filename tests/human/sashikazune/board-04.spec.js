// Sashikazune, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDIsMCwwLDIsMCwwLDAsMCwwLDQsMiwxLDIsMCwwLDAsMywwLDEsMCwwLDAsNCwyLDIsMCwwLDAsMSwxLDIsMywxLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "A5 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 2
    { hint: "B6 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 3
    { hint: "C6 has only these rooms left: C4 D4 C5 C6, or C4 D4 E4 C5 C6, or C4 D4 E4 F4 C5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 4
    { hint: "F6 has only these rooms left: C5 D5 E5 F5 F6, or D5 E5 F5 F6, or E5 F5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 5
    { hint: "F5 has only these rooms left: C5 D5 E5 F5 F6, or D5 E5 F5 F6, or E5 F5 F6.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 6
    { hint: "B6 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 7
    { hint: "A6 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 8
    { hint: "A5 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 9
    { hint: "F5 has only these rooms left: C5 D5 E5 F5 F6, or D5 E5 F5 F6, or E5 F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 10
    { hint: "No room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 11
    { hint: "No room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 12
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 13
    { hint: "Every room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 14
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 15
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 16
    { hint: "Every room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 17
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 18
    { hint: "Every room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 19
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 21
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 23
    { hint: "B1 has only these rooms left: B1 B2 C2, or B1 B2 C2 D2, or B1 B2 C2 D2 E2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 24
    { hint: "B2 has only these rooms left: B1 B2 C2, or B1 B2 C2 D2, or B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 25
    { hint: "B2 has only these rooms left: B1 B2 C2, or B1 B2 C2 D2, or B1 B2 C2 D2 E2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 26
    { hint: "C2 has only these rooms left: B1 B2 C2, or B1 B2 C2 D2, or B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 27
    { hint: "C2 has only these rooms left: B1 B2 C2, or B1 B2 C2 D2, or B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 28
    { hint: "Every room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 29
    { hint: "Every room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 30
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 31
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 32
    { hint: "A4 has only these rooms left: A4 A5 A6 B6, or A4 B4 B5.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: A1 A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A4 B4 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 D4 E4 F4 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 D6 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 37
    { hint: "E2 has only this room left: B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 E1 F1 F2 F3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 39
    { hint: "D1 has only these rooms left: C1 D1 E1 F1 F2, or C1 D1 E1 F1 F2 F3.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B1 B2 C2 D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: A1 A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 42
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: A1 A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: A1 A2 A3 B3 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 B4 B5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 46
    { hint: "A4 has only this room left: A4 B4 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C4 D4 E4 F4 C5 C6.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 48
    { hint: "D5 has only this room left: D5 D6 E6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: C4 D4 E4 F4 C5 C6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
