// Masyu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjksImMiOjksImsiOiIuLi4uLmIuLi4ud3cuLi4udy4uLi4udy4uLmIudy4udy4uLi53Li5iLi4uLi4uLi53dy5iLi4uLi4uLi53dy53Li4udy4uLi4uLi53Li4udy4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwicHJlc2V0IjoiMTAwMDAwMDAyMDAwMDAwMDAwMDIwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 3
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[77,1],[86,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[13,2]] },
    // 5
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[73,1],[82,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 8
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[74,1],[83,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 11
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[85,1],[94,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 13
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[22,1],[23,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2],[97,2]] },
    // 15
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[14,1],[15,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 17
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[98,1],[107,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 23
    { hint: "A white pearl goes straight through.",
      set: [[103,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[28,2]] },
    // 25
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[99,1],[108,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 27
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[33,1],[34,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2],[110,2]] },
    // 29
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[35,2]] },
    // 30
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[126,1],[135,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 33
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[66,1],[67,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[138,2]] },
    // 35
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[70,1],[71,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[142,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[143,1]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 41
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[91,1],[100,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 45
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2],[96,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 52
    { hint: "Suppose E1–E2 gets a line.\nNow the loop does not turn before or after the white pearl at E3. So E1–E2 gets a cross.",
      set: [[76,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 57
    { hint: "Suppose A6–A7 gets a line.\nNow the loop does not turn before or after the white pearl at A5. So A6–A7 gets a cross.",
      set: [[117,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 60
    { hint: "Suppose E5–E6 gets a line.\nThen E6–E7 gets a line: a white pearl goes straight through.\nNow the loop does not turn before or after the white pearl at E4. So E5–E6 gets a cross.",
      set: [[112,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2],[113,2]] },
    // 63
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[43,1],[44,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[121,2]] },
    // 65
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[93,1],[102,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 70
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[42,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[120,2]] },
    // 72
    { hint: "Suppose B6–C6 gets a line.\nNow the loop does not turn before or after the white pearl at D6. So B6–C6 gets a cross.",
      set: [[41,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2],[127,2]] },
    // 76
    { hint: "Suppose F6–G6 gets a line.\nThen G6–H6 gets a cross: a black pearl turns, so it can not go straight on.\nNow the loop does not turn before or after the white pearl at E6. So F6–G6 gets a cross.",
      set: [[45,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 78
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[46,1],[47,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[115,2],[124,2]] },
    // 80
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[54,1],[55,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2]] },
    // 82
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[105,1],[114,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[116,2]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[123,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[134,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 93
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[53,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2],[131,2]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 96
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[141,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 99
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[140,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[139,2]] },
    // 103
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[59,1]] },
    // 104
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[130,2]] },
    // 105
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 106
    { hint: "Suppose C8–D8 gets a line.\nNow the loop does not turn before or after the white pearl at E8. So C8–D8 gets a cross.",
      set: [[58,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2]] },
    // 110
    { hint: "Suppose B9–C9 gets a line.\nNow the loop does not turn before or after the white pearl at D9. So B9–C9 gets a cross.",
      set: [[65,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[136,1]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[137,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
