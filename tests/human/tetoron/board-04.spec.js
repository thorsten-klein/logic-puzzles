// Tetoron, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetoron', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidGV0b3JvbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjMsMSwyLDAsNSwwLDQsMCwwLDAsMCwyLDAsMCwxLDIsMCwwLDAsMSwwLDAsMSwwLDAsMiwwLDQsMiwzLDEsMiwwLDAsMywxIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only these rooms left: B1 C1 B2 C2, or B1 C1 D1 D2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 5
    { hint: "F1 has only these rooms left: D1 E1 F1 F2, or E1 F1 E2 F2, or E1 F1 F2 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: B1 C1 D1 D2, or D2 E2 C3 D3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only these rooms left: A1 A2 A3 B3, or B3 B4 B5 C5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: C2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 11
    { hint: "Every room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 12
    { hint: "Every room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 17
    { hint: "A5 has only these rooms left: A4 A5 A6 B6, or A5 A6 B6 C6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 A2 B2 A3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only these rooms left: C4 D4 D5 E5, or C4 D4 E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: A4 A5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: C4 D4 E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 23
    { hint: "F4 has only this room left: F3 F4 F5 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 24
    { hint: "F5 has only this room left: F3 F4 F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 25
    { hint: "F6 has only this room left: F3 F4 F5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5 C6 D6 E6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 28
    { hint: "C1 has only these rooms left: B1 C1 D1 C2, or B1 C1 D1 D2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 30
    { hint: "D1 has only this room left: B1 C1 D1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 31
    { hint: "D2 has only this room left: B1 C1 D1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 32
    { hint: "C2 has only these rooms left: C2 C3 D3 C4, or C2 C3 D3 D4, or C2 C3 D3 E3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 33
    { hint: "C5 has only these rooms left: B3 B4 B5 C5, or B4 B5 C5 C6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 34
    { hint: "C3 has only these rooms left: C2 C3 D3 C4, or C2 C3 D3 D4, or C2 C3 D3 E3.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 A2 B2 A3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 36
    { hint: "B5 has only these rooms left: B3 B4 B5 C5, or B4 B5 C5 C6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 37
    { hint: "A2 has only these rooms left: A1 A2 B2 A3, or A1 A2 A3 A4.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 38
    { hint: "B3 has only this room left: B3 B4 B5 C5.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 39
    { hint: "C5 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 40
    { hint: "C6 has only these rooms left: D5 C6 D6 E6, or E5 C6 D6 E6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 41
    { hint: "D6 has only these rooms left: D5 C6 D6 E6, or E5 C6 D6 E6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 43
    { hint: "E1 has only these rooms left: E1 F1 E2 F2, or E1 F1 F2 F3.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 44
    { hint: "E2 has only this room left: E1 F1 E2 F2.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[9,2]] },
    // 45
    { hint: "F2 has only this room left: E1 F1 E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 46
    { hint: "E1 has only this room left: E1 F1 E2 F2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 47
    { hint: "F3 has only this room left: F3 F4 F5 F6.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 B2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 49
    { hint: "A2 has only this room left: A1 A2 B2 A3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 50
    { hint: "A4 has only this room left: A4 A5 A6 B6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3 D3 E3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 52
    { hint: "C4 has only these rooms left: C4 D4 E4 D5, or C4 D4 E4 E5.\nEvery room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 53
    { hint: "D3 has only this room left: C2 C3 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 54
    { hint: "E3 has only this room left: C2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 55
    { hint: "D3 has only this room left: C2 C3 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 56
    { hint: "D4 has only these rooms left: C4 D4 E4 D5, or C4 D4 E4 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C4 D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 58
    { hint: "E4 has only this room left: C4 D4 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 59
    { hint: "E5 has only this room left: C4 D4 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
