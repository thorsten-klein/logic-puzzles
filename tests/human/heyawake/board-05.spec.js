// Heyawake, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAwMDEwMTAyMDIwMjAzMDQwNDA1MDAwMTAxMDIwMjAyMDMwNjA2MDUwNzAxMDEwODA4MDkwMzA2MDYwYTA3MGIwYzA4MDgwOTAzMDYwNjBhMDcwYjBjMGQwZDA5MGUwNjA2MGEwZjBmMGcwZzBnMDkwZTBoMGkwajBmMGYwZzBnMGcwazBsMGgwaTBqMGYwZjBnMGcwZzBrMGwwaDBtMG4wbzBwMGcwZzBnMGswbDBoMG0wbjBvMHAwcTByMHIwazBzMHQwdTB2IiwibiI6Ii0xLC0xLDEsMSwtMSwtMSwtMSwtMSwtMSwxLC0xLDAsLTEsLTEsMCwtMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwwLC0xLC0xLDAsMCwtMSwtMSwtMSIsInByZXNldCI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMjIwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIyMDAwMDIwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[31,2],[41,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[46,2],[56,2]] },
    // 3
    { hint: "This room has a 0. All its cells stay white.",
      set: [[80,2],[90,2]] },
    // 4
    { hint: "This room has a 0. All its cells stay white.",
      set: [[93,2],[94,2]] },
    // 5
    { hint: "This room has a 0. All its cells stay white.",
      set: [[96,2]] },
    // 6
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[81,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[71,2]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[91,2]] },
    // 9
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[92,1]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[95,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[85,2]] },
    // 12
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[98,1]] },
    // 13
    { hint: "Shaded cells may not touch by a side.",
      set: [[88,2]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[99,2]] },
    // 15
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[51,1]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[50,2]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[52,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 19
    { hint: "Suppose A8 is a shaded cell.\nNow A1 and A9 can no longer connect. So A8 is a white cell.",
      set: [[70,2]] },
    // 20
    { hint: "Suppose J9 is a shaded cell.\nNow A1 and J10 can no longer connect. So J9 is a white cell.",
      set: [[89,2]] },
    // 21
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[87,1]] },
    // 22
    { hint: "Shaded cells may not touch by a side.",
      set: [[77,2]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[86,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[84,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[74,2]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[83,2]] },
    // 27
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[79,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[78,2]] },
    // 29
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[76,1]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[66,2]] },
    // 31
    { hint: "Shaded cells may not touch by a side.",
      set: [[75,2]] },
    // 32
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[65,1]] },
    // 33
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 34
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[54,1]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[44,2]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[53,2]] },
    // 37
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[45,1]] },
    // 38
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[25,2],[35,2]] },
    // 39
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[57,1]] },
    // 40
    { hint: "Shaded cells may not touch by a side.",
      set: [[47,2]] },
    // 41
    { hint: "Shaded cells may not touch by a side.",
      set: [[58,2]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[67,2]] },
    // 43
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[68,1]] },
    // 44
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[36,1]] },
    // 45
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[6,2],[16,2],[26,2]] },
    // 46
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 47
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[24,1]] },
    // 48
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 49
    { hint: "Shaded cells may not touch by a side.",
      set: [[23,2]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[34,2]] },
    // 51
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[22,1]] },
    // 52
    { hint: "Shaded cells may not touch by a side.",
      set: [[12,2]] },
    // 53
    { hint: "Shaded cells may not touch by a side.",
      set: [[32,2]] },
    // 54
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[27,1]] },
    // 55
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 56
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 57
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[15,1]] },
    // 58
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[3,2],[4,2],[5,2],[13,2]] },
    // 59
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[2,1]] },
    // 60
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 61
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[7,1]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 63
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[30,1]] },
    // 64
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 65
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[33,1]] },
    // 66
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 67
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[42,1]] },
    // 68
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[60,1]] },
    // 69
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[73,1]] },
    // 70
    { hint: "Shaded cells may not touch by a side.",
      set: [[72,2]] },
    // 71
    { hint: "Suppose B2 is a shaded cell.\nNow A1 and D1 can no longer connect. So B2 is a white cell.",
      set: [[11,2]] },
    // 72
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[10,1]] },
    // 73
    { hint: "Shaded cells may not touch by a side.",
      set: [[0,2]] },
    // 74
    { hint: "Suppose I2 is a shaded cell.\nNow A1 and I1 can no longer connect. So I2 is a white cell.",
      set: [[18,2]] },
    // 75
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[19,1]] },
    // 76
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 77
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 78
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
