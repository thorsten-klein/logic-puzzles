// Gaidoaro, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gaidoaro', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FpZG9hcm8iLCJkIjp7InIiOjksImMiOjksInMiOjM3LCJhIjoiLi4uLi4uLi4uLi4uLi4zLi4uLjEuLi4uLi4uLi4uLi4uMS4uLi4uLi4uLjEuLi4uLi4uLi4uLi4uMC4uLi4yMS4zLi4uLi4uLi4uLjAuLi4uIn19',
  steps: [
    // 1
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[15,2]] },
    // 2
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[28,2]] },
    // 3
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[42,2]] },
    // 4
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[52,2]] },
    // 5
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[48,2]] },
    // 6
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[61,2]] },
    // 7
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[72,2]] },
    // 8
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[66,2]] },
    // 9
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[67,2]] },
    // 10
    { hint: "Suppose H4 is a white cell.\nNow the white cells form a loop. So H4 is a shaded cell.",
      set: [[34,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose G6 is a white cell.\nNow the white cells form a loop. So G6 is a shaded cell.",
      set: [[51,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[50,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 16
    { hint: "Suppose I6 is a white cell.\nNow the white cells form a loop. So I6 is a shaded cell.",
      set: [[53,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 18
    { hint: "Suppose C7 is a white cell.\nNow the white cells form a loop. So C7 is a shaded cell.",
      set: [[56,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 21
    { hint: "Suppose E7 is a white cell.\nNow the white cells form a loop. So E7 is a shaded cell.",
      set: [[58,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[59,2]] },
    // 24
    { hint: "Suppose F5 is a white cell.\nNow the white cells form a loop. So F5 is a shaded cell.",
      set: [[41,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[40,2]] },
    // 27
    { hint: "Suppose E4 is a white cell.\nNow the white cells form a loop. So E4 is a shaded cell.",
      set: [[31,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 30
    { hint: "Suppose D5 is a white cell.\nNow the white cells form a loop. So D5 is a shaded cell.",
      set: [[39,1]] },
    // 31
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 32
    { hint: "Suppose C4 is a white cell.\nNow the white cells form a loop. So C4 is a shaded cell.",
      set: [[29,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 34
    { hint: "Suppose D3 is a shaded cell.\nNow F2 and D4 can no longer connect. So D3 is a white cell.",
      set: [[21,2]] },
    // 35
    { hint: "Suppose F3 is a white cell.\nNow the white cells form a loop. So F3 is a shaded cell.",
      set: [[23,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 37
    { hint: "Suppose E2 is a white cell.\nNow the white cells form a loop. So E2 is a shaded cell.",
      set: [[13,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 40
    { hint: "Suppose C2 is a white cell.\nNow the white cells form a loop. So C2 is a shaded cell.",
      set: [[11,1]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 42
    { hint: "Shaded cells must never touch by a side.",
      set: [[10,2]] },
    // 43
    { hint: "Suppose H2 is a white cell.\nNow the white cells form a loop. So H2 is a shaded cell.",
      set: [[16,1]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 46
    { hint: "Suppose I3 is a white cell.\nNow the white cells form a loop. So I3 is a shaded cell.",
      set: [[26,1]] },
    // 47
    { hint: "Suppose G1 is a shaded cell.\nNow C1 and H1 can no longer connect. So G1 is a white cell.",
      set: [[6,2]] },
    // 48
    { hint: "Suppose F1 is a white cell.\nNow the white cells form a loop. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 49
    { hint: "Suppose D1 is a shaded cell.\nNow C1 and E1 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 50
    { hint: "Suppose B1 is a white cell.\nNow the white cells form a loop. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 51
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 52
    { hint: "Suppose I1 is a shaded cell.\nNow A1 and I2 can no longer connect. So I1 is a white cell.",
      set: [[8,2]] },
    // 53
    { hint: "Suppose A2 is a shaded cell.\nNow A1 and C1 can no longer connect. So A2 is a white cell.",
      set: [[9,2]] },
    // 54
    { hint: "Suppose A3 is a white cell.\nNow the white cells form a loop. So A3 is a shaded cell.",
      set: [[18,1]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 56
    { hint: "Suppose A5 is a white cell.\nNow the white cells form a loop. So A5 is a shaded cell.",
      set: [[36,1]] },
    // 57
    { hint: "Shaded cells must never touch by a side.",
      set: [[45,2]] },
    // 58
    { hint: "Suppose B6 is a white cell.\nNow the white cells form a loop. So B6 is a shaded cell.",
      set: [[46,1]] },
    // 59
    { hint: "Suppose A7 is a shaded cell.\nNow A1 and A6 can no longer connect. So A7 is a white cell.",
      set: [[54,2]] },
    // 60
    { hint: "Suppose B8 is a white cell.\nNow the white cells form a loop. So B8 is a shaded cell.",
      set: [[64,1]] },
    // 61
    { hint: "Shaded cells must never touch by a side.",
      set: [[73,2]] },
    // 62
    { hint: "Suppose F8 is a white cell.\nNow the white cells form a loop. So F8 is a shaded cell.",
      set: [[68,1]] },
    // 63
    { hint: "Shaded cells must never touch by a side.",
      set: [[77,2]] },
    // 64
    { hint: "Shaded cells must never touch by a side.",
      set: [[69,2]] },
    // 65
    { hint: "Suppose H8 is a white cell.\nNow the white cells form a loop. So H8 is a shaded cell.",
      set: [[70,1]] },
    // 66
    { hint: "Shaded cells must never touch by a side.",
      set: [[79,2]] },
    // 67
    { hint: "Shaded cells must never touch by a side.",
      set: [[71,2]] },
    // 68
    { hint: "Suppose C9 is a shaded cell.\nNow A1 and A6 can no longer connect. So C9 is a white cell.",
      set: [[74,2]] },
    // 69
    { hint: "Suppose D9 is a white cell.\nNow the white cells form a loop. So D9 is a shaded cell.",
      set: [[75,1]] },
    // 70
    { hint: "Suppose G9 is a white cell.\nNow the white cells form a loop. So G9 is a shaded cell.",
      set: [[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
