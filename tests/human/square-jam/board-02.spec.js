// Square Jam, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 3
    { hint: "E1 has only this room left: E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 4
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 5
    { hint: "A1 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 6
    { hint: "B1 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 7
    { hint: "A1 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 8
    { hint: "A2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 9
    { hint: "A2 has only this room left: A1 B1 A2 B2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 10
    { hint: "B2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 11
    { hint: "B2 has only this room left: A1 B1 A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 12
    { hint: "B1 has only this room left: A1 B1 A2 B2.\nEvery room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3 E3 D4 E4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "C2 has only these rooms left: C1 D1 C2 D2, or C2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 15
    { hint: "D2 has only these rooms left: C1 D1 C2 D2, or D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 E3 D4 E4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 17
    { hint: "D5 has only these rooms left: D4 E4 D5 E5, or D5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 19
    { hint: "D5 has only this room left: D5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 20
    { hint: "E5 has only this room left: E5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
