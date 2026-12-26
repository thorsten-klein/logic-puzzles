// Creek, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLjExLi4yLi4uMS4uMi4uMi4uMC4uLjIuMjEuLjIyLjIxMi4wMTEyMy4uLjEuLi4uLjIuLi4uNDMuMC4uLjIuLi4uLjIuMi4uMi4wLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[5,1],[6,1]] },
    // 2
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[8,2],[9,2],[16,2],[17,2]] },
    // 3
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[24,2],[32,2]] },
    // 4
    { hint: "This 4 needs every open cell around it shaded.",
      set: [[40,1],[41,1],[48,1],[49,1]] },
    // 5
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[43,2],[44,2],[51,2],[52,2]] },
    // 6
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[47,1],[55,1]] },
    // 7
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[56,1],[57,1]] },
    // 8
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[58,2],[59,2]] },
    // 9
    { hint: "Suppose H2 is a shaded cell.\nThen H1 and G2 are white cells, since this 2 already has 2 shaded cells around it.\nNow H1 and A2 can no longer connect. So H2 is a white cell.",
      set: [[15,2]] },
    // 10
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[23,1]] },
    // 11
    { hint: "Suppose G2 is a shaded cell.\nNow A2 and H2 can no longer connect. So G2 is a white cell.",
      set: [[14,2]] },
    // 12
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[7,1]] },
    // 13
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[22,1]] },
    // 14
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[21,2],[29,2],[30,2]] },
    // 15
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[20,1],[28,1]] },
    // 16
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[31,2]] },
    // 17
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[39,1]] },
    // 18
    { hint: "Suppose F2 is a shaded cell.\nNow A2 and G2 can no longer connect. So F2 is a white cell.",
      set: [[13,2]] },
    // 19
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[12,1]] },
    // 20
    { hint: "Suppose D1 is a shaded cell.\nThen E1 and D2 are white cells, since this 2 already has 2 shaded cells around it.\nNow E1 and A2 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 21
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[2,1]] },
    // 22
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[1,2]] },
    // 23
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[0,1]] },
    // 24
    { hint: "Suppose D2 is a shaded cell.\nNow B1 and D1 can no longer connect. So D2 is a white cell.",
      set: [[11,2]] },
    // 25
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[4,1]] },
    // 26
    { hint: "Suppose C3 is a white cell.\nThen B4 and C4 are shaded cells, since this 2 needs every open cell around it shaded.\nNow a rule is broken at G5: This 1 already has 1 shaded cell around it. So C3 is a shaded cell.",
      set: [[18,1]] },
    // 27
    { hint: "Suppose C4 is a shaded cell.\nThen B4, B5 and C5 are white cells, since this 1 already has 1 shaded cell around it.\nNow a rule is broken at F5: This 1 needs every open cell around it shaded. So C4 is a white cell.",
      set: [[26,2]] },
    // 28
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[25,1]] },
    // 29
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[33,2]] },
    // 30
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[34,2]] },
    // 31
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[27,1],[35,1]] },
    // 32
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[19,2]] },
    // 33
    { hint: "This 3 already has 3 shaded cells around it.",
      set: [[36,2]] },
    // 34
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[37,1],[45,1]] },
    // 35
    { hint: "Suppose C2 is a shaded cell.\nNow B1 and D1 can no longer connect. So C2 is a white cell.",
      set: [[10,2]] },
    // 36
    { hint: "Suppose G5 is a shaded cell.\nNow B1 and F2 can no longer connect. So G5 is a white cell.",
      set: [[38,2]] },
    // 37
    { hint: "Suppose C6 is a shaded cell.\nNow B1 and F2 can no longer connect. So C6 is a white cell.",
      set: [[42,2]] },
    // 38
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[50,1]] },
    // 39
    { hint: "Suppose G6 is a shaded cell.\nNow B1 and F2 can no longer connect. So G6 is a white cell.",
      set: [[46,2]] },
    // 40
    { hint: "Suppose G7 is a shaded cell.\nNow B1 and F2 can no longer connect. So G7 is a white cell.",
      set: [[54,2]] },
    // 41
    { hint: "Suppose E8 is a white cell.\nThen F7 and F8 are shaded cells, since this 2 needs every open cell around it shaded.\nNow B1 and F2 can no longer connect. So E8 is a shaded cell.",
      set: [[60,1]] },
    // 42
    { hint: "Suppose F7 is a shaded cell.\nNow B1 and F2 can no longer connect. So F7 is a white cell.",
      set: [[53,2]] },
    // 43
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[61,1]] },
    // 44
    { hint: "Suppose G8 is a shaded cell.\nThen H8 is a white cell, since this 2 already has 2 shaded cells around it.\nNow B1 and H8 can no longer connect. So G8 is a white cell.",
      set: [[62,2]] },
    // 45
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
