// Yunikumaka, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwieCI6eyJiIjoiMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMTAwMTEwIiwiYyI6IjEwMDEwMDAwMDAwMDAwMDEwMDEwMDAwMDAwMDAwMDAwMTAwMCIsImUiOiIwLDEsNCw5LDIzLDM4LDQxLDU1In19fQ',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2 C2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "A1 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2 C2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 3
    { hint: "A2 has only these rooms left: A1 A2 B2 A3, or A1 A2 B2 C2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[5,2]] },
    // 4
    { hint: "B1 has only this room left: B1 C1 C2 D2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 5
    { hint: "B1 has only this room left: B1 C1 C2 D2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 6
    { hint: "C1 has only this room left: B1 C1 C2 D2.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 7
    { hint: "C1 has only this room left: B1 C1 C2 D2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[32,2]] },
    // 8
    { hint: "B2 has only this room left: A1 A2 B2 A3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 9
    { hint: "C2 has only this room left: B1 C1 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 10
    { hint: "C2 has only this room left: B1 C1 C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 11
    { hint: "D2 has only this room left: B1 C1 C2 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "D1 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 13
    { hint: "D2 has only this room left: B1 C1 C2 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 14
    { hint: "D1 has only this room left: D1 E1 E2 E3.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 15
    { hint: "E1 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 16
    { hint: "E1 has only this room left: D1 E1 E2 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 17
    { hint: "E2 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 18
    { hint: "F1 has only these rooms left: F1 F2 F3 F4, or F1 F2 E3 F3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 19
    { hint: "A2 has only this room left: A1 A2 B2 A3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[36,2]] },
    // 20
    { hint: "A3 has only this room left: A1 A2 B2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 21
    { hint: "E2 has only this room left: D1 E1 E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 22
    { hint: "E3 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 23
    { hint: "E3 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 24
    { hint: "E3 has only this room left: D1 E1 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 25
    { hint: "F2 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 26
    { hint: "F3 has only this room left: F1 F2 F3 F4.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 27
    { hint: "F4 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 28
    { hint: "F4 has only this room left: F1 F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 30
    { hint: "Every room that can hold A5 also holds B5: they share a room.",
      set: [[20,2]] },
    // 31
    { hint: "A4 has only these rooms left: A4 B4 A5 B5, or A4 A5 B5 C5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 32
    { hint: "B5 has only these rooms left: A4 B4 A5 B5, or A4 A5 B5 C5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 33
    { hint: "B6 has only these rooms left: C4 C5 B6 C6, or C5 D5 B6 C6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 34
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[49,2]] },
    // 35
    { hint: "B5 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 36
    { hint: "A4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 37
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 C5 B6 C6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 39
    { hint: "C4 has only these rooms left: C3 D3 C4 C5, or C4 C5 B6 C6, or C4 C5 D5 E5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: C4 C5 B6 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C3 D3 D4 E4.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 42
    { hint: "D3 has only these rooms left: C3 D3 D4 D5, or C3 D3 D4 E4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[45,2]] },
    // 43
    { hint: "E5 has only these rooms left: E4 D5 E5 F5, or D5 E5 F5 F6.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 44
    { hint: "C5 has only this room left: C4 C5 B6 C6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[56,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: C3 D3 D4 E4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 46
    { hint: "D4 has only this room left: C3 D3 D4 E4.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 47
    { hint: "E4 has only this room left: C3 D3 D4 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
