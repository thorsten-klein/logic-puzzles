// Fill-a-Pix, board 04 (size 13), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('fill-a-pix', 4, {
  size: 13,
  id: 'eyJ2IjoxLCJnIjoiZmlsbC1hLXBpeCIsImQiOnsiciI6MTMsImMiOjEzLCJnIjoiLi42LjYuLi4uLi4uLi42LjkuLi44LjMxLjE0LjguLjcuOS4uLjEuLjcuLjMuLi4uOC4uLi4uLi4uMi4uLi4uNC42Li4uLi4uMy4uLi4uLi4uNzY2LjIuNzk4Li4uLi4uLi4uLjUuLi4uNzguOS4uNy4uLi4uMjQuLi4uLi4uMy41LjEuNS4uLjkuLi40Li4uLi4uOC43Li4uLi42LjAuLi4uLi42Li42LiJ9fQ',
  steps: [
    // 1
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[1,1],[2,1],[3,1],[14,1],[15,1],[16,1]] },
    // 2
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[4,1],[5,1],[17,1],[18,1]] },
    // 3
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[28,1],[29,1],[30,1]] },
    // 4
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[19,1],[20,1],[21,1],[32,1],[33,1],[34,1],[45,1],[46,1],[47,1]] },
    // 5
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[52,1],[53,1],[65,1],[66,1],[78,1],[79,1]] },
    // 6
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[74,1],[75,1],[76,1],[87,1],[88,1],[89,1],[100,1],[101,1],[102,1]] },
    // 7
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[94,1],[95,1],[96,1],[107,1],[108,1],[109,1],[120,1],[121,1],[122,1]] },
    // 8
    { hint: "This 9 needs every open cell around it to be filled.",
      set: [[123,1],[124,1],[135,1],[136,1],[137,1],[148,1],[149,1],[150,1]] },
    // 9
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[141,1],[142,1],[154,1],[155,1],[167,1],[168,1]] },
    // 10
    { hint: "This 0 already has 0 filled cells. The rest stay empty.",
      set: [[143,2],[144,2],[145,2],[156,2],[157,2],[158,2]] },
    // 11
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[151,1],[152,1],[163,1],[164,1],[165,1]] },
    // 12
    { hint: "This 7 already has 7 filled cells. The rest stay empty.",
      set: [[161,2],[162,2]] },
    // 13
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[133,1],[134,1],[146,1],[147,1],[159,1],[160,1]] },
    // 14
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[153,1],[166,1]] },
    // 15
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[126,2],[127,2],[128,2],[139,2],[140,2]] },
    // 16
    { hint: "Compare the 6 and the 4. Their shared cells settle the cells only the 4 sees: they must all be filled.",
      set: [[39,1],[40,1]] },
    // 17
    { hint: "Compare the 3 and the 8. Their shared cells settle the cells only the 8 sees: they must all be filled.",
      set: [[48,1],[49,1],[60,1],[61,1],[62,1]] },
    // 18
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[23,2],[24,2],[25,2],[36,2],[37,2],[38,2],[50,2],[51,2]] },
    // 19
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[35,1]] },
    // 20
    { hint: "This 3 already has 3 filled cells. The rest stay empty.",
      set: [[8,2],[9,2],[10,2],[22,2]] },
    // 21
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[6,1],[7,1]] },
    // 22
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[11,2]] },
    // 23
    { hint: "This 1 needs every open cell around it to be filled.",
      set: [[12,1]] },
    // 24
    { hint: "This 4 already has 4 filled cells. The rest stay empty.",
      set: [[63,2],[64,2],[77,2]] },
    // 25
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[90,1],[103,1]] },
    // 26
    { hint: "Compare the 4 and the 6. Their shared cells settle the cells only the 6 sees: they must all stay empty.",
      set: [[0,2]] },
    // 27
    { hint: "Compare the 7 and the 3. Their shared cells settle the cells only the 3 sees: they must all stay empty.",
      set: [[42,2],[55,2],[56,2],[57,2]] },
    // 28
    { hint: "This 8 needs every open cell around it to be filled.",
      set: [[27,1],[41,1]] },
    // 29
    { hint: "This 6 already has 6 filled cells. The rest stay empty.",
      set: [[13,2],[26,2]] },
    // 30
    { hint: "This 7 already has 7 filled cells. The rest stay empty.",
      set: [[54,2]] },
    // 31
    { hint: "Compare the 5 and the 3. Their shared cells settle the cells only the 3 sees: they must all be filled.",
      set: [[125,1],[138,1]] },
    // 32
    { hint: "Compare the 7 and the 2. Their shared cells settle the cells only the 2 sees: they must all stay empty.",
      set: [[130,2],[131,2]] },
    // 33
    { hint: "Compare the 7 and the 4. Their shared cells settle the cells only the 4 sees: they must all stay empty.",
      set: [[132,2]] },
    // 34
    { hint: "This 5 needs every open cell around it to be filled.",
      set: [[118,1],[119,1]] },
    // 35
    { hint: "This 1 already has 1 filled cell. The rest stay empty.",
      set: [[117,2]] },
    // 36
    { hint: "Compare the 8 and the 7. Their shared cells settle the cells only the 7 sees: they must all be filled.",
      set: [[91,1],[104,1]] },
    // 37
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[105,2]] },
    // 38
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[92,1],[93,1],[106,1]] },
    // 39
    { hint: "Compare the 3 and the 5. Their shared cells settle the cells only the 5 sees: they must all stay empty.",
      set: [[86,2],[99,2]] },
    // 40
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[73,1]] },
    // 41
    { hint: "Compare the 2 and the 7. Their shared cells settle the cells only the 7 sees: they must all be filled.",
      set: [[110,1],[111,1],[112,1]] },
    // 42
    { hint: "This 5 already has 5 filled cells. The rest stay empty.",
      set: [[113,2],[114,2]] },
    // 43
    { hint: "This 5 needs every open cell around it to be filled.",
      set: [[115,1],[116,1],[129,1]] },
    // 44
    { hint: "Compare the 7 and the 2. Their shared cells settle the cells only the 2 sees: they must all stay empty.",
      set: [[71,2],[72,2],[84,2],[85,2]] },
    // 45
    { hint: "Compare the 2 and the 6. Their shared cells settle the cells only the 6 sees: they must all be filled.",
      set: [[82,1],[83,1],[97,1]] },
    // 46
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[98,2]] },
    // 47
    { hint: "Compare the 7 and the 6. Their shared cells settle the cells only the 6 sees: they must all stay empty.",
      set: [[70,2]] },
    // 48
    { hint: "This 6 needs every open cell around it to be filled.",
      set: [[69,1]] },
    // 49
    { hint: "This 2 already has 2 filled cells. The rest stay empty.",
      set: [[43,2],[44,2],[58,2]] },
    // 50
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[31,1]] },
    // 51
    { hint: "This 3 needs every open cell around it to be filled.",
      set: [[59,1]] },
    // 52
    { hint: "This 6 already has 6 filled cells. The rest stay empty.",
      set: [[68,2],[81,2]] },
    // 53
    { hint: "This 7 needs every open cell around it to be filled.",
      set: [[67,1],[80,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
