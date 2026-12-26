// Renkatsu, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('renkatsu', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicmVua2F0c3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIyLDEsNCwzLDEsMSwzLDIsMiwyLDUsMiwxLDMsNCwzLDEsMiwzLDEsMiw0LDUsMiwxLDIsMSwxLDMsMSw0LDEsMywzLDIsMyJ9fQ',
  steps: [
    // 1
    { hint: "F1 has only these rooms left: F1, or F1 F2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 5
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 6
    { hint: "No room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 7
    { hint: "No room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 8
    { hint: "No room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F1 F2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: A1 A2 A3, or A2 B2 A3, or A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5 B5 A6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 12
    { hint: "A4 has only these rooms left: A4 A5 B5 A6, or A4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 13
    { hint: "A5 has only these rooms left: A4 A5 B5 A6, or A4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 14
    { hint: "B5 has only these rooms left: A4 A5 B5 A6, or A4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 15
    { hint: "A6 has only this room left: A4 A5 B5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "B6 has only this room left: B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 17
    { hint: "B5 has only these rooms left: A4 A5 B5 A6, or A4 A5 B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 18
    { hint: "B6 has only this room left: B6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 A3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 20
    { hint: "A1 has only this room left: A1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 21
    { hint: "A2 has only this room left: A1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 22
    { hint: "A2 has only this room left: A1 A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E1 D2 E2 C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 26
    { hint: "C2 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B2 B3 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 C5 C6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 29
    { hint: "Every room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E3 F3 D4 E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 31
    { hint: "D6 has only these rooms left: D4 E4 D5 D6 E6, or D4 D5 D6 E6, or D5 D6 E6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 32
    { hint: "E5 has only these rooms left: E3 F3 D4 E4 E5, or F4 E5 F5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 33
    { hint: "F6 has only this room left: F4 F5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 34
    { hint: "E5 has only these rooms left: E3 F3 D4 E4 E5, or F4 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 35
    { hint: "F4 has only these rooms left: F4 F5, or F4 F5 F6, or F4 E5 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E3 F3 D4 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 38
    { hint: "B2 has only this room left: B2 B3 B4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 39
    { hint: "B3 has only this room left: B2 B3 B4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 40
    { hint: "Every room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 C2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 42
    { hint: "E2 has only these rooms left: E1 D2 E2 D3 D4, or E1 D2 E2 C3 D3, or D2 E2 D3 D4 D5.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 43
    { hint: "C1 has only this room left: B1 C1 D1 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 44
    { hint: "Every room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: E1 D2 E2 C3 D3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 46
    { hint: "C3 has only this room left: E1 D2 E2 C3 D3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 47
    { hint: "D3 has only this room left: E1 D2 E2 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 48
    { hint: "D2 has only this room left: E1 D2 E2 C3 D3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: E3 F3 D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
