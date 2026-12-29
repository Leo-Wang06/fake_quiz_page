/* ============================================================
   学习通 · 答题页（纯前端 Demo，无后端）
   ------------------------------------------------------------
   流程：设置页（姓名 / 学号 / 总分 / 时长）→ 答题页 → 交卷结果页
   - 固定结构：40 道词汇选择 + 2 篇阅读（每篇 5 题）+ 1 篇完型（20 空）= 70 道客观题
   - 作文（Part A）作为最后一项单独显示，不占 70 道的编号
   - 阅读从 12 篇中随机抽 2 篇；完型、作文各从 3 篇中随机抽 1 篇
   ============================================================ */

(function () {
  'use strict';

  // ----------------------------------------------------------
  // 1. 题库
  // ----------------------------------------------------------
  // 选择题：60 道真实题目，考试时随机抽取 40 道
  const CHOICE_POOL = [
    {
      text: 'Passing the English examination should ________ your chances of getting the post.',
      options: ['react', 'organize', 'enhance', 'enlighten'],
      answer: 2
    },
    {
      text: 'Growing economic problems were ________ by a slowdown in oil output.',
      options: ['fed', 'governed', 'highlighted', 'hesitated'],
      answer: 2
    },
    {
      text: 'They wanted to ________ a discussion on economics.',
      options: ['initiative', 'initial', 'initiate', 'intimate'],
      answer: 2
    },
    {
      text: 'I bought him a present in return for his ________ help.',
      options: ['generous', 'unnecessary', 'mean', 'reluctantly'],
      answer: 0
    },
    {
      text: 'The workers are expecting a large Christmas ________.',
      options: ['chip', 'accuracy', 'bonus', 'vessel'],
      answer: 2
    },
    {
      text: 'The doctors ________ up the wounded soldiers and sent them back to the front again.',
      options: ['patched', 'operated', 'sewed', 'knitted'],
      answer: 0
    },
    {
      text: 'The money was donated by a local businessman who wishes to remain ________.',
      options: ['anonymous', 'auto', 'unanimous', 'initial'],
      answer: 0
    },
    {
      text: 'Feed plants and they grow, ________ them and they suffer.',
      options: ['negotiate', 'neglect', 'negative', 'negligence'],
      answer: 1
    },
    {
      text: 'Tu Youyou\'s achievement earned her the ________ of the entire medical community.',
      options: ['acclaim', 'charge', 'bias', 'billion'],
      answer: 0
    },
    {
      text: 'The thrill of winning money ________ him to online gambling.',
      options: ['addicted', 'convinced', 'suggested', 'persuaded'],
      answer: 0
    },
    {
      text: 'We ________ that the teacher was angry with us.',
      options: ['perceived', 'received', 'conceived', 'deceived'],
      answer: 0
    },
    {
      text: 'Is there any great ________ of rain this afternoon?',
      options: ['heap', 'goods', 'grant', 'likelihood'],
      answer: 3
    },
    {
      text: 'The Puritans, the religious sect that dominated the early British colonies in North America, regarded idleness as a sin and believed that life in an undeveloped country made it absolutely necessary that each member of the community perform an ________ function.',
      options: ['economy', 'economics', 'economical', 'economic'],
      answer: 3
    },
    {
      text: 'His ________ behavior worried his parents.',
      options: ['regular', 'common', 'abnormal', 'usual'],
      answer: 2
    },
    {
      text: 'The children were ________ by all the toys in the shop windows.',
      options: ['fascinated', 'interested', 'attached', 'excited'],
      answer: 0
    },
    {
      text: 'The failure only ________ him to greater efforts.',
      options: ['prevented', 'dissuaded', 'urged', 'formed'],
      answer: 2
    },
    {
      text: 'The student ________ the velocity of the object.',
      options: ['accounted', 'counted', 'calculated', 'figured'],
      answer: 2
    },
    {
      text: 'Facial ________ technology has become increasingly accurate over the years.',
      options: ['acceptance', 'allowance', 'recognition', 'existence'],
      answer: 2
    },
    {
      text: 'For this job you need a lot of patience; ________ you need a sense of humor.',
      options: ['since', 'indeed', 'though', 'likewise'],
      answer: 3
    },
    {
      text: 'On the social level, improvement in the quality of life can contribute greatly to social ________.',
      options: ['turbulence', 'harmony', 'disorder', 'reality'],
      answer: 1
    },
    {
      text: 'His joke was meant to be light-hearted, but it ended up ________ quite a few people.',
      options: ['offense', 'offending', 'offended', 'offend'],
      answer: 1
    },
    {
      text: 'It is important to seek ________ advice before signing any contracts.',
      options: ['acceptable', 'successful', 'strict', 'legal'],
      answer: 3
    },
    {
      text: 'This style of cooking is ________ the South-West of the country.',
      options: ['particular by', 'peculiar to', 'particular about', 'peculiar in'],
      answer: 1
    },
    {
      text: 'Because of financial difficulties, the project was ________.',
      options: ['distracted', 'abandoned', 'included', 'approved'],
      answer: 1
    },
    {
      text: 'This hotel has ________ for 600 people at a time.',
      options: ['account', 'accompany', 'accommodations', 'federation'],
      answer: 2
    },
    {
      text: 'He ________ himself totally in his work.',
      options: ['immunized', 'immigrated', 'immense', 'immersed'],
      answer: 3
    },
    {
      text: 'The editor of the newspaper was ________ as lacking integrity.',
      options: ['condemned', 'contradicted', 'continued', 'connected'],
      answer: 0
    },
    {
      text: 'Doctors often ________ taking a multivitamin to improve overall health.',
      options: ['overstate', 'recommend', 'praise', 'announce'],
      answer: 1
    },
    {
      text: 'That problem is beyond the ________ of this article, so I\'ll not discuss it here.',
      options: ['scope', 'stimuli', 'extention', 'extinction'],
      answer: 0
    },
    {
      text: 'Jane ________ on the violin skillfully on the stage.',
      options: ['performed', 'perished', 'tolerated', 'rated'],
      answer: 0
    },
    {
      text: 'The symptoms of the disease ________ themselves ten days later.',
      options: ['identified', 'recognized', 'manifested', 'proved'],
      answer: 2
    },
    {
      text: 'Every government that refuses to meet the needs of its people must accept the ________.',
      options: ['contradiction', 'consequences', 'consultants', 'contract'],
      answer: 1
    },
    {
      text: 'From the top of the hill you can get a ________ of the entire park.',
      options: ['perplex', 'perspective', 'pessimistic', 'perpetual'],
      answer: 1
    },
    {
      text: 'The HR department is responsible for ________ and training new employees.',
      options: ['firing', 'recruiting', 'criticizing', 'blaming'],
      answer: 1
    },
    {
      text: 'His reputation as a progressive writer is well ________.',
      options: ['escaped', 'estimated', 'established', 'edited'],
      answer: 2
    },
    {
      text: 'The president agreed to ________ the constitution and allow muti-party elections.',
      options: ['amend', 'adopt', 'access', 'adverse'],
      answer: 0
    },
    {
      text: 'The ________ goal of the book is to help bridge the gap between research and teaching, particularly between researchers and teachers.',
      options: ['overall', 'overt', 'overhead', 'overdue'],
      answer: 0
    },
    {
      text: 'I\'m afraid he doesn\'t ________ a sense of humor.',
      options: ['pose', 'possess', 'contain', 'point'],
      answer: 1
    },
    {
      text: 'She found it hard to let go of the past and kept ________ old memories.',
      options: ['getting rid of', 'going back to', 'clinging to', 'insisting on'],
      answer: 2
    },
    {
      text: 'The management plan has four main ________.',
      options: ['components', 'competitors', 'comparisons', 'comments'],
      answer: 0
    },
    {
      text: 'From this material we can ________ hundreds of what you may call direct products.',
      options: ['derive', 'displace', 'diminish', 'discem'],
      answer: 0
    },
    {
      text: 'Early results ________ that the government will be returned to power.',
      options: ['dictate', 'indicate', 'diffuse', 'delight'],
      answer: 1
    },
    {
      text: 'It will only slow you down and ________ your career goals.',
      options: ['hinder', 'hind', 'define', 'disappear'],
      answer: 0
    },
    {
      text: 'This incident ________ the danger of travelling in the border area.',
      options: ['celebrates', 'underlines', 'specializes', 'encourages'],
      answer: 1
    },
    {
      text: 'Video is a good ________ for learning a foreign language.',
      options: ['medium', 'divorce', 'vaccine', 'permit'],
      answer: 0
    },
    {
      text: 'There was a period of time when there wasn\'t much ________ put on antibiotics.',
      options: ['emphasize', 'emphasis', 'empire', 'empirical'],
      answer: 1
    },
    {
      text: 'The wedding preparations take weeks but the actual ________ takes less than an hour.',
      options: ['temptation', 'ceremony', 'challenge', 'participation'],
      answer: 1
    },
    {
      text: 'There are a number of words in the English language which were French in ________.',
      options: ['beginning', 'source', 'origin', 'first'],
      answer: 2
    },
    {
      text: 'With the coming of modern ________, many jobs were lost.',
      options: ['definition', 'romance', 'ceremony', 'technology'],
      answer: 3
    },
    {
      text: 'And they are placing animals in ________ homes until their owners can take them back.',
      options: ['exceptional', 'fashionable', 'temporary', 'worldwide'],
      answer: 2
    },
    {
      text: 'She is now concentrating on a ________ as a fashion designer.',
      options: ['value', 'legend', 'career', 'elite'],
      answer: 2
    },
    {
      text: 'Fat people ________ to have higher blood pressure than lean people.',
      options: ['deny', 'tend', 'prove', 'lag'],
      answer: 1
    },
    {
      text: 'In the 1920s in Europe and America, short skirts became ________.',
      options: ['respectable', 'negligible', 'fashionable', 'incredible'],
      answer: 2
    },
    {
      text: 'The only ________ in his character seems to be a short temper.',
      options: ['fraud', 'fall', 'flex', 'flaw'],
      answer: 3
    },
    {
      text: 'Based on the current stock price, investors can expect a ________ of about 2.3% going forward.',
      options: ['spark', 'error', 'yield', 'width'],
      answer: 2
    },
    {
      text: 'A quarter of the total expenditure has been ________ to public services.',
      options: ['detached', 'separated', 'allocated', 'divided'],
      answer: 2
    },
    {
      text: 'Nasdaq officials said they can\'t ________ clients who lost money on Facebook shares.',
      options: ['component', 'compensate', 'composition', 'compose'],
      answer: 1
    },
    {
      text: 'To be ________, she was happy with that result.',
      options: ['brief', 'summarized', 'in a word', 'in short'],
      answer: 0
    },
    {
      text: 'The number of ________ bankruptcies climbed in August.',
      options: ['collaboration', 'collapse', 'cooperation', 'corporate'],
      answer: 3
    },
    {
      text: 'In the market dealers were ________ with growers over the price of coffee.',
      options: ['disliking', 'contacting', 'bargaining', 'forbidding'],
      answer: 2
    }
  ];

  // 阅读 / 完型 / 作文题库（由 banks.js 提供）
  const BANKS = window.EXAM_BANKS;
  const VOCAB_COUNT = 40;
  const READING_COUNT = 2;
  const CLOZE_COUNT = 1;

  const KEYS = ['A', 'B', 'C', 'D'];

  // 设置页默认值（题目数量固定为 70 道客观题）
  const DEFAULTS = { score: 50.0, minutes: 60 };
  const LIMITS = {
    score: [1, 1000],
    minutes: [1, 300]
  };

  // ----------------------------------------------------------
  // 2. 状态
  // ----------------------------------------------------------
  const state = {
    userName: '',                   // 考生姓名
    userId: '',                     // 学号
    total: 0,                       // 客观题总数（开考时按题库确定，当前为 70）
    totalScore: DEFAULTS.score,     // 总分
    minutes: DEFAULTS.minutes,      // 考试时长（分钟）
    questions: [],                  // 70 道客观题 + 末尾 1 篇作文
    index: 0,                       // 0-based
    answers: new Map(),             // questionNo → optionIndex（客观题）
    essayAnswer: '',                // 作文作答内容
    seconds: DEFAULTS.minutes * 60, // 剩余秒数
    startedAt: null,                // 开考时间（领取时间）
    submittedAt: null,              // 交卷时间
    running: false,                 // 是否在答题中
    finished: false,                // 是否已交卷
    splitRatio: 0.45,               // 阅读/完型页面：文章区占比（默认给选项区多留空间）
    passageKey: null                // 当前显示的文章标识（用于切换文章时重置滚动）
  };

  // ----------------------------------------------------------
  // 3. DOM
  // ----------------------------------------------------------
  const $ = function (id) { return document.getElementById(id); };

  const el = {
    timer: $('timer'),
    counter: $('counter'),
    fill: $('progressFill'),
    sectionTitle: $('sectionTitle'),
    progress: document.querySelector('.ib-progress'),
    passagePane: $('passagePane'),
    passage: $('passage'),
    splitHandle: $('splitHandle'),
    stem: $('stem'),
    options: $('options'),
    answerBox: $('answerBox'),
    answerInput: $('answerInput'),
    questionArea: $('questionArea'),
    prev: $('btnPrev'),
    next: $('btnNext'),
    back: $('btnBack'),
    content: $('content'),
    sheetMask: $('sheetMask'),
    sheetGrid: $('sheetGrid'),
    sheetClose: $('sheetClose'),
    cardEntry: $('btnAnswerCard'),
    toast: $('toast'),

    // 设置页
    viewSetup: $('viewSetup'),
    setupNow: $('setupNow'),
    setupBack: $('btnSetupBack'),
    inpName: $('inpName'),
    inpId: $('inpId'),
    inpScore: $('inpScore'),
    inpTime: $('inpTime'),
    btnStart: $('btnStart'),

    // 答题页 / 结果页
    navTitle: $('navTitle'),
    watermark: document.querySelector('.watermark'),
    viewQuiz: $('viewQuiz'),
    viewFinish: $('viewFinish'),
    finishCard: $('finishCard'),
    finishNow: $('finishNow'),
    finishBack: $('btnFinishBack'),
    feedback: $('btnFeedback'),

    // 全屏守卫
    fullscreenLock: $('fullscreenLock'),
    restoreFullscreen: $('btnRestoreFullscreen')
  };

  // ----------------------------------------------------------
  // 4. 工具
  // ----------------------------------------------------------
  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function requestFullscreen() {
    const target = document.documentElement;
    const request = target.requestFullscreen || target.webkitRequestFullscreen;
    if (!request) return Promise.reject(new Error('fullscreen-not-supported'));
    try {
      const result = request.call(target);
      return result && typeof result.then === 'function' ? result : Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  }

  function exitFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!fullscreenElement() || !exit) return Promise.resolve();
    try {
      const result = exit.call(document);
      return result && typeof result.then === 'function' ? result : Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  }

  // 尝试把屏幕方向锁定为竖屏（需全屏，Android Chrome 支持；其他环境失败时靠 CSS 横屏遮罩兜底）
  function lockPortrait() {
    const orientation = screen.orientation;
    if (!orientation || typeof orientation.lock !== 'function') return;
    try {
      const result = orientation.lock('portrait');
      if (result && typeof result.catch === 'function') result.catch(function () {});
    } catch (err) { /* 忽略：由横屏遮罩提示用户旋转 */ }
  }

  function syncFullscreenLock() {
    const mustLock = state.running && el.viewQuiz && !el.viewQuiz.hidden && !fullscreenElement();
    el.fullscreenLock.hidden = !mustLock;
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function fmtDate(d, withSeconds) {
    const ymd = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    const hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    return withSeconds ? ymd + ' ' + hm + ':' + pad2(d.getSeconds()) : ymd + ' ' + hm;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function xmlEsc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  // 水印按考生信息动态生成（同一张平铺片，只换文字）
  function renderWatermark(name, id) {
    const one = name || '';
    const two = id || '';
    if (!one && !two) {
      el.watermark.style.backgroundImage = 'none';
      return;
    }
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="242" height="236.33" viewBox="0 0 242 236.33">' +
        '<g transform="translate(85.2 75.9) rotate(-21.5)" fill="#000000" fill-opacity="0.068" ' +
          'font-family="Helvetica,Arial,sans-serif" font-size="18" text-anchor="middle">' +
          '<text y="-5.75">' + xmlEsc(one) + '</text>' +
          '<text y="17.75">' + xmlEsc(two) + '</text>' +
        '</g>' +
      '</svg>';
    el.watermark.style.backgroundImage =
      'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
  }

  function shuffledCopy(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // 固定结构：40 道词汇选择 + 2 篇阅读（每篇 5 题）+ 1 篇完型（20 空）
  // 作文（Part A）追加在 70 道客观题之后，不占客观题编号
  function buildExam(totalScore) {
    const questions = [];
    let no = 1;

    shuffledCopy(CHOICE_POOL).slice(0, VOCAB_COUNT).forEach(function (src) {
      questions.push({
        no: no++,
        type: 'choice',
        score: '',
        text: src.text,
        options: src.options.slice(),
        answer: src.answer
      });
    });

    shuffledCopy(BANKS.reading).slice(0, READING_COUNT).forEach(function (passage) {
      passage.questions.forEach(function (src) {
        questions.push({
          no: no++,
          type: 'reading',
          score: '',
          passage: passage,
          passageId: passage.id,
          sourceNo: src.sourceNo,
          text: src.stem,
          options: src.options.slice(),
          answer: src.answer
        });
      });
    });

    const cloze = shuffledCopy(BANKS.cloze).slice(0, CLOZE_COUNT)[0];
    cloze.questions.forEach(function (src) {
      questions.push({
        no: no++,
        type: 'cloze',
        score: '',
        passage: cloze,
        passageId: cloze.id,
        blankNo: src.n,
        text: '',
        options: src.options.slice(),
        answer: src.answer
      });
    });

    const objectiveTotal = questions.length;
    const per = (totalScore / objectiveTotal).toFixed(1);
    questions.forEach(function (q) { q.score = per; });

    const essaySrc = shuffledCopy(BANKS.essays)[0];
    questions.push({
      no: null,
      type: 'essay',
      score: null,
      essay: essaySrc,
      text: '',
      options: [],
      answer: null
    });

    return { questions: questions, total: objectiveTotal };
  }

  function hasAnswer(q) {
    if (q.type === 'essay') return false;
    return typeof state.answers.get(q.no) === 'number';
  }

  // ----------------------------------------------------------
  // 5. 答题页渲染
  // ----------------------------------------------------------
  function typeLabel(type) {
    if (type === 'choice') return '单选题';
    if (type === 'reading') return '阅读理解';
    if (type === 'cloze') return '完型填空';
    return '作文';
  }

  function applySplitRatio() {
    const ratio = clamp(state.splitRatio, 0.15, 0.85);
    el.passagePane.style.flexGrow = String(ratio);
    el.questionArea.style.flexGrow = String(1 - ratio);
    el.splitHandle.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
  }

  function escapePassage(text) {
    return escapeHtml(text)
      .replace(/&lt;u&gt;/g, '<u>')
      .replace(/&lt;\/u&gt;/g, '</u>');
  }

  function renderPassage(q) {
    const key = q.type + ':' + q.passageId;
    const same = state.passageKey === key;
    const oldScroll = el.passagePane.scrollTop;

    if (q.type === 'reading') {
      el.passage.innerHTML = q.passage.passage.map(function (text) {
        return '<p>' + escapePassage(text) + '</p>';
      }).join('');
    } else {
      const base = q.no - q.blankNo;
      el.passage.innerHTML = q.passage.passage.map(function (text) {
        return '<p>' + escapeHtml(text).replace(/\{\{(\d+)\}\}/g, function (_, n) {
          const blankNo = Number(n);
          const active = blankNo === q.blankNo ? ' is-active' : '';
          return '<span class="cloze-blank' + active + '" data-blank="' + blankNo + '">' +
                 (base + blankNo) + '</span>';
        }) + '</p>';
      }).join('');
    }

    if (same) {
      el.passagePane.scrollTop = oldScroll;
    } else {
      el.passagePane.scrollTop = 0;
      state.passageKey = key;
    }
  }

  function renderStem(q) {
    let stemText = escapeHtml(q.text);
    if (q.type === 'choice') {
      stemText = stemText
        .replace(/ (\S+) _{3,}/g, ' <span class="nw">$1&nbsp;<span class="blank"></span></span>')
        .replace(/_{3,}/g, '<span class="blank"></span>');
    }
    el.stem.innerHTML =
      '<span class="stem__head">' +
        '<span class="stem__no">' + q.no + '.</span>' +
        '<span class="stem__score">（' + q.score + '分）</span>' +
      '</span> ' +
      stemText;
  }

  function renderClozeStem(q) {
    el.stem.innerHTML =
      '<span class="stem__head">' +
        '<span class="stem__no">' + q.no + '.</span>' +
        '<span class="stem__score">（' + q.score + '分）</span>' +
      '</span>';
  }

  function renderEssayStem(q) {
    const paragraphs = (q.essay && q.essay.paragraphs) || [];
    el.stem.innerHTML = paragraphs.map(escapeHtml).join('<br><br>');
  }

  function renderOptions(q) {
    const selected = state.answers.get(q.no);
    el.options.innerHTML = q.options.map(function (text, i) {
      const isSel = selected === i;
      return (
        '<li>' +
          '<button type="button" class="option' + (isSel ? ' is-selected' : '') + '"' +
            ' role="radio" aria-checked="' + (isSel ? 'true' : 'false') + '"' +
            ' data-index="' + i + '">' +
            '<span class="option__key">' + KEYS[i] + '</span>' +
            '<span class="option__text">' + escapeHtml(text) + '</span>' +
          '</button>' +
        '</li>'
      );
    }).join('');
  }

  function render() {
    const q = state.questions[state.index];
    if (!q) return;

    const isEssay = q.type === 'essay';
    const isSplit = q.type === 'reading' || q.type === 'cloze';

    el.content.classList.toggle('content--split', isSplit);
    el.passagePane.hidden = !isSplit;
    el.splitHandle.hidden = !isSplit;

    if (isEssay) {
      el.counter.textContent = '作文';
      el.progress.setAttribute('aria-valuemax', String(state.total));
      el.progress.setAttribute('aria-valuenow', String(state.total));
      el.fill.style.width = '100%';
      el.sectionTitle.textContent = '作文';
    } else {
      el.counter.textContent = (state.index + 1) + '/' + state.total;
      el.progress.setAttribute('aria-valuemax', String(state.total));
      el.progress.setAttribute('aria-valuenow', String(state.index + 1));
      el.fill.style.width = (((state.index + 1) / state.total) * 100).toFixed(2) + '%';

      const typeCount = state.questions.filter(function (item) {
        return item.type === q.type;
      }).length;
      const typeScore = state.totalScore * typeCount / state.total;
      el.sectionTitle.textContent =
        typeLabel(q.type) + ' （共' + typeCount + '题，' + typeScore.toFixed(1) + '分）';
    }

    if (isSplit) {
      renderPassage(q);
    } else {
      el.passage.innerHTML = '';
    }

    el.stem.hidden = false;
    if (q.type === 'essay') {
      el.options.hidden = true;
      el.answerBox.hidden = false;
      el.options.innerHTML = '';
      renderEssayStem(q);
      el.answerInput.value = state.essayAnswer;
    } else {
      el.options.hidden = false;
      el.answerBox.hidden = true;
      el.answerInput.value = '';
      if (q.type === 'cloze') {
        renderClozeStem(q);
      } else {
        renderStem(q);
      }
      renderOptions(q);
    }

    el.prev.disabled = state.index === 0;
    if (q.type === 'essay') {
      el.next.textContent = '交卷';
    } else if (state.index === state.total - 1) {
      el.next.textContent = '作文';
    } else {
      el.next.textContent = '下一题';
    }

    if (isSplit) {
      el.questionArea.scrollTop = 0;
      el.content.scrollTop = 0;
      applySplitRatio();
    } else {
      el.content.scrollTop = 0;
    }
  }

  // ----------------------------------------------------------
  // 6. 答题交互
  // ----------------------------------------------------------
  el.options.addEventListener('click', function (e) {
    const btn = e.target.closest('.option');
    if (!btn) return;

    const q = state.questions[state.index];
    if (!q || q.type === 'essay') return;

    const pick = Number(btn.dataset.index);
    const current = state.answers.get(q.no);

    if (current === pick) {
      state.answers.delete(q.no);
    } else {
      state.answers.set(q.no, pick);
    }
    render();
  });

  el.answerInput.addEventListener('input', function () {
    const q = state.questions[state.index];
    if (!q || q.type !== 'essay') return;
    state.essayAnswer = el.answerInput.value;
  });

  function goTo(index) {
    if (index < 0 || index >= state.questions.length) return;
    state.index = index;
    render();
  }

  el.prev.addEventListener('click', function () { goTo(state.index - 1); });
  el.next.addEventListener('click', function () {
    if (state.index === state.questions.length - 1) {
      submit();
    } else {
      goTo(state.index + 1);
    }
  });

  el.back.addEventListener('click', function () {
    showToast('返回（Demo 中仅提示）');
  });

  document.addEventListener('keydown', function (e) {
    if (el.viewQuiz.hidden) return;
    // 在答题框里输入时，方向键用于移动光标，不切换题目
    const t = e.target;
    if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable)) return;
    if (e.key === 'ArrowLeft') { goTo(state.index - 1); }
    if (e.key === 'ArrowRight') { goTo(state.index + 1); }
    if (e.key === 'Escape') { closeSheet(); }
  });

  // ----------------------------------------------------------
  // 7. 答题卡面板
  // ----------------------------------------------------------
  function openSheet() {
    renderSheet();
    el.sheetMask.hidden = false;
  }
  function closeSheet() {
    el.sheetMask.hidden = true;
  }
  function renderSheet() {
    el.sheetGrid.innerHTML = state.questions.map(function (q, i) {
      if (q.type === 'essay') return '';
      const done = hasAnswer(q);
      const now = i === state.index;
      const cls = 'sheet__cell' + (now ? ' is-now' : done ? ' is-done' : '');
      return '<button type="button" class="' + cls + '" data-goto="' + i + '">' + q.no + '</button>';
    }).join('');
  }

  el.cardEntry.addEventListener('click', openSheet);
  el.sheetClose.addEventListener('click', closeSheet);
  el.sheetMask.addEventListener('click', function (e) {
    if (e.target === el.sheetMask) closeSheet();
  });
  el.sheetGrid.addEventListener('click', function (e) {
    const cell = e.target.closest('[data-goto]');
    if (!cell) return;
    goTo(Number(cell.dataset.goto));
    closeSheet();
  });

  // ----------------------------------------------------------
  // 7.5 阅读 / 完型：拖动分隔条调整上下区域高度
  // ----------------------------------------------------------
  (function initSplitter() {
    const handle = el.splitHandle;
    if (!handle) return;

    let drag = null;

    function setRatioFromY(clientY) {
      const pane = el.passagePane.getBoundingClientRect();
      const question = el.questionArea.getBoundingClientRect();
      const handleHeight = handle.getBoundingClientRect().height;
      const total = question.bottom - pane.top - handleHeight;
      if (total <= 0) return;
      const y = clientY - pane.top - handleHeight / 2;
      state.splitRatio = clamp(y / total, 0.15, 0.85);
      applySplitRatio();
    }

    handle.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { id: e.pointerId };
      handle.classList.add('is-dragging');
      try { handle.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      e.preventDefault();
    });

    handle.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      setRatioFromY(e.clientY);
      e.preventDefault();
    });

    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      drag = null;
      handle.classList.remove('is-dragging');
    }
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);

    handle.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      state.splitRatio = clamp(state.splitRatio + (e.key === 'ArrowDown' ? 0.05 : -0.05), 0.15, 0.85);
      applySplitRatio();
    });
  })();

  // ----------------------------------------------------------
  // 8. 设置页
  // ----------------------------------------------------------
  function readSetup() {
    const name = el.inpName.value.trim();
    const id = el.inpId.value.trim();
    if (!name || !id) {
      showToast('请填写姓名和学号');
      (name ? el.inpId : el.inpName).focus();
      return null;
    }

    let score = parseFloat(el.inpScore.value);
    if (!isFinite(score)) score = DEFAULTS.score;
    score = Math.round(clamp(score, LIMITS.score[0], LIMITS.score[1]) * 10) / 10;
    const minutes = clamp(parseInt(el.inpTime.value, 10) || DEFAULTS.minutes, LIMITS.minutes[0], LIMITS.minutes[1]);

    // 回写规范化后的值
    el.inpScore.value = score.toFixed(1);
    el.inpTime.value = String(minutes);

    return { name: name, id: id, score: score, minutes: minutes };
  }

  function startExam(cfg) {
    state.userName = cfg.name;
    state.userId = cfg.id;
    state.totalScore = cfg.score;
    state.minutes = cfg.minutes;

    const exam = buildExam(cfg.score);
    state.questions = exam.questions;
    state.total = exam.total;

    state.index = 0;
    state.answers.clear();
    state.essayAnswer = '';
    state.passageKey = null;
    state.seconds = cfg.minutes * 60;
    state.startedAt = new Date();
    state.submittedAt = null;
    state.running = true;
    state.finished = false;

    el.navTitle.textContent = cfg.name + ' (' + cfg.id + ')';
    renderWatermark(cfg.name, cfg.id);

    el.viewSetup.hidden = true;
    el.viewFinish.hidden = true;
    el.viewQuiz.hidden = false;

    renderTimer();
    render();
    if (window.__examCam) window.__examCam.start();
  }

  el.btnStart.addEventListener('click', async function () {
    const cfg = readSetup();
    if (!cfg) return;

    try {
      if (!fullscreenElement()) await requestFullscreen();
      startExam(cfg);
      syncFullscreenLock();
      lockPortrait();
    } catch (err) {
      showToast('请允许全屏后再开始答题');
    }
  });

  el.restoreFullscreen.addEventListener('click', async function () {
    try {
      await requestFullscreen();
      syncFullscreenLock();
      lockPortrait();
    } catch (err) {
      showToast('浏览器未允许进入全屏');
    }
  });

  function handleFullscreenChange() {
    syncFullscreenLock();
    if (state.running && fullscreenElement()) lockPortrait();
  }
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

  // 输入姓名 / 学号时，水印实时跟着变
  function syncWatermark() {
    renderWatermark(el.inpName.value.trim(), el.inpId.value.trim());
  }
  el.inpName.addEventListener('input', syncWatermark);
  el.inpId.addEventListener('input', syncWatermark);

  el.setupBack.addEventListener('click', function () {
    showToast('返回（Demo 中仅提示）');
  });

  function updateSetupClock() {
    el.setupNow.textContent = fmtDate(new Date(), true);
  }

  // ----------------------------------------------------------
  // 9. 交卷 / 结果页
  // ----------------------------------------------------------
  function submit() {
    if (state.finished || !state.running) return;
    state.submittedAt = new Date();
    state.finished = true;
    state.running = false;
    closeSheet();
    if (window.__examCam) window.__examCam.stop();
    renderFinish();
    el.viewQuiz.hidden = true;
    el.viewFinish.hidden = false;
  }

  function renderFinish() {
    const used = Math.max(1, Math.round((state.submittedAt - state.startedAt) / 60000));
    const rows = [
      ['姓名', state.userName],
      ['学号', state.userId],
      ['领取时间', fmtDate(state.startedAt, false)],
      ['提交时间', fmtDate(state.submittedAt, false)],
      ['考试用时', used + ' 分钟'],
      ['提交方式', '学生交卷']
    ];
    el.finishCard.innerHTML = rows.map(function (r) {
      return '<div class="fcard__row">' +
               '<span class="fcard__k">' + r[0] + '：</span>' +
               '<span class="fcard__v">' + r[1] + '</span>' +
             '</div>';
    }).join('');
    tickFinishClock();
  }

  function tickFinishClock() {
    el.finishNow.textContent = fmtDate(new Date(), true);
  }

  // 结果页返回 → 回到设置页，可以重新配置再开考
  function backToSetup() {
    state.running = false;
    state.finished = false;
    el.viewFinish.hidden = true;
    el.viewQuiz.hidden = true;
    el.viewSetup.hidden = false;
    if (window.__examCam) window.__examCam.stop();
    el.fullscreenLock.hidden = true;
    exitFullscreen().catch(function () {});
    updateSetupClock();
    renderWatermark('', '');
  }

  el.finishBack.addEventListener('click', backToSetup);
  el.feedback.addEventListener('click', function () {
    showToast('反馈（Demo 中仅提示）');
  });

  // ----------------------------------------------------------
  // 10. 计时器
  // ----------------------------------------------------------
  function renderTimer() {
    const m = Math.floor(state.seconds / 60);
    const s = state.seconds % 60;
    el.timer.textContent = pad2(m) + "' " + pad2(s) + '"';
  }

  setInterval(function () {
    if (!el.viewSetup.hidden) { updateSetupClock(); return; }
    if (state.finished) { tickFinishClock(); return; }
    if (!state.running) return;
    if (state.seconds > 0) {
      state.seconds -= 1;
      renderTimer();
      if (state.seconds === 0) submit();     // 时间到自动交卷
    }
  }, 1000);

  // ----------------------------------------------------------
  // 11. Toast
  // ----------------------------------------------------------
  let toastTimer = null;
  function showToast(text) {
    el.toast.textContent = text;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 1800);
  }

  // ----------------------------------------------------------
  // 12. 启动
  // ----------------------------------------------------------
  updateSetupClock();
  renderWatermark('', '');

  // 桌面端：窗口不够高时等比缩放手机外框
  (function fitFrame() {
    const phone = document.querySelector('.phone');
    function update() {
      if (window.innerWidth <= 520) { phone.style.transform = ''; return; }
      const s = Math.min(1, (window.innerHeight - 40) / 917, (window.innerWidth - 40) / 420);
      phone.style.transform = s < 1 ? 'scale(' + s.toFixed(4) + ')' : '';
    }
    update();
    window.addEventListener('resize', update);
  })();
})();


/* ============================================================
   前置摄像头小窗（右上角，可拖动）
   ============================================================ */
(function initCamera() {
  'use strict';

  var cam = document.getElementById('cam');
  var video = document.getElementById('camVideo');
  var tip = document.getElementById('camTip');
  var app = document.getElementById('app');
  if (!cam || !video || !app) return;

  var CAM_W = 96;     // 与 CSS 中的宽高保持一致（竖向 3:4）
  var CAM_H = 128;
  var MARGIN = 4;
  var TOP_MIN = 52;   // 不拖进顶部状态栏留白
  var stream = null;
  var starting = false;

  /* ---------- 摄像头 ---------- */
  function setTip(html) {
    tip.innerHTML = html;
    tip.hidden = false;
    cam.classList.add('is-off');
  }

  function setOn() {
    tip.hidden = true;
    cam.classList.remove('is-off');
  }

  function start() {
    if (starting || stream) return;
    starting = true;
    cam.hidden = false;
    setTip('正在开启…');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setTip('当前环境不支持<br><span style="opacity:.72">需 HTTPS 或 localhost</span>');
      starting = false;
      return;
    }

    navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } }
    }).then(function (s) {
      stream = s;
      video.srcObject = s;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      setOn();
    }).catch(function (err) {
      var name = (err && err.name) || '';
      var msg = '无法开启摄像头<br><span style="opacity:.72">点击重试</span>';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        msg = '摄像头权限被拒绝<br><span style="opacity:.72">点击重试</span>';
      } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
        msg = '未找到前置摄像头';
      } else if (name === 'NotReadableError') {
        msg = '摄像头被占用<br><span style="opacity:.72">点击重试</span>';
      }
      setTip(msg);
    }).then(function () {
      starting = false;
    });
  }

  function stop() {
    if (stream) {
      stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { /* ignore */ } });
      stream = null;
    }
    video.srcObject = null;
    cam.hidden = true;
  }

  window.__examCam = { start: start, stop: stop };

  /* ---------- 拖动 ---------- */
  var drag = null;
  var moved = false;

  function appBox() {
    var r = app.getBoundingClientRect();
    return { w: r.width, h: r.height, left: r.left, top: r.top };
  }

  function place(x, y) {
    var r = appBox();
    var maxX = r.w - CAM_W - MARGIN;
    var maxY = r.h - CAM_H - MARGIN;
    cam.style.left = Math.max(MARGIN, Math.min(maxX, x)) + 'px';
    cam.style.top = Math.max(TOP_MIN, Math.min(maxY, y)) + 'px';
    cam.style.right = 'auto';
  }

  cam.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    var box = cam.getBoundingClientRect();
    var r = appBox();
    drag = {
      id: e.pointerId,
      dx: e.clientX - box.left,
      dy: e.clientY - box.top,
      x: box.left - r.left,
      y: box.top - r.top
    };
    moved = false;
    cam.classList.add('is-dragging');
    try { cam.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    e.preventDefault();
  });

  cam.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var r = appBox();
    var nx = e.clientX - r.left - drag.dx;
    var ny = e.clientY - r.top - drag.dy;
    if (Math.abs(nx - drag.x) > 3 || Math.abs(ny - drag.y) > 3) moved = true;
    place(nx, ny);
  });

  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    drag = null;
    cam.classList.remove('is-dragging');
    if (!moved && !stream) start();     // 轻点 = 重试
  }
  cam.addEventListener('pointerup', endDrag);
  cam.addEventListener('pointercancel', endDrag);

  cam.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!stream) start();
    }
  });

  window.addEventListener('resize', function () {
    var box = cam.getBoundingClientRect();
    var r = appBox();
    place(box.left - r.left, box.top - r.top);
  });
})();
