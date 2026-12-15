// Fill-a-Pix, board 02 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fill-a-pix', 2, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZmlsbC1hLXBpeCIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uLjAwLi40LjUuLi4uLi44Li4uMC42Li4uLjAuLi4uLi4uLjAuNS44NjMuLi4uLi4uLjMyLi4yLjMifX0',
  steps: [
    // 1
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[0,2],[1,2],[2,2],[8,2],[9,2],[10,2],[16,2],[17,2],[18,2]] },
    // 2
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[3,2],[11,2],[19,2]] },
    // 3
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[25,2],[26,2],[27,2],[33,2],[34,2],[35,2]] },
    // 4
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[20,1],[21,1],[28,1],[29,1],[36,1],[37,1]] },
    // 5
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[24,2],[32,2],[40,2],[41,2],[42,2]] },
    // 6
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[43,2],[49,2],[50,2],[51,2]] },
    // 7
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[38,1],[39,1],[46,1],[47,1],[54,1],[55,1]] },
    // 8
    { hint: "This 3 needs every open cell around it to be filled.",
      set: [[48,1],[56,1],[57,1]] },
    // 9
    { hint: "This 3 already has 3 filled cells. The rest stay empty.",
      set: [[58,2]] },
    // 10
    { hint: "This 2 needs every open cell around it to be filled.",
      set: [[59,1]] },
    // 11
    { hint: "Compare the 4 and the 5. Their shared cells settle the cells only the 5 sees: they must all be filled.",
      set: [[7,1],[15,1],[23,1]] },
    // 12
    { hint: "Compare the 4 and the 8. Their shared cells settle the cells only the 8 sees: they must all be filled.",
      set: [[30,1],[31,1]] },
    // 13
    { hint: "Compare the 5 and the 4. Their shared cells settle the cells only the 4 sees: they must all stay empty.",
      set: [[4,2],[5,2],[12,2],[13,2]] },
    // 14
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[14,1],[22,1]] },
    // 15
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[6,2]] },
    // 16
    { hint: "Compare the 5 and the 2. Their shared cells settle the cells only the 2 sees: they must all stay empty.",
      set: [[60,2],[61,2],[62,2]] },
    // 17
    { hint: "This 3 needs every open cell around it to be filled.",
      set: [[63,1]] },
    // 18
    { hint: "Compare the 8 and the 5. Their shared cells settle the cells only the 5 sees: they must all be filled.",
      set: [[44,1],[52,1]] },
    // 19
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[53,2]] },
    // 20
    { hint: "This 5 needs every open cell around it to be filled.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
