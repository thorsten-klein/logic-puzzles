// Heki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwyLDAsMywwLDIsMCwwLDAsNCwyLDAsMywwLDAsMCwwLDIsMCwwLDQsMywwLDAsNCwzLDAsMCwwLDMsMCwwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 2
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 3
    { hint: "Every room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 4
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 5
    { hint: "Every room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 6
    { hint: "Every room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 8
    { hint: "D1 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 9
    { hint: "D1 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 10
    { hint: "E1 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 11
    { hint: "E2 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "E2 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 13
    { hint: "E2 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 14
    { hint: "E3 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 15
    { hint: "D3 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 16
    { hint: "E3 has only these rooms left: D1 E1 F1 E2 D3 E3, or D1 E1 E2 D3 E3 D4, or D1 E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 17
    { hint: "F2 has only these rooms left: F1 F2 F3 F4 F5 F6, or F1 F2 F3 D4 E4 F4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 18
    { hint: "F5 has only these rooms left: F1 F2 F3 F4 F5 F6, or E4 C5 D5 E5 F5 F6, or C5 D5 E5 F5 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 E2 D3 E3 D4.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 20
    { hint: "F1 has only these rooms left: F1 F2 F3 F4 F5 F6, or F1 F2 F3 D4 E4 F4.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2 A3 B3 B4 C4.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 22
    { hint: "C2 has only this room left: A1 B1 C1 C2 D2 C3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 23
    { hint: "C2 has only this room left: A1 B1 C1 C2 D2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 24
    { hint: "C3 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 25
    { hint: "C3 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 26
    { hint: "C3 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 27
    { hint: "A2 has only these rooms left: A1 A2 B2 A3 B3 B4, or A2 B2 A3 B3 A4 B4, or A2 B2 A3 B3 B4 C4.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 28
    { hint: "B1 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 29
    { hint: "B1 has only this room left: A1 B1 C1 C2 D2 C3.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 30
    { hint: "C1 has only this room left: A1 B1 C1 C2 D2 C3.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 31
    { hint: "A2 has only these rooms left: A1 A2 B2 A3 B3 B4, or A2 B2 A3 B3 A4 B4, or A2 B2 A3 B3 B4 C4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 32
    { hint: "A3 has only these rooms left: A1 A2 B2 A3 B3 B4, or A2 B2 A3 B3 A4 B4, or A2 B2 A3 B3 B4 C4.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 33
    { hint: "B6 has only these rooms left: A4 A5 B5 A6 B6 C6, or D4 C5 D5 B6 C6 D6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 34
    { hint: "C4 has only these rooms left: A2 B2 A3 B3 B4 C4, or A4 C4 A5 B5 C5 A6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 35
    { hint: "B2 has only these rooms left: A1 A2 B2 A3 B3 B4, or A2 B2 A3 B3 A4 B4, or A2 B2 A3 B3 B4 C4.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 36
    { hint: "D3 has only this room left: D1 E1 E2 D3 E3 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 37
    { hint: "D4 has only this room left: D1 E1 E2 D3 E3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 38
    { hint: "F4 has only this room left: F1 F2 F3 F4 F5 F6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 39
    { hint: "C6 has only this room left: A4 A5 B5 A6 B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 40
    { hint: "D4 has only this room left: D1 E1 E2 D3 E3 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 41
    { hint: "C6 has only this room left: A4 A5 B5 A6 B6 C6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 42
    { hint: "D6 has only this room left: E4 C5 D5 E5 D6 E6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 43
    { hint: "E6 has only this room left: E4 C5 D5 E5 D6 E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 44
    { hint: "E4 has only these rooms left: E4 C5 D5 E5 D6 E6, or E4 C5 D5 E5 F5 F6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 45
    { hint: "F4 has only this room left: F1 F2 F3 F4 F5 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 46
    { hint: "E5 has only this room left: E4 C5 D5 E5 D6 E6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 47
    { hint: "E5 has only this room left: E4 C5 D5 E5 D6 E6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[58,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5 B5 A6 B6 C6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 49
    { hint: "A3 has only these rooms left: A1 A2 B2 A3 B3 B4, or A2 B2 A3 B3 B4 C4.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 50
    { hint: "A4 has only these rooms left: A4 A5 B5 A6 B6 C6, or A4 C4 A5 B5 C5 A6, or A4 A5 B5 C5 D5 A6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A4 A5 B5 A6 B6 C6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 52
    { hint: "C4 has only this room left: A2 B2 A3 B3 B4 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 53
    { hint: "C5 has only this room left: E4 C5 D5 E5 D6 E6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 54
    { hint: "D5 has only this room left: E4 C5 D5 E5 D6 E6.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 55
    { hint: "A6 has only this room left: A4 A5 B5 A6 B6 C6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 56
    { hint: "B5 has only this room left: A4 A5 B5 A6 B6 C6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 57
    { hint: "D5 has only this room left: E4 C5 D5 E5 D6 E6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1 C2 D2 C3.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
