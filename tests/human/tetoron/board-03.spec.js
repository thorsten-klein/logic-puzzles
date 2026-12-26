// Tetoron, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetoron', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidGV0b3JvbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsNSw1LDAsMCw1LDAsMCwyLDIsMywwLDAsMCwwLDAsMywwLDIsMCw1LDAsMCwzLDQsMyw1LDUsNSwwLDQsMiwwLDAsMCwzIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 2
    { hint: "A6 has only this room left: A6 B6 C6 D6.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 3
    { hint: "A1 has only this room left: A1 B1 B2 C2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 4
    { hint: "B1 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 5
    { hint: "A6 has only this room left: A6 B6 C6 D6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 6
    { hint: "C5 has only these rooms left: B3 B4 B5 C5, or B4 B5 C5 C6, or B5 C5 C6 D6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 7
    { hint: "C5 has only these rooms left: B3 B4 B5 C5, or B4 B5 C5 C6, or B5 C5 C6 D6.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 8
    { hint: "B6 has only this room left: A6 B6 C6 D6.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 9
    { hint: "B6 has only this room left: A6 B6 C6 D6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 10
    { hint: "C5 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 11
    { hint: "C6 has only this room left: A6 B6 C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 12
    { hint: "D6 has only this room left: A6 B6 C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 13
    { hint: "D6 has only this room left: A6 B6 C6 D6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 14
    { hint: "B1 has only this room left: A1 B1 B2 C2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 15
    { hint: "A2 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 16
    { hint: "B2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 17
    { hint: "B2 has only this room left: A1 B1 B2 C2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 18
    { hint: "C2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 19
    { hint: "C2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "C2 has only this room left: A1 B1 B2 C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 21
    { hint: "C1 has only these rooms left: C1 D1 E1 D2, or C1 D1 D2 D3, or C1 D1 E1 E2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 22
    { hint: "A2 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 23
    { hint: "A3 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 24
    { hint: "A3 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 25
    { hint: "B3 has only these rooms left: B3 B4 C4 B5, or B3 B4 A5 B5, or B3 B4 B5 C5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 26
    { hint: "A4 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 27
    { hint: "B3 has only these rooms left: B3 B4 C4 B5, or B3 B4 A5 B5, or B3 B4 B5 C5.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[43,2]] },
    // 28
    { hint: "A4 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 29
    { hint: "A5 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 30
    { hint: "B4 has only these rooms left: B3 B4 C4 B5, or B3 B4 B5 C5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 31
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 32
    { hint: "No room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 33
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 34
    { hint: "D1 has only these rooms left: C1 D1 E1 D2, or C1 D1 E1 E2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 35
    { hint: "E1 has only these rooms left: C1 D1 E1 D2, or C1 D1 E1 E2.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 36
    { hint: "F1 has only these rooms left: F1 E2 F2 F3, or F1 F2 F3 F4, or F1 F2 E3 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 37
    { hint: "F2 has only these rooms left: F1 E2 F2 F3, or F1 F2 F3 F4, or F1 F2 E3 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 38
    { hint: "No room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 39
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: C1 D1 E1 E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 43
    { hint: "C3 has only this room left: D2 C3 D3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 44
    { hint: "B4 has only this room left: B3 B4 B5 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 45
    { hint: "C4 has only this room left: D2 C3 D3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 46
    { hint: "B5 has only this room left: B3 B4 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1 E1 E2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 48
    { hint: "E1 has only this room left: C1 D1 E1 E2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 49
    { hint: "D2 has only this room left: D2 C3 D3 C4.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: F1 F2 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 51
    { hint: "E3 has only this room left: F1 F2 E3 F3.\nEvery room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 52
    { hint: "F3 has only this room left: F1 F2 E3 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 53
    { hint: "E4 has only these rooms left: D4 E4 F4 D5, or D4 E4 F4 E5.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 54
    { hint: "F5 has only this room left: E5 F5 E6 F6.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 55
    { hint: "E6 has only this room left: E5 F5 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 56
    { hint: "F5 has only this room left: E5 F5 E6 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: D4 E4 F4 D5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
