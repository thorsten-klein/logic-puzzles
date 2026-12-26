// Heki, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDQsNCwwLDMsMCwwLDAsMCwwLDIsMCwzLDAsMywzLDAsMywwLDAsMCwwLDMsMCwyLDMsMCwwLDAsMywwIn19',
  steps: [
    // 1
    { hint: "A2 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3, or A1 A2 B2 C2 A3 B3.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 2
    { hint: "A6 has only these rooms left: B3 B4 A5 B5 A6 B6, or B3 A4 B4 A5 A6 B6, or A4 B4 A5 B5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 3
    { hint: "B6 has only these rooms left: B3 B4 A5 B5 A6 B6, or B3 A4 B4 A5 A6 B6, or A4 B4 A5 B5 A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 4
    { hint: "A2 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3, or A1 A2 B2 C2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 5
    { hint: "A3 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3, or A1 A2 B2 C2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 6
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 7
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 C2 C3 D3 C4 C5.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 9
    { hint: "A1 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3, or A1 A2 B2 C2 A3 B3.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 10
    { hint: "B1 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[31,2]] },
    // 11
    { hint: "A1 has only these rooms left: A1 B1 A2 B2 A3 B3, or A1 B1 A2 B2 C2 A3.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 C2 C3 D3 C4 C5.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 13
    { hint: "C1 has only these rooms left: C1 C2 C3 D3 C4 C5, or C1 C2 C3 A4 B4 C4.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 14
    { hint: "B2 has only this room left: A1 B1 A2 B2 A3 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 15
    { hint: "C2 has only these rooms left: C1 C2 C3 D3 C4 C5, or C1 C2 C3 A4 B4 C4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 16
    { hint: "A3 has only this room left: A1 B1 A2 B2 A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[10,2]] },
    // 17
    { hint: "B3 has only this room left: A1 B1 A2 B2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 18
    { hint: "B3 has only this room left: A1 B1 A2 B2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 19
    { hint: "B2 has only this room left: A1 B1 A2 B2 A3 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 20
    { hint: "C2 has only these rooms left: C1 C2 C3 D3 C4 C5, or C1 C2 C3 A4 B4 C4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 21
    { hint: "C3 has only these rooms left: C1 C2 C3 D3 C4 C5, or C1 C2 C3 A4 B4 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 22
    { hint: "C4 has only these rooms left: C1 C2 C3 D3 C4 C5, or C1 C2 C3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 23
    { hint: "A5 has only these rooms left: D3 D4 A5 B5 C5 D5, or A4 B4 A5 B5 A6 B6, or A5 B5 C5 D5 E5 F5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 24
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 D2 E2 E3 E4 E5.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 26
    { hint: "No room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 27
    { hint: "Every room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 28
    { hint: "E1 has only these rooms left: E1 F1 F2 F3 F4 F5, or E1 F1 F2 D3 E3 F3.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 29
    { hint: "E1 has only these rooms left: E1 F1 F2 F3 F4 F5, or E1 F1 F2 D3 E3 F3.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 30
    { hint: "F2 has only these rooms left: E1 F1 F2 F3 F4 F5, or E1 F1 F2 D3 E3 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 31
    { hint: "F2 has only these rooms left: E1 F1 F2 F3 F4 F5, or E1 F1 F2 D3 E3 F3.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 32
    { hint: "E2 has only these rooms left: D1 D2 E2 E3 E4 E5, or D1 D2 E2 E3 D4 E4, or D1 D2 E2 E3 E4 F4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 33
    { hint: "D3 has only these rooms left: C1 C2 C3 D3 C4 C5, or D3 D4 A5 B5 C5 D5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 34
    { hint: "F3 has only this room left: E1 F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 35
    { hint: "E3 has only these rooms left: D1 D2 E2 E3 E4 E5, or D1 D2 E2 E3 D4 E4, or D1 D2 E2 E3 E4 F4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[46,2]] },
    // 36
    { hint: "F3 has only this room left: E1 F1 F2 F3 F4 F5.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 37
    { hint: "F4 has only this room left: E1 F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 38
    { hint: "F4 has only this room left: E1 F1 F2 F3 F4 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 39
    { hint: "F5 has only this room left: E1 F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 40
    { hint: "F5 has only this room left: E1 F1 F2 F3 F4 F5.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 41
    { hint: "D6 has only these rooms left: D4 D5 C6 D6 E6 F6, or C5 D5 C6 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 42
    { hint: "E5 has only this room left: D1 D2 E2 E3 E4 E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 43
    { hint: "E5 has only this room left: D1 D2 E2 E3 E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 44
    { hint: "C6 has only these rooms left: D4 D5 C6 D6 E6 F6, or C5 D5 C6 D6 E6 F6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 45
    { hint: "E6 has only these rooms left: D4 D5 C6 D6 E6 F6, or C5 D5 C6 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A4 B4 A5 B5 A6 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 47
    { hint: "C3 has only this room left: C1 C2 C3 D3 C4 C5.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 48
    { hint: "B5 has only this room left: A4 B4 A5 B5 A6 B6.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 49
    { hint: "D3 has only this room left: C1 C2 C3 D3 C4 C5.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 50
    { hint: "A4 has only this room left: A4 B4 A5 B5 A6 B6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 51
    { hint: "B4 has only this room left: A4 B4 A5 B5 A6 B6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 52
    { hint: "C4 has only this room left: C1 C2 C3 D3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 53
    { hint: "C5 has only this room left: C1 C2 C3 D3 C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 54
    { hint: "C5 has only this room left: C1 C2 C3 D3 C4 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 55
    { hint: "A5 has only this room left: A4 B4 A5 B5 A6 B6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 56
    { hint: "B5 has only this room left: A4 B4 A5 B5 A6 B6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[55,2]] },
    // 57
    { hint: "D5 has only this room left: D4 D5 C6 D6 E6 F6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 D5 C6 D6 E6 F6.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
