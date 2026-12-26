// Creek, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4xLi4uMS4uLi4xLjIuMC4uMS4uMS4xLjAxMjIuLjIuLi4uLjEyMS4zLi4yLjAuLjEwMi4wLi4wLi4uLi4uLjEyLi4yLi4uMi4wLi4xMTExMi4xMC4xLi4uMTIuMTAuMi4yMDAuLjExLjIuLi4uLi4wLi4yLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[9,1]] },
    // 2
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[2,2],[3,2],[12,2],[13,2]] },
    // 3
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[8,2],[18,2],[19,2]] },
    // 4
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[11,2],[21,2],[22,2]] },
    // 5
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[23,1]] },
    // 6
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[32,2],[33,2]] },
    // 7
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[29,1],[39,1]] },
    // 8
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[30,2],[31,2],[40,2],[41,2]] },
    // 9
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[34,2],[35,2],[44,2],[45,2]] },
    // 10
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[24,1]] },
    // 11
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[14,2]] },
    // 12
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[25,2]] },
    // 13
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[15,1]] },
    // 14
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[5,2],[6,2],[16,2]] },
    // 15
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[4,1]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[43,1]] },
    // 17
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[36,1],[46,1]] },
    // 18
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[37,2],[38,2],[47,2],[48,2]] },
    // 19
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[26,1],[27,1]] },
    // 20
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[50,2]] },
    // 21
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[56,2],[57,2],[66,2],[67,2]] },
    // 22
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[58,1]] },
    // 23
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[65,2],[75,2],[76,2]] },
    // 24
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[74,2],[84,2],[85,2]] },
    // 25
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[64,1]] },
    // 26
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[79,2],[89,2]] },
    // 27
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[78,1],[88,1]] },
    // 28
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[68,2],[77,2]] },
    // 29
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[86,1],[87,1]] },
    // 30
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[80,2],[90,2]] },
    // 31
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[91,2],[92,2]] },
    // 32
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[94,1],[95,1]] },
    // 33
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[83,2],[93,2]] },
    // 34
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[73,1]] },
    // 35
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[82,1]] },
    // 36
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[96,2]] },
    // 37
    { hint: "Suppose I3 is a shaded cell.\nNow C1 and F1 can no longer connect. So I3 is a white cell.",
      set: [[28,2]] },
    // 38
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[17,1]] },
    // 39
    { hint: "Suppose H1 is a shaded cell.\nNow C1 and F1 can no longer connect. So H1 is a white cell.",
      set: [[7,2]] },
    // 40
    { hint: "Suppose J7 is a shaded cell.\nNow C1 and J8 can no longer connect. So J7 is a white cell.",
      set: [[69,2]] },
    // 41
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[59,1]] },
    // 42
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[49,2]] },
    // 43
    { hint: "Suppose H10 is a shaded cell.\nNow C1 and G10 can no longer connect. So H10 is a white cell.",
      set: [[97,2]] },
    // 44
    { hint: "Suppose I10 is a shaded cell.\nNow C1 and G10 can no longer connect. So I10 is a white cell.",
      set: [[98,2]] },
    // 45
    { hint: "Suppose J10 is a shaded cell.\nNow C1 and G10 can no longer connect. So J10 is a white cell.",
      set: [[99,2]] },
    // 46
    { hint: "Suppose A1 is a white cell.\nThen B1 and A2 are shaded cells, since this 2 needs every open cell around it shaded.\nNow A1 and C1 can no longer connect. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 47
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[1,2]] },
    // 48
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[10,1]] },
    // 49
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[20,2]] },
    // 50
    { hint: "Suppose B6 is a white cell.\nThen A7 and B7 are shaded cells, since this 2 needs every open cell around it shaded.\nNow a rule is broken at I8: This 1 already has 1 shaded cell around it. So B6 is a shaded cell.",
      set: [[51,1]] },
    // 51
    { hint: "Suppose B7 is a shaded cell.\nThen A7, A8 and B8 are white cells, since this 1 already has 1 shaded cell around it.\nNow a rule is broken at H8: This 1 needs every open cell around it shaded. So B7 is a white cell.",
      set: [[61,2]] },
    // 52
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[60,1]] },
    // 53
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[70,2]] },
    // 54
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[71,2]] },
    // 55
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[81,1]] },
    // 56
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[72,2]] },
    // 57
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[62,1]] },
    // 58
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[63,2]] },
    // 59
    { hint: "Suppose D6 is a shaded cell.\nNow B1 and D7 can no longer connect. So D6 is a white cell.",
      set: [[53,2]] },
    // 60
    { hint: "Suppose F6 is a shaded cell.\nNow B1 and F1 can no longer connect. So F6 is a white cell.",
      set: [[55,2]] },
    // 61
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
