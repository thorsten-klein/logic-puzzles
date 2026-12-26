// Kapetto, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjMsMCwwLDAsMCwxLDIsMCwwLDEsMCwwLDAsMCwwLDIsMCwwLDAsMSwxLDAsMCw5LDEifX0',
  steps: [
    // 1
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "D2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "D2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "A3 has only these rooms left: none (it stays outside), or A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 9
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 10
    { hint: "D5 has only this room left: B3 C3 D3 B4 C4 D4 B5 C5 D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "A1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 12
    { hint: "C1 has only these rooms left: A1 B1 C1, or none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 13
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 14
    { hint: "E1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "A2 has only this room left: A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "C2 has only these rooms left: B2 C2, or none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 17
    { hint: "D2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 19
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 20
    { hint: "A5 has only this room left: A5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 21
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 22
    { hint: "A1 has only this room left: A1 B1 C1.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 23
    { hint: "B1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 24
    { hint: "B1 has only this room left: A1 B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 C2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
