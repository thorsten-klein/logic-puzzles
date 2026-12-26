// Heki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjIsMiwwLDAsMCwwLDAsMCwwLDMsMCwzLDAsMywyLDAsMCwwLDAsMCwwLDAsMiwyLDQsMywwLDAsMCwwLDAsMiwwLDIsMCwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 3
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 4
    { hint: "No room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 5
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 6
    { hint: "E6 has only these rooms left: E4 E5 F5 D6 E6 F6, or F4 E5 F5 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 7
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 8
    { hint: "Every room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 9
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 10
    { hint: "Every room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 12
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 A2 B2 C2 A3 B3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 15
    { hint: "F2 has only these rooms left: F1 F2 D3 E3 F3 F4, or F1 F2 D3 E3 F3 E4, or F1 F2 C3 D3 E3 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: A4 B4 C4 A5 B5 A6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A4 B4 C4 A5 B5 A6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D4 E4 C5 D5 B6 C6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 19
    { hint: "E5 has only these rooms left: E4 E5 F5 D6 E6 F6, or F4 E5 F5 D6 E6 F6.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 20
    { hint: "E5 has only these rooms left: E4 E5 F5 D6 E6 F6, or F4 E5 F5 D6 E6 F6.\nEvery room that can hold E5 also holds E6: they share a room.",
      set: [[58,2]] },
    // 21
    { hint: "F5 has only these rooms left: E4 E5 F5 D6 E6 F6, or F4 E5 F5 D6 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: D4 E4 C5 D5 B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 24
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 25
    { hint: "Every room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 27
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: A1 A2 B2 C2 A3 B3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 29
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 30
    { hint: "Every room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 32
    { hint: "D2 has only these rooms left: B1 C1 D1 E1 D2 E2, or B1 C1 D1 D2 E2 E3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 33
    { hint: "E1 has only this room left: B1 C1 D1 E1 D2 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 34
    { hint: "E2 has only this room left: B1 C1 D1 E1 D2 E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 35
    { hint: "D1 has only this room left: B1 C1 D1 E1 D2 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 36
    { hint: "Every room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 A2 B2 C2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 38
    { hint: "A3 has only this room left: A1 A2 B2 C2 A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 39
    { hint: "B3 has only this room left: A1 A2 B2 C2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 40
    { hint: "B2 has only this room left: A1 A2 B2 C2 A3 B3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 41
    { hint: "A4 has only this room left: A4 B4 C4 A5 B5 A6.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 42
    { hint: "C4 has only this room left: A4 B4 C4 A5 B5 A6.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 43
    { hint: "C4 has only this room left: A4 B4 C4 A5 B5 A6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 44
    { hint: "B4 has only this room left: A4 B4 C4 A5 B5 A6.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 45
    { hint: "A2 has only this room left: A1 A2 B2 C2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 46
    { hint: "A4 has only this room left: A4 B4 C4 A5 B5 A6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 47
    { hint: "B4 has only this room left: A4 B4 C4 A5 B5 A6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 48
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 49
    { hint: "E3 has only these rooms left: F1 F2 C3 D3 E3 F3, or C3 D3 E3 D4 D5 D6.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 50
    { hint: "F3 has only this room left: F1 F2 C3 D3 E3 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 51
    { hint: "C5 has only these rooms left: C3 D3 D4 E4 C5 D5, or C3 D3 D4 C5 D5 D6, or D4 E4 C5 D5 B6 C6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 52
    { hint: "E3 has only this room left: F1 F2 C3 D3 E3 F3.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 53
    { hint: "F4 has only this room left: F4 E5 F5 D6 E6 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 54
    { hint: "E5 has only this room left: F4 E5 F5 D6 E6 F6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: F1 F2 C3 D3 E3 F3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 56
    { hint: "D5 has only this room left: D4 E4 C5 D5 B6 C6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
