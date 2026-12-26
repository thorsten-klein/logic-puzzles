// Yunikumaka, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yunikumaka', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieXVuaWt1bWFrYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4Ijp7ImIiOiIwMTAxMDAwMDEwMDAxMDAwMTAwMDAwMDAwIiwiYyI6IjAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJlIjoiMTEsMTgsMjAsMzMsMzQsMzcifX19',
  steps: [
    // 1
    { hint: "A4 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 2
    { hint: "A5 has only these rooms left: C4 A5 B5 C5, or A5 B5 C5 D5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 3
    { hint: "B5 has only these rooms left: C4 A5 B5 C5, or A5 B5 C5 D5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 4
    { hint: "C1 has only these rooms left: C1 B2 C2 B3, or C1 A2 B2 C2.\nEvery room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 5
    { hint: "E1 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 6
    { hint: "E2 has only these rooms left: E1 E2 E3 E4, or E1 E2 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 7
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 9
    { hint: "B2 has only this room left: C1 B2 C2 B3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[5,2]] },
    // 10
    { hint: "A2 has only these rooms left: A1 A2 A3 A4, or A1 A2 A3 B3.\nEvery room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 11
    { hint: "B2 has only this room left: C1 B2 C2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 12
    { hint: "A3 has only this room left: A1 A2 A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 13
    { hint: "A3 has only this room left: A1 A2 A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 D4 D5 E5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 15
    { hint: "E3 has only this room left: E1 E2 E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 16
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 17
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 18
    { hint: "D3 has only these rooms left: D3 C4 D4 D5, or D3 D4 D5 E5.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[33,2]] },
    // 19
    { hint: "D4 has only these rooms left: D3 C4 D4 D5, or D3 D4 D5 E5.\nEvery room that can hold D4 also holds D5: they share a room.",
      set: [[38,2]] },
    // 20
    { hint: "C5 has only this room left: C4 A5 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 A5 B5 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
