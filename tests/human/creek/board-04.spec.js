// Creek, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4wLjIyLi4uLi4yLjEuLjEyLi4uLjEuLi4yLi4wLjIxMTAuLi4xLi4uLjIxMS4xMTIuMS4uLi4zLi4uMi4xLjIzMy4uLjIuMS4uLi40Li4uMy4uLjAuLi4uLi4wMS4uLi4wIn19',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[2,2],[3,2]] },
    // 2
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[4,1],[5,1]] },
    // 3
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[6,1]] },
    // 4
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[12,2],[13,2]] },
    // 5
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[7,2],[15,2],[16,2]] },
    // 6
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[8,1],[17,1]] },
    // 7
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[24,1],[25,1]] },
    // 8
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[18,2],[27,2]] },
    // 9
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[22,2],[23,2],[31,2],[32,2]] },
    // 10
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[36,1],[45,1]] },
    // 11
    { hint: "This 4 needs every open cell around it shaded.",
      set: [[61,1],[62,1],[70,1],[71,1]] },
    // 12
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[68,2],[69,2],[77,2],[78,2]] },
    // 13
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[74,2],[75,2]] },
    // 14
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[64,1],[65,1],[73,1]] },
    // 15
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[56,2],[57,2],[66,2]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[76,1]] },
    // 17
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[80,2]] },
    // 18
    { hint: "Suppose F2 is a shaded cell.\nNow C1 and H1 can no longer connect. So F2 is a white cell.",
      set: [[14,2]] },
    // 19
    { hint: "Suppose H9 is a shaded cell.\nNow C1 and I9 can no longer connect. So H9 is a white cell.",
      set: [[79,2]] },
    // 20
    { hint: "Suppose C3 is a shaded cell.\nThen D3, C4 and D4 are white cells, since this 1 already has 1 shaded cell around it.\nNow a rule is broken at H4: This 1 needs every open cell around it shaded. So C3 is a white cell.",
      set: [[20,2]] },
    // 21
    { hint: "Suppose I3 is a white cell.\nThen I4 is a shaded cell, since this 1 needs every open cell around it shaded.\nNow C1 and I3 can no longer connect. So I3 is a shaded cell.",
      set: [[26,1]] },
    // 22
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[35,2]] },
    // 23
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[44,1]] },
    // 24
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[34,2],[43,2]] },
    // 25
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[42,1],[51,1],[52,1]] },
    // 26
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[33,2],[41,2]] },
    // 27
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[40,1]] },
    // 28
    { hint: "This 3 already has 3 shaded cells around it.",
      set: [[60,2]] },
    // 29
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[50,1],[59,1]] },
    // 30
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[49,2],[58,2]] },
    // 31
    { hint: "Suppose I6 is a white cell.\nNow C1 and I6 can no longer connect. So I6 is a shaded cell.",
      set: [[53,1]] },
    // 32
    { hint: "Suppose E8 is a shaded cell.\nNow C1 and G7 can no longer connect. So E8 is a white cell.",
      set: [[67,2]] },
    // 33
    { hint: "Suppose C4 is a shaded cell.\nThen D3 and D4 are white cells, since this 1 already has 1 shaded cell around it.\nNow a rule is broken at H4: This 1 needs every open cell around it shaded. So C4 is a white cell.",
      set: [[29,2]] },
    // 34
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[19,1],[28,1]] },
    // 35
    { hint: "Suppose A2 is a shaded cell.\nNow C1 and A3 can no longer connect. So A2 is a white cell.",
      set: [[9,2]] },
    // 36
    { hint: "Suppose B2 is a white cell.\nThen B1 and C2 are shaded cells, since this 2 needs every open cell around it shaded.\nNow C1 and A2 can no longer connect. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 37
    { hint: "Suppose A1 is a shaded cell.\nNow C1 and A2 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 38
    { hint: "Suppose B1 is a shaded cell.\nNow A1 and C1 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 39
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[11,1]] },
    // 40
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[21,2]] },
    // 41
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[30,1]] },
    // 42
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[39,2]] },
    // 43
    { hint: "Suppose C5 is a shaded cell.\nNow A1 and D5 can no longer connect. So C5 is a white cell.",
      set: [[38,2]] },
    // 44
    { hint: "Suppose A7 is a shaded cell.\nThen B7 and A8 are white cells, since this 2 already has 2 shaded cells around it.\nNow A1 and A8 can no longer connect. So A7 is a white cell.",
      set: [[54,2]] },
    // 45
    { hint: "Suppose B7 is a shaded cell.\nNow A1 and A7 can no longer connect. So B7 is a white cell.",
      set: [[55,2]] },
    // 46
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[46,1]] },
    // 47
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[37,2],[47,2]] },
    // 48
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[48,1]] },
    // 49
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[63,1]] },
    // 50
    { hint: "Suppose A9 is a white cell.\nNow A1 and A9 can no longer connect. So A9 is a shaded cell.",
      set: [[72,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
