// Renkatsu, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIyLDMsNSwxLDIsMiw0LDEsMiwxLDEsMSwyLDQsNSwyLDIsMiwxLDMsMyw0LDEsMywzLDMsMSwyLDQsMywxLDIsNCw0LDEsNSJ9fQ',
  steps: [
    // 1
    { hint: "F1 has only this room left: F1 F2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "E2 has only these rooms left: E1 E2, or E2, or E2 E3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 3
    { hint: "E2 has only these rooms left: E1 E2, or E2, or E2 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "D1 has only these rooms left: A1 B1 C1 D1 A2, or D1, or D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 5
    { hint: "F1 has only this room left: F1 F2.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 6
    { hint: "F3 has only these rooms left: F3 E4 F4, or F3 E4 F4 E5, or F3 D4 E4 F4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "F2 has only this room left: F1 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 8
    { hint: "F3 has only these rooms left: F3 E4 F4, or F3 E4 F4 E5, or F3 D4 E4 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 9
    { hint: "F4 has only these rooms left: F3 E4 F4, or F3 E4 F4 E5, or F3 D4 E4 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 10
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 11
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 12
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 13
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 14
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 E1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 17
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 18
    { hint: "C1 has only these rooms left: A1 B1 C1 A2 B2, or A1 B1 C1 B2 B3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 19
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 21
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only these rooms left: C2 D2 B3 C3 B4, or C2 C3 C4 D4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 C4 D4 C5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: B5 A6 B6 C6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 26
    { hint: "B5 has only these rooms left: B5 A6 B6, or B5 A6 B6 C6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 27
    { hint: "A5 has only these rooms left: A2 A3 A4 A5, or A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: D3 C4 D4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 29
    { hint: "D6 has only this room left: D5 F5 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 30
    { hint: "D5 has only these rooms left: E4 D5 E5 F5, or E4 D5 E5 F5 F6, or D5 F5 D6 E6 F6.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 31
    { hint: "E6 has only this room left: D5 F5 D6 E6 F6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 32
    { hint: "E6 has only this room left: D5 F5 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 F5 D6 E6 F6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 34
    { hint: "D5 has only this room left: D5 F5 D6 E6 F6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: F3 E4 F4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 36
    { hint: "F5 has only this room left: D5 F5 D6 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 C1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 39
    { hint: "A2 has only these rooms left: A1 B1 A2 B2, or A1 B1 C1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 40
    { hint: "B2 has only these rooms left: A1 B1 A2 B2, or A1 B1 C1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 41
    { hint: "B3 has only these rooms left: C2 D2 B3 C3 C4, or C2 D2 B3 C3 B4, or C2 B3 C3 C4 C5.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 42
    { hint: "C6 has only this room left: B5 A6 B6 C6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 43
    { hint: "A1 has only these rooms left: A1 B1 A2 B2, or A1 B1 C1 A2 B2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C2 D2 B3 C3 B4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 45
    { hint: "D3 has only this room left: D3 C4 D4 C5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 D2 B3 C3 B4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 47
    { hint: "C2 has only these rooms left: C2 D2 B3 C3 B4, or C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 48
    { hint: "C4 has only this room left: D3 C4 D4 C5.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 49
    { hint: "B3 has only this room left: C2 D2 B3 C3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 50
    { hint: "C4 has only this room left: D3 C4 D4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
