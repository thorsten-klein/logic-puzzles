// Fill-a-Pix, board 05 (size 15), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fill-a-pix', 5, {
  size: 15,
  id: 'eyJ2IjoxLCJnIjoiZmlsbC1hLXBpeCIsImQiOnsiciI6MTUsImMiOjE1LCJnIjoiLi4uMS41Li4uLi4uLi4uMC4uLi4uOS40LjAuLjAuLi4uMC4uLjguLi4uLi4uLi4uLi40Li44Li4uLi4uMC4uLi4uLi4uLi4wLi4wLi4wLjAuLjkuLi4uLi4uLjIuLi4uLi45Li4xLi4wLi4uMC4uLjguLi4uLi4uLi4zLjAuNS4uOS4uMi4uLjguLi40Li4uLi4uLjAuLjYuLjYuLi4uODYuLi4uLi4uLi4uLjguLi4uLjAuLi4uLjcuLi41Li4yLi4uLjAwLi4uMy4uNi4uMi4uLi4uLjMuLjAxLi4uLi4wIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[0,2],[1,2],[15,2],[16,2],[30,2],[31,2]] },
    // 2
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[5,1],[6,1],[7,1],[20,1],[21,1],[22,1],[35,1],[36,1],[37,1]] },
    // 3
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[9,2],[10,2],[11,2],[24,2],[25,2],[26,2],[39,2],[40,2],[41,2]] },
    // 4
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[12,2],[13,2],[14,2],[27,2],[28,2],[29,2],[42,2],[43,2],[44,2]] },
    // 5
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[17,2],[18,2],[19,2],[32,2],[33,2],[34,2],[47,2],[48,2],[49,2]] },
    // 6
    { hint: "This 5 needs every open cell around it to be filled.",
      set: [[4,1]] },
    // 7
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[2,2],[3,2]] },
    // 8
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[38,1],[52,1],[53,1],[54,1],[67,1],[68,1],[69,1]] },
    // 9
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[8,2],[23,2]] },
    // 10
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[51,1]] },
    // 11
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[45,2],[46,2],[60,2],[61,2],[75,2],[76,2]] },
    // 12
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[55,2],[56,2],[57,2],[70,2],[71,2],[72,2],[85,2],[86,2],[87,2]] },
    // 13
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[58,2],[59,2],[73,2],[74,2],[88,2],[89,2]] },
    // 14
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[62,2],[63,2],[77,2],[78,2],[91,2],[92,2],[93,2]] },
    // 15
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[64,2],[65,2],[79,2],[80,2],[94,2],[95,2]] },
    // 16
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[66,1],[81,1],[82,1],[83,1],[96,1],[97,1],[98,1]] },
    // 17
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[50,2]] },
    // 18
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[84,1],[99,1],[112,1],[113,1],[114,1]] },
    // 19
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[103,2],[104,2],[118,2],[119,2]] },
    // 20
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[107,2],[108,2],[109,2],[122,2],[123,2],[124,2]] },
    // 21
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[110,2],[125,2],[138,2],[139,2],[140,2]] },
    // 22
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[115,1],[128,1],[129,1],[130,1],[143,1],[144,1],[145,1]] },
    // 23
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[100,2],[101,2],[102,2],[116,2],[117,2]] },
    // 24
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[120,1],[121,1],[135,1],[136,1],[137,1],[150,1],[151,1],[152,1]] },
    // 25
    { hint: "This 3 already has 3 filled cells. The rest stay empty.",
      set: [[106,2]] },
    // 26
    { hint: "This 2 needs every open cell around it to be filled.",
      set: [[90,1],[105,1]] },
    // 27
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[132,2],[133,2],[134,2],[147,2],[148,2],[149,2],[162,2],[163,2],[164,2]] },
    // 28
    { hint: "This 2 needs every open cell around it to be filled.",
      set: [[131,1],[146,1]] },
    // 29
    { hint: "This 6 already has 6 filled cells. The rest stay empty.",
      set: [[165,2],[166,2],[167,2]] },
    // 30
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[153,1],[154,1],[155,1],[168,1],[169,1],[170,1]] },
    // 31
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[177,2],[178,2],[179,2],[192,2],[193,2],[194,2]] },
    // 32
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[180,2],[181,2],[182,2],[195,2],[196,2],[197,2],[210,2],[211,2],[212,2]] },
    // 33
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[183,2],[198,2],[213,2]] },
    // 34
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[184,1],[185,1],[199,1],[200,1]] },
    // 35
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[201,2],[202,2],[203,2],[216,2],[217,2],[218,2]] },
    // 36
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[208,2],[209,2],[223,2],[224,2]] },
    // 37
    { hint: "Compare the 8 and the 5. Their shared cells settle the cells only the 5 sees: they must all be filled.",
      set: [[141,1],[142,1]] },
    // 38
    { hint: "Compare the 8 and the 6. Their shared cells settle the cells only the 6 sees: they must all stay empty.",
      set: [[161,2],[176,2]] },
    // 39
    { hint: "Compare the 6 and the 8. Their shared cells settle the cells only the 8 sees: they must all be filled.",
      set: [[158,1],[173,1]] },
    // 40
    { hint: "Compare the 8 and the 3. Their shared cells settle the cells only the 3 sees: they must all stay empty.",
      set: [[215,2]] },
    // 41
    { hint: "This 3 needs every open cell around it to be filled.",
      set: [[214,1]] },
    // 42
    { hint: "Compare the 3 and the 8. Their shared cells settle the cells only the 8 sees: they must all be filled.",
      set: [[156,1],[157,1],[171,1],[172,1],[188,1]] },
    // 43
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[126,2]] },
    // 44
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[111,1],[127,1]] },
    // 45
    { hint: "Compare the 1 and the 6. Their shared cells settle the cells only the 6 sees: they must all be filled.",
      set: [[189,1],[190,1],[205,1],[220,1]] },
    // 46
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[175,2],[191,2],[206,2],[207,2]] },
    // 47
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[159,1],[160,1],[174,1]] },
    // 48
    { hint: "This 5 already has 5 filled cells. The rest stay empty.",
      set: [[187,2],[204,2]] },
    // 49
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[186,1]] },
    // 50
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[219,1]] },
    // 51
    { hint: "This 2 needs every open cell around it to be filled.",
      set: [[221,1],[222,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
