// Yunikumaka, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImIiOiIwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwiYyI6IjAwMDAwMDAwMDAxMDEwMDAwMDEwMDAwMDAiLCJlIjoiMywxNCwyNCwyNiwyNywyOCJ9fX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 3
    { hint: "Every room that can hold D1 also holds D2: they share a room.",
      set: [[23,2]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 C2 D2 D3.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "E1 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 6
    { hint: "D2 has only these rooms left: D1 C2 D2 D3, or D1 D2 D3 E3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "D2 has only these rooms left: D1 C2 D2 D3, or D1 D2 D3 E3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 8
    { hint: "D3 has only these rooms left: D1 C2 D2 D3, or D1 D2 D3 E3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 9
    { hint: "D3 has only these rooms left: D1 C2 D2 D3, or D1 D2 D3 E3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 10
    { hint: "E2 has only this room left: E1 E2 E3 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 11
    { hint: "D3 has only this room left: D1 C2 D2 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 12
    { hint: "E3 has only this room left: E1 E2 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 13
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 14
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 15
    { hint: "D4 has only these rooms left: D4 C5 D5 E5, or D4 B5 C5 D5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 17
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 18
    { hint: "A5 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 19
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 20
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 21
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 22
    { hint: "Every room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 24
    { hint: "C2 has only this room left: D1 C2 D2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[6,2]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A2 A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 27
    { hint: "D5 has only this room left: D4 C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 29
    { hint: "A1 has only this room left: A1 B1 B2 B3.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 30
    { hint: "B1 has only this room left: A1 B1 B2 B3.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 31
    { hint: "B3 has only this room left: A1 B1 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 32
    { hint: "B4 has only these rooms left: C3 B4 C4 C5, or C3 B4 C4 B5.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[13,2]] },
    // 33
    { hint: "A3 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 34
    { hint: "A4 has only this room left: A2 A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C3 B4 C4 B5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
