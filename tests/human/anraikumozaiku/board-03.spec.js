// Anraikumozaiku, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('anraikumozaiku', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYW5yYWlrdW1vemFpa3UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMSwwLDEsMCwwLDEsMCwwLDAsMCwxLDAsMCwxLDEsMSwxLDAsMSwwLDEsMCwwLDEsMSwxLDAsMSwwLDAsMCwwLDAsMCIsIngiOiIwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDEifX0',
  steps: [
    // 1
    { hint: "E3 has only these rooms left: E2 E3, or E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 2
    { hint: "E3 has only these rooms left: E2 E3, or E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 3
    { hint: "C5 has only these rooms left: C5, or C5 C6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 4
    { hint: "C5 has only these rooms left: C5, or C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 5
    { hint: "C6 has only this room left: C5 C6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 6
    { hint: "A4 has only these rooms left: A4, or A4 A5, or A4 A5 A6.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 7
    { hint: "E3 has only these rooms left: E2 E3, or E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 8
    { hint: "C5 has only these rooms left: C5, or C5 C6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only these rooms left: A1 B1 C1 D1, or C1 D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 12
    { hint: "A1 has only these rooms left: A1 B1 A2 B2, or A1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 13
    { hint: "B1 has only these rooms left: A1 B1 A2 B2, or B1 B2, or B1 B2 B3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C2 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5 E6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 E5 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 22
    { hint: "C2 has only this room left: C2 C3 C4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 23
    { hint: "C3 has only this room left: C2 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 25
    { hint: "A1 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 26
    { hint: "B2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 27
    { hint: "A2 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 31
    { hint: "A5 has only these rooms left: A5 B5, or A5 B5 A6 B6.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 32
    { hint: "A6 has only this room left: A5 B5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
