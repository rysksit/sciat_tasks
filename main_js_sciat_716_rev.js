/* ============This code is based on jsPsych (de Leeuw, J. R. (2015). jsPsych: A JavaScript library for creating behavioral experiments in a web browser. Behavior Research Methods, 47(1), 1-12. doi:10.3758/s13428-014-0458-y.)=============== */
/* ============To make this code, We refer to Daniel Phipps's website (https://www.danielphipps.info/resources/sc-iat-in-jspsych), the code (https://zenodo.org/records/4042176) and SC-IAT methodologcal paper ( Karpinski, A., & Steinman, R. B. (2006). The Single Category Implicit Association Test as a measure of implicit social cognition. Journal of Personality and Soial Psychology, 91(1), 16–32.)=============== */
function clear_sides()
{
  var left = document.querySelectorAll("div.left-side");
  var right = document.querySelectorAll("div.right-side");

  for (var i = 0; i < left.length; i++)
  {
    left[i].innerHTML = "";
  }

  for (var j = 0; j < right.length; j++)
  {
    right[j].innerHTML = "";
  }
}

var intro =
{
  type: "text",
  data: {trial_name: 'introduction'},
  text:
    '<p class="instructions">INSTRUCTIONS:<br></br>この課題では、いくつかの単語が提示されるので、' +
    'それらをいくつかのグループに分類する必要があります。' +
    '<br></br>この課題では、できるだけ少ないミスで、できるだけ速く単語を並べ替えることが求められます。' +
    '<br></br>素早く反応できるように、左人差し指を<b>E</b>キーに、右人差し指を<b>P</b>キーに置いてください。' +
    '<br></br>画面上部の2つのラベルには、それぞれのキーに関連付けられている単語が表示されます。' +
    '<br></br>できる限り速く、かつミスを最小限に抑えて進んでください。' +
    'EキーかPキーを押して次に進んでください</p>',
  cont_key: ['e', 'p'],
  on_trial_start: function()
  {
    clear_sides();
  }
};


var instructions =
{
  type: "text",
  data: {trial_name: 'instructions'},
  text:
    '<p class="left-side-begin">よい</p>' +
    '<p class="right-side-begin">わるい<br>OR</br>外国人</p>' +
    '<p class="instructions">' +
    '画面上部に表示されているカテゴリーを表す単語が、画面中央に一つずつ表示されます。' +
    '<br><br>' +
    '「よい」カテゴリーの単語：「嬉しい」、「素晴らしい」、「美しい」、「優しい」、「楽しい」' +
    '<br><br>' +
    '「わるい」カテゴリーの単語：「臭い」、「醜い」、「卑しい」、「汚い」、「悲しい」' +
    '<br><br>' +
    '「外国人」カテゴリーの単語：「韓国人」、「アメリカ人」、「中国人」、「ベトナム人」、「ブラジル人」' +
    '<br><br>' +
    'アイテムが左側のカテゴリに属する場合は、Eキーを押してください。' +
    '<br><br>' +
    'アイテムが右側のカテゴリに属する場合は、Pキーを押してください。' +
    '<br><br>' +
    '項目は1つのカテゴリにのみ属します。誤りがある場合は、X印が表示されます。' +
    '<br><br>' +
    '次に行われる試行は練習です。' +
    '<br><br>' +
    'スペースキーを押して次に進んでください。' +
    '</p>',
  timing_post_trial: 2000,
  cont_key: ['space']
};


var instructions2 =
{
  type: "text",
  data: {trial_name: 'instructions2'},
  text:
    '<p class="instructions">同じ3つのカテゴリを再度並べ替えてください。' +
    '<br></br>画面上部に表示されているカテゴリを表す単語が、画面中央に1つずつ表示されます。' +
    '項目が左側のカテゴリに属する場合はEキーを、右側のカテゴリに属する場合はPキーを押してください。' +
    '項目は1つのカテゴリにのみ属します。入力ミスをすると、×印が表示されます。' +
    '<br></br>できる限り速く、かつミスを最小限に抑えて進んでください。' +
    '<br><br>' +
    '次に行われる試行は本番です。' +
    '<br></br>スペースキーを押して次に進んでください</p>',
  timing_post_trial: 2000,
  cont_key: ['space']
};


var rev_instructions =
{
  type: "text",
  data: {trial_name: 'rev_instructions'},
  text:
    '<p class="left-side-begin">よい<br>or</br>外国人</p>' +
    '<p class="right-side-begin">わるい</p>' +
    '<p class="instructions">上記のとおり、3つのカテゴリが新しい構成でまとめて表示されています。各項目は1つのグループにのみ属することに注意してください。' +
    '<br></br>画面上部に表示されているカテゴリを表す単語が、画面中央に1つずつ表示されます。' +
    '項目が左側のカテゴリに属する場合はEキーを、右側のカテゴリに属する場合はPキーを押してください。' +
    '項目は1つのカテゴリにのみ属します。入力ミスをすると、×印が表示されます。' +
    '<br></br>できる限り速く、かつミスを最小限に抑えて進んでください。' +
    '<br><br>' +
    '次に行われる試行は練習です。' +
    '<br></br>スペースキーを押して次に進んでください</p>',
  timing_post_trial: 2000,
  cont_key: ['space'],
  on_trial_start: function()
  {
    clear_sides();
  }
};


/* ============IMAGE AND WORDS FOR BLOCKS=============== */

/* block 1 and 2 images and/or words */
var images_and_words1 =
[
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">韓国人</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">アメリカ人</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">中国人</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">ベトナム人</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">ブラジル人</p>', is_html: true, key_answer: 69}
];


var images_and_words2 =
[
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">嬉しい</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">素晴らしい</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">美しい</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">優しい</p>', is_html: true, key_answer: 69},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">楽しい</p>', is_html: true, key_answer: 69},
];



var images_and_words3 =
[
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">臭い</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">醜い</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">卑しい</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">汚い</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="color: green; font-size: 35px">悲しい</p>', is_html: true, key_answer: 80}
];



/* block 3 and 4 images and/or words change */
var images_and_words4 =
[
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">韓国人</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">アメリカ人</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">中国人</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">ベトナム人</p>', is_html: true, key_answer: 80},
  {stimulus: '<p class="IAT-stimuli" style="font-size: 35px">ブラジル人</p>', is_html: true, key_answer: 80}
];

var im1 = jsPsych.randomization.sample(images_and_words1, 7, true);
var im2 = jsPsych.randomization.sample(images_and_words2, 7, true);
var im3 = jsPsych.randomization.sample(images_and_words3, 10, true);

var im7 = jsPsych.randomization.sample(images_and_words4, 7, true);
var im8 = jsPsych.randomization.sample(images_and_words2, 10, true);
var im9 = jsPsych.randomization.sample(images_and_words3, 7, true);


/* =============RANDOMIZATION OF STIMULI IN BLOCKS================== */

/* practice trial stimuli randomization */
var block1and2 = im1.concat(im2, im3);
var practice_trial_stimuli = jsPsych.randomization.repeat(block1and2, 1);

/* full trial stimuli randomization */
var full_trial_stimuli = jsPsych.randomization.repeat(block1and2, 3);

/* reverse practice trial stimuli randomization */
var block3and4 = im7.concat(im8, im9);
var rev_practice_trial_stimuli = jsPsych.randomization.repeat(block3and4, 1);

/* reverse full trial stimuli randomization */
var rev_full_trial_stimuli = jsPsych.randomization.repeat(block3and4, 3);


/* =================DEFINE BLOCKS================= */

var practice_trial =
{
  type: 'IAT',
  choices: ['E', 'P'],
  data: {trial_name: 'practice'},
  timing_post_trial: 100,
  timing_feedback_duration: 150,
  force_correct_button_press: false,
  timeline: practice_trial_stimuli,
  left_target: '<p>よい<br>or</br>外国人</p>',
  right_target: '<p>わるい</p>'
};


var full_trial =
{
  type: 'IAT',
  choices: ['E', 'P'],
  data: {trial_name: 'full_trial'},
  timing_post_trial: 100,
  timing_feedback_duration: 150,
  force_correct_button_press: false,
  timeline: full_trial_stimuli,
  left_target: '<p>よい<br>or</br>外国人</p>',
  right_target: '<p>わるい</p>'
};


var rev_practice_trial =
{
  type: 'IAT',
  choices: ['E', 'P'],
  data: {trial_name: 'reverse_practice'},
  timing_post_trial: 100,
  timing_feedback_duration: 150,
  force_correct_button_press: false,
  timeline: rev_practice_trial_stimuli,
  left_target: '<p>よい</p>',
  right_target: '<p>わるい<br>or</br>外国人</p>'
};


var rev_full_trial =
{
  type: 'IAT',
  choices: ['E', 'P'],
  data: {trial_name: 'rev_full_trial'},
  timing_post_trial: 100,
  timing_feedback_duration: 150,
  force_correct_button_press: false,
  timeline: rev_full_trial_stimuli,
  left_target: '<p>よい</p>',
  right_target: '<p>わるい<br>or</br>外国人</p>'
};


/* ====================D-SCORE FUNCTIONS================= */
function mean(arr) {
  var sum = 0;

  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum / arr.length;
}


function sd(arr) {
  var m = mean(arr);
  var sumsq = 0;

  for (var i = 0; i < arr.length; i++) {
    sumsq += Math.pow(arr[i] - m, 2);
  }

  return Math.sqrt(sumsq / (arr.length - 1));
}


function is_error_trial(d) {

  if (d.correct === false) {
    return true;
  }

  if (d.correct === 0) {
    return true;
  }

  if (d.correct === "false") {
    return true;
  }

  if (d.correct === "0") {
    return true;
  }

  return false;
}


function calculate_d_score() {

  var data = jsPsych.data.getData();

  /*
   * 各ブロックについて、
   * 正答RTと誤答試行を分けて保存する
   */
  var full_correct_rt = [];
  var full_error_count = 0;

  var rev_correct_rt = [];
  var rev_error_count = 0;


  for (var i = 0; i < data.length; i++) {

    var d = data[i];

    /*
     * Block 2とBlock 4以外は使わない
     */
    if (
      d.trial_name !== "full_trial" &&
      d.trial_name !== "rev_full_trial"
    ) {
      continue;
    }

    /*
     * 無反応を除外
     */
    if (
      d.rt === undefined ||
      d.rt === null ||
      d.rt === ""
    ) {
      continue;
    }

    var rt = Number(d.rt);

    /*
     * 数値でないRTを除外
     */
    if (isNaN(rt)) {
      continue;
    }

    /*
     * 350ms未満を除外
     */
    if (rt < 350) {
      continue;
    }

    if (rt > 10000) {
    continue;
    }

    /*
     * full_trial
     */
    if (d.trial_name === "full_trial") {

      if (is_error_trial(d)) {
        full_error_count++;
      } else {
        full_correct_rt.push(rt);
      }
    }

    /*
     * rev_full_trial
     */
    if (d.trial_name === "rev_full_trial") {

      if (is_error_trial(d)) {
        rev_error_count++;
      } else {
        rev_correct_rt.push(rt);
      }
    }
  }


  /*
   * 各ブロックの正答RT平均
   */
  var full_correct_mean = mean(full_correct_rt);
  var rev_correct_mean = mean(rev_correct_rt);


  /*
   * 誤答は、
   * そのブロックの正答平均＋400ms
   * に置き換える
   */
  var full_error_replacement = full_correct_mean + 400;
  var rev_error_replacement = rev_correct_mean + 400;


  /*
   * 置換後のRTを含む配列を作る
   */
  var full_scored_rt = full_correct_rt.slice();
  var rev_scored_rt = rev_correct_rt.slice();


  for (var j = 0; j < full_error_count; j++) {
    full_scored_rt.push(full_error_replacement);
  }

  for (var k = 0; k < rev_error_count; k++) {
    rev_scored_rt.push(rev_error_replacement);
  }


  /*
   * 誤答置換後のブロック平均
   */
  var mean_full = mean(full_scored_rt);
  var mean_rev = mean(rev_scored_rt);


  /*
   * 分母の標準偏差は、
   * Block 2とBlock 4の正答RTだけで計算
   */
  var correct_rt_both_blocks =
    full_correct_rt.concat(rev_correct_rt);

  var correct_rt_sd = sd(correct_rt_both_blocks);


  /*
   * Block 2の平均をBlock 4の平均から引く
   */
  var d_score =
    (mean_rev - mean_full) / correct_rt_sd;


  return {
    d_score: d_score,

    mean_full: mean_full,
    mean_rev: mean_rev,

    full_correct_mean: full_correct_mean,
    rev_correct_mean: rev_correct_mean,

    full_error_replacement: full_error_replacement,
    rev_error_replacement: rev_error_replacement,

    n_full_correct: full_correct_rt.length,
    n_full_error: full_error_count,

    n_rev_correct: rev_correct_rt.length,
    n_rev_error: rev_error_count
  };
}

var sciat_result = null;
/* ====================DEBRIEF==================== */

var debrief =
{
  type: "text",

  data: {
    trial_name: "debrief"
  },

  text: function()
  {
    sciat_result =
      calculate_d_score();

    /*
     * D-scoreと集計値をjsPsychデータに追加
     */
    jsPsych.data.addProperties({
      sc_iat_d:
        sciat_result.d_score,

      sc_iat_mean_full:
        sciat_result.mean_full,

      sc_iat_mean_rev:
        sciat_result.mean_rev,

      sc_iat_correct_rt_sd:
        sciat_result.correct_rt_sd,

      sc_iat_full_correct:
        sciat_result.n_full_correct,

      sc_iat_full_error:
        sciat_result.n_full_error,

      sc_iat_rev_correct:
        sciat_result.n_rev_correct,

      sc_iat_rev_error:
        sciat_result.n_rev_error,

      sc_iat_full_excluded_fast:
        sciat_result.n_full_excluded_fast,

      sc_iat_full_excluded_slow:
        sciat_result.n_full_excluded_slow,

      sc_iat_rev_excluded_fast:
        sciat_result.n_rev_excluded_fast,

      sc_iat_rev_excluded_slow:
        sciat_result.n_rev_excluded_slow
    });


    if (
      isNaN(sciat_result.d_score) ||
      !isFinite(sciat_result.d_score)
    )
    {
      return (
        '<p class="instructions">' +
        '課題は終了しました。' +
        '<br><br>' +
        'D-scoreを計算できませんでした。' +
        '<br><br>' +
        'スペースキーを押してアンケートを続けてください。' +
        '</p>'
      );
    }

    var d_color = sciat_result.d_score > 0 ? "blue" :
              sciat_result.d_score < 0 ? "red" :
              "black";
    
    return (
      '<p class="instructions">' +

      '課題は終了しました。' +

      '<br><br>' +

      '人々は、心の中でより密接に結び付いている項目が同じ側のボタンを共有している場合に、より速く反応します。このテストで測定しようと試みているのは、「よい」と「外国人」と「わるい」と「外国人」のどちらの方が連合（関連）が強いのかを測定しようとしていました。'+
      
      '<br><br>' +
      '<span style="color:blue;">D-scoreが正（プラス）</span>の場合、「よい OR 外国人」ブロックの方が相対的に速かったことを意味します。この場合、<span style="color:blue;">外国人とポジティブな言葉がより結びついている</span>可能性があります。' +

      '<br>' +

      '<span style="color:red;">D-scoreが負（マイナス）</span>の場合、「わるい OR 外国人」ブロックの方が相対的に速かったことを意味します。この場合、<span style="color:red;">外国人とネガティブな言葉がより結びついている</span>可能性があります。' +

      '<br><br>' +

      '多くの人々から得られた結果データをまとめて検討した研究によれば、IATのスコア（D-Score）は実際の差別行動と関連すると結論づけています。採用、教育、医療、法執行においてです。ただし、1回のIAT課題の実施（あなたが今、行ったような）は、将来の行動をよく予測することはできませんし、また再度テストを行うと違った結果が示される可能性があります。'+

      '<br><br>' +
      
      'D-score: ' +

      '<span style="font-size:40px; font-weight:bold; color:' + d_color + ';">' +
       sciat_result.d_score.toFixed(3) +
      '</span>' +

      '<br><br>' +

      '平均反応時間：' +
      '「よい OR 外国人」ブロック = ' +
      Math.round(sciat_result.mean_full) +
      ' ms' +

      '<br>' +

      '平均反応時間：' +
      '「わるい OR 外国人」ブロック = ' +
      Math.round(sciat_result.mean_rev) +
      ' ms' +

      '<br><br>' +

      'スペースキーを押してアンケートを続けてください。' +

      '</p>'
    );
  },

  on_trial_start: function()
  {
    clear_sides();
  },

  cont_key: ["space"]
};

var timeline = [];

timeline.push(intro);
timeline.push(instructions);
timeline.push(rev_practice_trial);
timeline.push(instructions2);
timeline.push(rev_full_trial);
timeline.push(rev_instructions);
timeline.push(practice_trial);
timeline.push(instructions2);
timeline.push(full_trial);
timeline.push(debrief);