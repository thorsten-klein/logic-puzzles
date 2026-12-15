// Fill-a-Pix, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fill-a-pix', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZmlsbC1hLXBpeCIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4uLi4uLi4uLi42LjEzLi4yLjAuLi4uLi43Li4uLjguLi45LjguLi4uLi44LjkuLjYuLjguNS4uLi4uLjkuLi4uLi4uNi4uNy4uMTQuLi42Li4uLi4zLjkuLi42LjMuLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[8,2],[9,2],[18,2],[19,2],[28,2],[29,2]] },
    // 2
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[24,1],[25,1],[26,1],[34,1],[35,1],[36,1],[44,1],[45,1],[46,1]] },
    // 3
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[2,2],[3,2],[4,2],[12,2],[13,2],[14,2],[22,2],[23,2]] },
    // 4
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[0,1],[1,1],[10,1],[11,1],[20,1],[21,1]] },
    // 5
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[30,1],[31,1],[32,1],[40,1],[41,1],[42,1]] },
    // 6
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[27,1],[37,1],[38,1],[47,1],[48,1]] },
    // 7
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[6,2],[7,2],[16,2],[17,2]] },
    // 8
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[15,1]] },
    // 9
    { hint: "This 3 already has 3 filled cells. The rest stay empty.",
      set: [[5,2]] },
    // 10
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[55,1],[56,1],[57,1]] },
    // 11
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[39,1],[49,1],[58,1],[59,1]] },
    // 12
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[50,1],[51,1],[52,1],[60,1],[61,1],[62,1],[70,1],[71,1],[72,1]] },
    // 13
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[68,1],[69,1],[78,1],[79,1]] },
    // 14
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[80,1],[81,1],[90,1],[91,1]] },
    // 15
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[77,1],[87,1],[88,1],[89,1],[97,1],[98,1],[99,1]] },
    // 16
    { hint: "This 3 already has 3 filled cells. The rest stay empty.",
      set: [[75,2],[76,2],[85,2],[86,2],[95,2],[96,2]] },
    // 17
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[82,1],[83,1],[92,1],[93,1]] },
    // 18
    { hint: "This 7 already has 7 filled cells. The rest stay empty.",
      set: [[63,2],[73,2]] },
    // 19
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[43,1],[53,1]] },
    // 20
    { hint: "This 5 already has 5 filled cells. The rest stay empty.",
      set: [[54,2],[64,2],[65,2]] },
    // 21
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[33,1]] },
    // 22
    { hint: "This 4 needs every open cell around it to be filled.",
      set: [[66,1],[67,1]] },
    // 23
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[74,2],[84,2]] },
    // 24
    { hint: "This 3 needs every open cell around it to be filled.",
      set: [[94,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
