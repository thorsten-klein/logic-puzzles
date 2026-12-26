// Sashikazune, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMiwzLDEsMCwwLDAsMCwyLDAsMCwyLDIsMCwxLDIsNCwwLDAsMywwLDAsMCwyLDIsMCwwLDIsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "E1 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "E1 has only this room left: E1 F1 E2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 3
    { hint: "F1 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 4
    { hint: "E1 has only this room left: E1 F1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 5
    { hint: "E2 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "E2 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "E2 has only this room left: E1 F1 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 8
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 9
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 11
    { hint: "Every room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 12
    { hint: "Every room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 13
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 14
    { hint: "Every room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 15
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 16
    { hint: "Every room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 18
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 19
    { hint: "No room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 20
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 21
    { hint: "B3 has only these rooms left: B2 C2 B3, or C2 B3 C3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 22
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 23
    { hint: "Every room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 24
    { hint: "Every room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 25
    { hint: "B5 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 26
    { hint: "B5 has only this room left: B5 C5 C6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 27
    { hint: "C5 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 28
    { hint: "C5 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 29
    { hint: "C5 has only this room left: B5 C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 30
    { hint: "B6 has only this room left: A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 31
    { hint: "C6 has only this room left: B5 C5 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 33
    { hint: "B1 has only these rooms left: B1 C1 B2, or B1 C1 D1 B2, or B1 B2 C2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 34
    { hint: "B3 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 35
    { hint: "B3 has only this room left: C2 B3 C3.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 36
    { hint: "C3 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 37
    { hint: "D1 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 38
    { hint: "C3 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 39
    { hint: "Every room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 40
    { hint: "No room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 41
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 42
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 C1 D1 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 44
    { hint: "B1 has only these rooms left: B1 C1 B2, or B1 C1 D1 B2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 45
    { hint: "C2 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 46
    { hint: "C2 has only this room left: C2 B3 C3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 47
    { hint: "C2 has only this room left: C2 B3 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 48
    { hint: "D2 has only this room left: D2 D3 E3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 49
    { hint: "D3 has only this room left: D2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D5 E5 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: A1 A2 A3 A4 B4 C4 D4 E4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 52
    { hint: "D5 has only this room left: D5 E5 D6.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 53
    { hint: "E4 has only this room left: A1 A2 A3 A4 B4 C4 D4 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 54
    { hint: "E5 has only this room left: D5 E5 D6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
