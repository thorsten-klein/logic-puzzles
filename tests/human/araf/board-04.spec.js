// Araf, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('araf', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJhZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsNywwLDQsMiwwLDAsMywxLDAsMSwyLDQsMCw2LDQsMyw0LDIsMCw1LDAsNCw2LDQsMCwwLDQsMSwwLDQsMSwyLDEsMCwzIn19',
  steps: [
    // 1
    { hint: "F2 has only this room left: F1 F2 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 2
    { hint: "E3 has only this room left: E2 E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 3
    { hint: "E3 has only this room left: E2 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 4
    { hint: "F4 has only these rooms left: F4 F5 E6 F6, or F4 E5 F5, or F4 E5 F5 E6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 5
    { hint: "E1 has only these rooms left: C1 D1 E1, or D1 E1 D2, or D1 E1 F1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 6
    { hint: "E3 has only this room left: E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 7
    { hint: "F3 has only this room left: F1 F2 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 8
    { hint: "A6 has only these rooms left: B5 A6 B6, or A6 B6.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 9
    { hint: "A6 has only these rooms left: B5 A6 B6, or A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 10
    { hint: "B6 has only these rooms left: B5 A6 B6, or A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 11
    { hint: "F2 has only this room left: F1 F2 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 12
    { hint: "F4 has only these rooms left: F4 F5 E6 F6, or F4 E5 F5, or F4 E5 F5 E6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 13
    { hint: "E4 has only these rooms left: D4 E4 E5, or E4 E5, or E4 E5 E6.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 14
    { hint: "E5 has only these rooms left: D4 E4 E5, or E4 E5, or E4 E5 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 15
    { hint: "F5 has only this room left: F4 F5 E6 F6.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 16
    { hint: "F5 has only this room left: F4 F5 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 17
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 18
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 E1 D2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 D2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 21
    { hint: "D1 has only these rooms left: D1 E1 D2, or D1 C2 D2, or D1 D2 E2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 22
    { hint: "D3 has only these rooms left: B3 C3 D3 B4 B5, or B3 C3 D3 B4 D4.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 23
    { hint: "F1 has only this room left: F1 F2 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 C1 A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 E1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 27
    { hint: "D1 has only this room left: D1 E1 D2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 28
    { hint: "E2 has only this room left: E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 B1 C1 A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 30
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 32
    { hint: "A5 has only these rooms left: B3 C3 B4 A5 B5, or A4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 33
    { hint: "B5 has only these rooms left: B3 C3 B4 A5 B5, or A4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 34
    { hint: "B6 has only this room left: A6 B6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 35
    { hint: "D3 has only this room left: B3 C3 D3 B4 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 36
    { hint: "D4 has only this room left: B3 C3 D3 B4 D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 37
    { hint: "D4 has only this room left: B3 C3 D3 B4 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 38
    { hint: "D4 has only this room left: B3 C3 D3 B4 D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 C3 D3 B4 D4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 40
    { hint: "C4 has only this room left: C4 C5 C6.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 41
    { hint: "C5 has only this room left: C4 C5 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 42
    { hint: "C5 has only this room left: C4 C5 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 43
    { hint: "D5 has only these rooms left: D5 D6, or D5 D6 E6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D5 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 A2 A3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 46
    { hint: "B1 has only these rooms left: A1 B1 C1 A2 A3, or A1 B1 C1 A2 C2, or A1 B1 C1 C2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 47
    { hint: "Every room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 A2 A3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 49
    { hint: "A1 has only this room left: A1 B1 C1 A2 A3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 50
    { hint: "A3 has only this room left: A1 B1 C1 A2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 51
    { hint: "A2 has only this room left: A1 B1 C1 A2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 52
    { hint: "A4 has only this room left: A4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 53
    { hint: "B5 has only this room left: A4 A5 B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 55
    { hint: "B2 has only this room left: B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 56
    { hint: "C2 has only this room left: B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 57
    { hint: "C3 has only this room left: B3 C3 D3 B4 D4.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 58
    { hint: "B3 has only this room left: B3 C3 D3 B4 D4.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 59
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
