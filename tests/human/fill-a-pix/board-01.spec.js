// Fill-a-Pix, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fill-a-pix', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlsbC1hLXBpeCIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLjAuMi4uLi4uMS4uLi4uLi42MS41Li4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[2,2],[3,2],[4,2],[7,2],[8,2],[9,2]] },
    // 2
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[13,1],[14,1],[18,1],[19,1],[23,1],[24,1]] },
    // 3
    { hint: "Compare the 1 and the 5. Their shared cells settle the cells only the 5 sees: they must all be filled.",
      set: [[21,1],[22,1]] },
    // 4
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[15,2],[16,2],[20,2]] },
    // 5
    { hint: "This 5 needs every open cell around it to be filled.",
      set: [[17,1]] },
    // 6
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[5,2],[6,2],[10,2],[11,2],[12,2]] },
    // 7
    { hint: "This 2 needs every open cell around it to be filled.",
      set: [[0,1],[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
