// Canal View, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLjAzLjMuLi4uNC4uLi4uLi4uLi4uMy4ifX0',
  steps: [
    // 1
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[8,2]] },
    // 2
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[2,2]] },
    // 3
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[9,1],[14,1],[19,1]] },
    // 4
    { hint: "This 3 already sees enough shaded cells this way. The next cell must be white.",
      set: [[24,2]] },
    // 5
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[1,1]] },
    // 6
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[5,1]] },
    // 7
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[7,1]] },
    // 8
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[12,1]] },
    // 9
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[22,1]] },
    // 10
    { hint: "Suppose A1 is a white cell.\nNow B1 and A2 can no longer connect. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nNow A1 and C2 can no longer connect. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nNow A1 and C2 can no longer connect. So A4 is a shaded cell.",
      set: [[15,1]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow A1 and C2 can no longer connect. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 14
    { hint: "Suppose D3 is a white cell.\nThen B4 and B5 are shaded cells, since this 4 can not see enough shaded cells in the other directions. These cells must be shaded.\nNow a rule is broken at B4, C4, B5 and C5: A 2×2 block may not be fully shaded. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 15
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[18,2]] },
    // 16
    { hint: "This 4 already sees enough shaded cells this way. The next cell must be white.",
      set: [[16,2]] },
    // 17
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[21,1],[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
