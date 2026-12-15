// Hashiwokakero, board 03 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 3, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6OSwiYyI6OSwiaSI6IjE0LjUsMzIuNCw3Ny40LDgwLjMsMTAuMiw0NC41LDc0LjQsMTcuMywzMC4zLDU2LjIsNjYuMSwyNy4yLDQyLjMsNzIuMiw0NS4yLDI0LjEsNjAuMSwzOC4xIn19',
  steps: [
    // 1
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[0,1],[1,1],[4,1]] },
    // 2
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[3,1],[5,1]] },
    // 3
    { hint: "This 2 needs every bridge it can still get.",
      set: [[4,2]] },
    // 4
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[7,1],[14,1]] },
    // 5
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[9,1]] },
    // 6
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[18,1]] },
    // 7
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[11,1]] },
    // 8
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[15,1]] },
    // 9
    { hint: "This 5 needs every bridge it can still get.",
      set: [[5,2],[7,2]] },
    // 10
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[2,1],[6,1]] },
    // 11
    { hint: "This 5 needs every bridge it can still get.",
      set: [[1,2]] },
    // 12
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[12,1]] },
    // 13
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[17,1]] },
    // 14
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[20,1]] },
    // 15
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[16,1]] },
    // 16
    { hint: "This 4 needs every bridge it can still get.",
      set: [[6,2]] },
    // 17
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[8,1]] },
    // 18
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
