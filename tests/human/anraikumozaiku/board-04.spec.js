// Anraikumozaiku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMCwxLDEsMCwxLDEsMCwwLDAsMCwxLDAsMCwwLDEsMSwwLDEsMSwxLDAsMSwwLDAsMCwxLDEsMCwwLDEsMSwwLDEsMCIsIngiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDExMDAxMDEifX0',
  steps: [
    // 1
    { hint: "A2 has only these rooms left: A1 A2, or A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "F3 has only these rooms left: F1 F2 F3, or F2 F3, or F3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 3
    { hint: "E5 has only these rooms left: E4 E5, or E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 4
    { hint: "B6 has only these rooms left: B5 B6, or B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 5
    { hint: "A2 has only these rooms left: A1 A2, or A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 6
    { hint: "F4 has only these rooms left: E4 F4, or F4.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 7
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 8
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 10
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: F1 F2 F3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 15
    { hint: "F1 has only this room left: F1 F2 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 16
    { hint: "F2 has only this room left: F1 F2 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 17
    { hint: "F2 has only this room left: F1 F2 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 19
    { hint: "E4 has only this room left: E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only these rooms left: A4 B4 A5 B5, or B4 B5, or B5 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only these rooms left: A3, or A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 26
    { hint: "D3 has only these rooms left: D1 D2 D3, or D2 D3 D4, or D3 D4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 D3 D4.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 28
    { hint: "D2 has only this room left: D2 D3 D4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 29
    { hint: "D3 has only this room left: D2 D3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 31
    { hint: "A1 has only this room left: A1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 33
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 34
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 39
    { hint: "A4 has only these rooms left: A4 B4, or A4 B4 A5 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 40
    { hint: "A5 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B1 C1 B2 C2 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
