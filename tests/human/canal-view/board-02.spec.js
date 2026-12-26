// Canal View, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('canal-view', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2FuYWwtdmlldyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAuLi4uLi4uMzAuLi4uLi4uMi4uLi4uLjQuNC4uMy4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[6,2]] },
    // 2
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[1,2]] },
    // 3
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[14,1]] },
    // 4
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[3,2]] },
    // 5
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[15,2]] },
    // 6
    { hint: "This 0 already sees enough shaded cells this way. The next cell must be white.",
      set: [[10,2]] },
    // 7
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[18,1],[12,1]] },
    // 8
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[30,1]] },
    // 9
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[25,1]] },
    // 10
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[28,1]] },
    // 11
    { hint: "Suppose C1 is a shaded cell.\nNow C1 and A3 can no longer connect. So C1 is a white cell.",
      set: [[2,2]] },
    // 12
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[20,1]] },
    // 13
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[7,1]] },
    // 14
    { hint: "Suppose E1 is a shaded cell.\nNow E1 and B2 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose F1 is a shaded cell.\nNow F1 and B2 can no longer connect. So F1 is a white cell.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose F2 is a shaded cell.\nNow B2 and F2 can no longer connect. So F2 is a white cell.",
      set: [[11,2]] },
    // 17
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[23,1]] },
    // 18
    { hint: "This 2 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[16,1]] },
    // 19
    { hint: "Suppose B3 is a white cell.\nNow B2 and A3 can no longer connect. So B3 is a shaded cell.",
      set: [[13,1]] },
    // 20
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose D4 is a white cell.\nNow B2 and E3 can no longer connect. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 22
    { hint: "Suppose E4 is a white cell.\nNow B2 and E3 can no longer connect. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 23
    { hint: "A 2×2 block may not be fully shaded.",
      set: [[27,2]] },
    // 24
    { hint: "This 4 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[32,1]] },
    // 25
    { hint: "This 3 can not see enough shaded cells in the other directions. These cells must be shaded.",
      set: [[35,1]] },
    // 26
    { hint: "Suppose B6 is a white cell.\nNow B2 and B5 can no longer connect. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 27
    { hint: "Suppose D6 is a white cell.\nNow B2 and B5 can no longer connect. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 28
    { hint: "Suppose E6 is a white cell.\nNow B2 and B5 can no longer connect. So E6 is a shaded cell.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
