const LETTERS = ["A", "B", "C", "D", "E", "F"];

const baseQuestions = [
  { id: 1, type: "single", question: "Классиками российской исторической науки являются:", options: ["Соловьёв С.М., Ключевский В.О.", "Ленин В.И., Плеханов В.Г.", "Татищев В.Н., Ломоносов М.В."], correctIndex: 0 },
  { id: 2, type: "single", question: "Историко-генетический метод изучения истории заключается:", options: ["в раскрытии изменения явления в процессе его исторического движения", "в сопоставлении исторических объектов в пространстве и во времени", "в классификации исторических явлений, событий, объектов", "в описании исторических событий и явлений"], correctIndex: 0 },
  { id: 3, type: "single", question: "Отрасль исторической науки, изучающая её историю (накопление исторических знаний, истолкование исторических явлений, смену методологических направлений и др.):", options: ["методология", "археология", "источниковедение", "историография"], correctIndex: 3 },
  { id: 4, type: "single", question: "Как звали византийскую принцессу, ставшую супругой князя Владимира после его крещения?", options: ["София", "Ольга", "Анна", "Ирина"], correctIndex: 2 },
  { id: 5, type: "single", question: "Какой принцип был провозглашён на Любечском съезде?", options: ["единая власть киевского князя", "каждый да держит отчину свою", "все князья подчиняются Великому Новгороду", "отмена княжеских уделов"], correctIndex: 1 },
  { id: 6, type: "single", question: "Вира – это:", options: ["община в Древней Руси", "мера длины", "денежный штраф в пользу князя", "ханская грамота"], correctIndex: 2 },
  { id: 7, type: "single", question: "Какое племя восстало против князя Игоря во время сбора дани, что привело к его гибели?", options: ["полян", "древлян", "вятичей", "кривичей"], correctIndex: 1 },
  { id: 8, type: "single", question: "Какую религиозную реформу предпринял князь Владимир в 980 году — до принятия христианства?", options: ["признал равноправие всех существовавших на Руси верований", "ввёл единобожие, провозгласив верховным богом Сварога", "создал единый пантеон языческих богов во главе с Перуном", "запретил все языческие культы и объявил о переходе к атеизму"], correctIndex: 2 },
  { id: 9, type: "single", question: "Первые ханы Золотой Орды по своим религиозным воззрениям были:", options: ["иудеями", "христианами", "мусульманами", "язычниками"], correctIndex: 3 },
  { id: 10, type: "single", question: "Какое событие 1433 г. стало ярким символом начала междоусобной войны за московский престол между потомками Дмитрия Донского?", options: ["эпизод с «золотым поясом» на свадебном пиру Василия I", "захват Москвы Тохтамышем", "битва на реке Шелони", "подписание мирного договора с Литвой"], correctIndex: 0 },
  { id: 11, type: "single", question: "Что такое ярлык?", options: ["Ханская грамота, освобождавшая от налогов", "Ханская грамота, дававшая право проезда по землям Орды", "Ханская грамота, дававшая право управлять определенной территорией", "Ханская грамота, дававшая право на сбор налогов"], correctIndex: 2 },
  { id: 12, type: "single", question: "Князья, сыгравшие большую роль в возвышении и укреплении Московского княжества:", options: ["Василий II Темный, Василий III", "Дмитрий Донской, Василий Дмитриевич", "Даниил Александрович, Иван Калита"], correctIndex: 2 },
  { id: 13, type: "single", question: "Повесть XIV века о Куликовской битве называется:", options: ["Сказания о князьях владимирских", "Задонщина", "Слово о полку Игореве", "Хожение за три моря"], correctIndex: 1 },
  { id: 14, type: "single", question: "Каково было долгосрочное социально-правовое последствие принятия Судебника 1497 года в отношении крестьянского населения?", options: ["начало юридического оформления крепостного права через установление Юрьева дня и платы «пожилого»", "предоставление крестьянам права свободного перехода в любое время года", "запрет на владение землёй частными лицами, перевод всех крестьян в разряд государственных", "полное освобождение крестьян от феодальной зависимости"], correctIndex: 0 },
  { id: 15, type: "single", question: "Какой жанр древнерусской литературы получил широкое распространение в XIV–XV вв. и представлял собой повествование о реальных исторических событиях (например, «Задонщина»)?", options: ["слово", "житие", "хождение", "воинская повесть"], correctIndex: 3 },
  { id: 16, type: "single", question: "Отметьте лишний термин, не относящийся к периоду Смуты в России:", options: ["самозванцы", "семибоярщина", "ополчение", "ассамблеи"], correctIndex: 3 },
  { id: 17, type: "single", question: "Какой памятник литературы XI века представляет собой первый обширный свод христианских поучений и апологию православия на Руси?", options: ["Поучение Владимира Мономаха", "Повесть временных лет", "Слово о законе и благодати митрополита Иллариона", "Слово о полку Игореве"], correctIndex: 2 },
  { id: 18, type: "single", question: "Как назывался военный конфликт, длившийся с 1558 по 1583 год, в ходе которого Россия стремилась закрепиться на Балтийском побережье?", options: ["Русско-Литовская война", "Русско-Шведская война", "Ливонская война", "Северная война"], correctIndex: 2 },
  { id: 19, type: "single", question: "В какой крупной европейской войне Россия участвовала в 1756–1763 годах?", options: ["Война за испанское наследство", "Война за австрийское наследство", "Семилетняя война", "Северная война"], correctIndex: 2 },
  { id: 20, type: "single", question: "Какой мирный договор завершил Семилетнюю войну для России (1762 г.) и предусматривал возврат Пруссии занятых территорий?", options: ["Петербургский мир", "Губертусбургский мир", "Абоский мир", "Парижский мир"], correctIndex: 0 },
  { id: 21, type: "single", question: "В каком году началось самостоятельное правление Петра I, с которого обычно отсчитывают старт его реформ?", options: ["1696 г.", "1700 г.", "1682 г.", "1689 г."], correctIndex: 0 },
  { id: 22, type: "single", question: "Какая реформа касалась церковного управления и упразднила патриаршество (1721 г.)?", options: ["введение приходского самоуправления", "секуляризация церковных земель", "учреждение патриархата", "создание Синода"], correctIndex: 3 },
  { id: 23, type: "single", question: "Какое культурное явление характерно для XVII века и ознаменовало «обмирщение» искусства, рост светских мотивов и интереса к человеческой личности?", options: ["возрождение летописания", "распространение иконописи строгого канона", "появление шатрового зодчества", "развитие парсуны (раннего портрета)"], correctIndex: 3 },
  { id: 24, type: "single", question: "Судебная реформа 1864 года вводила (лишнее отметить — как правильный ответ)?", options: ["Сословный суд", "Новые судебные уставы", "Суд присяжных", "Мировые суды", "Всесословный суд"], correctIndex: 0 },
  { id: 25, type: "single", question: "Партия, выражавшая интересы крупной буржуазии, созданная в 1905 году в России, называлась...?", options: ["РСДРП", "Партия социал-революционеров", "Партия конституционных демократов", "Союз 17 октября"], correctIndex: 3 },
  { id: 26, type: "single", question: "Годы правления последнего российского императора?", options: ["1896–1918 гг.", "1898–1917 гг.", "1894–1917 гг.", "1891–1917 гг."], correctIndex: 2 },
  { id: 27, type: "single", question: "Русско-японская война начала XX века проходила в следующие годы?", options: ["1906–1907 гг.", "1905–1907 гг.", "1904–1905 гг.", "1904–1906 гг."], correctIndex: 2 },
  { id: 28, type: "single", question: "Первая Государственная Дума работала в Санкт-Петербурге с ________ года?", options: ["апрель – июнь 1906 г.", "ноябрь 1906 г.", "20 февраля – 3 июня 1907 г.", "15 ноября 1912 г. – 25 февраля 1917 г.", "1 ноября 1907 г. – 9 июня 1912 г."], correctIndex: 0 },
  { id: 29, type: "single", question: "Командующий немецкой армией, попавший в плен в ходе Сталинградской битвы?", options: ["Маннергейм", "Риббентроп", "Паулюс", "Гудериан"], correctIndex: 2 },
  { id: 30, type: "single", question: "Кто возглавлял СССР в период с ноября 1982 по февраль 1984 г.?", options: ["Андропов Ю.В.", "Черненко К. У.", "Горбачев М.С.", "Брежнев Л.И."], correctIndex: 0 },
  { id: 31, type: "single", question: "Одной из основных целей реформы школьного образования 60-х годов стала следующая:", options: ["понижение уровня трудовой дисциплины", "связь школы и производства", "изменение школьной формы", "продление сроков обучения"], correctIndex: 1 },
  { id: 32, type: "single", question: "В каком году произошел «Кронштадтский мятеж», после которого в России была введена НЭП?", options: ["1923 г.", "1922 г.", "1921 г.", "1924 г."], correctIndex: 2 },
  { id: 33, type: "single", question: "В каком году СССР приняли в Лигу наций?", options: ["1933", "1934", "1923", "1930"], correctIndex: 1 },
  { id: 34, type: "single", question: "В.В. Путин был впервые избран президентом РФ в ___ году?", options: ["2000 г.", "2002 г.", "2001 г.", "1999 г."], correctIndex: 0 },
  { id: 35, type: "match", question: "Соотнесите этапы перестройки с их содержанием.", prompts: ["Весна 1989 – август 1991 г.", "Апрель 1985 – январь 1987 гг.", "1987 – весна 1989 г."], options: ["омолаживание состава партийно-государственных руководителей, поддержка ими перестройки.", "Введение поста Президента СССР, центристская политика Горбачева все больше совпадала с позицией консерваторов.", "Разделение властей. Установление двухуровневой системы законодательной власти — Съезда народных депутатов и Верховного Совета СССР, избираемого из депутатов съезда. Закон об изменении избирательной системы."], correctMatches: [1, 0, 2] }
];

const storage = {
  getMistakes() {
    try { return JSON.parse(localStorage.getItem("historyQuizMistakes") || "[]"); } catch { return []; }
  },
  setMistakes(value) { localStorage.setItem("historyQuizMistakes", JSON.stringify(value)); },
};

const state = {
  screen: "home",
  questions: [],
  questionIndex: 0,
  answers: {},
  mistakes: storage.getMistakes(),
  mistakeMode: false,
  currentRoundIds: [],
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepareQuestion(question) {
  if (question.type === "single") {
    const order = shuffle(question.options.map((_, index) => index));
    const options = order.map(index => question.options[index]);
    const correctIndex = order.indexOf(question.correctIndex);
    return { ...question, options, correctIndex };
  }

  if (question.type === "match") {
    const order = shuffle(question.options.map((_, index) => index));
    const options = order.map(index => question.options[index]);
    const correctMatches = question.correctMatches.map(originalIndex => order.indexOf(originalIndex));
    return { ...question, options, correctMatches };
  }

  return { ...question };
}

function prepareQuestions(questions) {
  return shuffle(questions.map(prepareQuestion));
}

function startFullQuiz() {
  state.screen = "quiz";
  state.mistakeMode = false;
  state.questionIndex = 0;
  state.answers = {};
  state.questions = prepareQuestions(baseQuestions);
  state.currentRoundIds = state.questions.map(q => q.id);
  render();
}

function startMistakesQuiz() {
  if (!state.mistakes.length) return;
  state.screen = "quiz";
  state.mistakeMode = true;
  state.questionIndex = 0;
  state.answers = {};
  state.questions = prepareQuestions(baseQuestions.filter(q => state.mistakes.includes(q.id)));
  state.currentRoundIds = state.questions.map(q => q.id);
  render();
}

function goHome() {
  state.screen = "home";
  state.questionIndex = 0;
  state.answers = {};
  state.questions = [];
  state.mistakeMode = false;
  render();
}

function getQuestionById(id) {
  return baseQuestions.find(q => q.id === id);
}

function isCorrect(question, answer) {
  if (question.type === "single") return answer === question.correctIndex;
  if (question.type === "match") {
    return Array.isArray(answer) && question.correctMatches.every((v, i) => answer[i] === v);
  }
  return false;
}

function renderHome() {
  return `
    <div class="container">
      <div class="card">
        <div class="title-row">
          <div class="icon-box">📚</div>
          <div>
            <h1 style="margin:0;font-size:36px;">Тест по истории</h1>
            <p class="muted" style="margin:6px 0 0;">35 вопросов, подсветка ответов и раздел с ошибками</p>
          </div>
        </div>

        <div class="grid grid-3" style="margin-top:18px;">
          <div class="small-card"><div class="stat-label">Всего вопросов</div><div class="stat-value">35</div></div>
          <button class="small-card clickable-card" onclick="startMistakesQuiz()" ${state.mistakes.length ? "" : "disabled"}>
            <div class="stat-label">Ошибок накоплено</div>
            <div class="stat-value">${state.mistakes.length}</div>
            <div class="muted" style="margin-top:8px;font-size:13px;">Нажми, чтобы прорешать</div>
          </button>
          <div class="small-card"><div class="stat-label">Режим</div><div class="stat-value" style="font-size:22px;">Подготовка</div></div>
        </div>

        <div class="grid grid-2" style="margin-top:16px;">
          <button class="btn" onclick="startFullQuiz()">Начать тест</button>
          <button class="btn secondary" onclick="openMistakesScreen()">Открыть ошибки</button>
        </div>
      </div>
    </div>
  `;
}

function openMistakesScreen() {
  state.screen = "mistakes";
  render();
}

function renderMistakes() {
  const items = state.mistakes.map(id => {
    const q = getQuestionById(id);
    return `<div class="error-item"><div class="muted" style="margin-bottom:6px;">Вопрос ${q.id}</div><div>${q.question}</div></div>`;
  }).join("");

  return `
    <div class="container">
      <div class="btn-row" style="margin-bottom:14px;">
        <button class="btn outline" onclick="goHome()">На главную</button>
        <button class="btn" onclick="startMistakesQuiz()" ${state.mistakes.length ? "" : "disabled"}>Прорешать ошибки</button>
      </div>
      <div class="card">
        <h2 style="margin-top:0;">Раздел «Ошибки»</h2>
        ${state.mistakes.length ? `<div class="list">${items}</div>` : `<div class="center"><div style="font-size:40px;">✅</div><div style="font-size:22px;font-weight:700;">Пока ошибок нет</div><p class="muted">Когда ответишь неправильно, вопрос появится здесь.</p></div>`}
      </div>
    </div>
  `;
}

function renderSingleQuestion(question, answer) {
  return question.options.map((option, idx) => {
    let cls = "option-btn";
    const answered = typeof answer === "number";
    if (answered) {
      if (idx === question.correctIndex) cls += " correct";
      else if (idx === answer && answer !== question.correctIndex) cls += " wrong";
    }
    return `
      <button class="${cls}" onclick="answerSingle(${idx})" ${answered ? "disabled" : ""}>
        <div class="option-inner">
          <div class="option-letter">${LETTERS[idx] || idx + 1}</div>
          <div>${option}</div>
        </div>
      </button>
    `;
  }).join("");
}

function renderMatchQuestion(question, answer) {
  const answered = Array.isArray(answer) && answer.length === question.prompts.length && answer.every(v => typeof v === "number");
  const rows = question.prompts.map((prompt, promptIdx) => {
    const selected = Array.isArray(answer) ? answer[promptIdx] : undefined;
    let result = "";
    if (answered) {
      const ok = selected === question.correctMatches[promptIdx];
      result = `<div class="match-result" style="color:${ok ? "#15803d" : "#b91c1c"};">${ok ? "Правильно" : "Неправильно"}</div>`;
    }
    return `
      <div class="match-card">
        <div style="font-weight:700;margin-bottom:10px;">${prompt}</div>
        <select class="select" onchange="answerMatch(${promptIdx}, this.value)" ${answered ? "disabled" : ""}>
          <option value="">Выберите вариант</option>
          ${question.options.map((opt, optIdx) => `<option value="${optIdx}" ${selected === optIdx ? "selected" : ""}>${opt}</option>`).join("")}
        </select>
        ${result}
      </div>
    `;
  }).join("");
  return rows;
}

function renderQuiz() {
  const question = state.questions[state.questionIndex];
  const answer = state.answers[question.id];
  const progress = Math.round(((state.questionIndex + 1) / state.questions.length) * 100);
  const answered = question.type === "single"
    ? typeof answer === "number"
    : Array.isArray(answer) && answer.length === question.prompts.length && answer.every(v => typeof v === "number");

  return `
    <div class="container">
      <div class="top-row" style="margin-bottom:14px;">
        <button class="btn outline" onclick="goHome()">На главную</button>
        <div class="badge">${state.mistakeMode ? "Режим: ошибки" : "Режим: полный тест"}</div>
      </div>
      <div class="card">
        <div class="top-row">
          <div>
            <h2 style="margin:0;font-size:34px;">Вопрос ${state.questionIndex + 1}</h2>
            <div class="muted" style="margin-top:4px;">из ${state.questions.length}</div>
          </div>
          <div style="text-align:right;">
            <div class="muted" style="font-size:14px;">Прогресс</div>
            <div style="font-weight:700;">${progress}%</div>
          </div>
        </div>
        <div class="progress-wrap">
          <div class="progress-bar"><div class="progress-fill" style="width:${progress}%;"></div></div>
        </div>

        <div class="question-box" style="margin-top:18px;">
          <div style="font-size:20px;line-height:1.5;font-weight:700;">${question.question}</div>
        </div>

        <div class="grid" style="margin-top:18px;">
          ${question.type === "single" ? renderSingleQuestion(question, answer) : renderMatchQuestion(question, answer)}
        </div>

        <div class="btn-row" style="justify-content:space-between;margin-top:18px;">
          <button class="btn outline" onclick="prevQuestion()" ${state.questionIndex === 0 ? "disabled" : ""}>Назад</button>
          <button class="btn" onclick="nextQuestion()" ${answered ? "" : "disabled"}>${state.questionIndex === state.questions.length - 1 ? "Завершить" : "Дальше"}</button>
        </div>
      </div>
    </div>
  `;
}

function answerSingle(optionIndex) {
  const question = state.questions[state.questionIndex];
  if (state.answers[question.id] !== undefined) return;
  state.answers[question.id] = optionIndex;
  if (optionIndex !== question.correctIndex && !state.mistakes.includes(question.id)) {
    state.mistakes.push(question.id);
    storage.setMistakes(state.mistakes);
  }
  render();
}

function answerMatch(promptIndex, value) {
  const question = state.questions[state.questionIndex];
  const idx = value === "" ? undefined : Number(value);
  const current = Array.isArray(state.answers[question.id]) ? [...state.answers[question.id]] : Array(question.prompts.length).fill(undefined);
  current[promptIndex] = idx;
  state.answers[question.id] = current;

  const completed = current.every(v => typeof v === "number");
  if (completed && !isCorrect(question, current) && !state.mistakes.includes(question.id)) {
    state.mistakes.push(question.id);
    storage.setMistakes(state.mistakes);
  }
  render();
}

function prevQuestion() {
  if (state.questionIndex > 0) {
    state.questionIndex -= 1;
    render();
  }
}

function nextQuestion() {
  if (state.questionIndex < state.questions.length - 1) {
    state.questionIndex += 1;
    render();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  if (state.mistakeMode) {
    const roundIds = new Set(state.currentRoundIds);
    const stillWrong = state.currentRoundIds.filter(id => {
      const q = state.questions.find(item => item.id === id) || getQuestionById(id);
      return !isCorrect(q, state.answers[id]);
    });
    state.mistakes = state.mistakes.filter(id => !roundIds.has(id));
    for (const id of stillWrong) {
      if (!state.mistakes.includes(id)) state.mistakes.push(id);
    }
    storage.setMistakes(state.mistakes);
  }
  state.screen = "result";
  render();
}

function renderResult() {
  const total = state.questions.length;
  const correct = state.questions.filter(q => isCorrect(q, state.answers[q.id])).length;
  const wrong = total - correct;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  return `
    <div class="container">
      <div class="card">
        <div class="title-row">
          <div class="icon-box">🏆</div>
          <div>
            <h1 style="margin:0;font-size:34px;">Результат</h1>
            <p class="muted" style="margin:6px 0 0;">${state.mistakeMode ? "Повтор ошибок завершён" : "Основной тест завершён"}</p>
          </div>
        </div>

        <div class="grid grid-3" style="margin-top:18px;">
          <div class="small-card"><div class="stat-label">Правильно</div><div class="stat-value">${correct}</div></div>
          <div class="small-card"><div class="stat-label">Неправильно</div><div class="stat-value">${wrong}</div></div>
          <div class="small-card"><div class="stat-label">Процент</div><div class="stat-value">${percent}%</div></div>
        </div>

        <div style="margin-top:18px;">
          <div class="top-row" style="margin-bottom:8px;"><div class="muted">Успешность</div><div>${percent}%</div></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${percent}%;"></div></div>
        </div>

        <div class="grid grid-2" style="margin-top:18px;">
          <button class="btn" onclick="startFullQuiz()">Пройти весь тест заново</button>
          <button class="btn secondary" onclick="startMistakesQuiz()" ${state.mistakes.length ? "" : "disabled"}>Повторить ошибки</button>
        </div>
        <div style="margin-top:12px;"><button class="btn outline" style="width:100%;" onclick="goHome()">На главную</button></div>
      </div>
    </div>
  `;
}

function render() {
  const app = document.getElementById("app");
  if (state.screen === "home") app.innerHTML = renderHome();
  else if (state.screen === "mistakes") app.innerHTML = renderMistakes();
  else if (state.screen === "quiz") app.innerHTML = renderQuiz();
  else if (state.screen === "result") app.innerHTML = renderResult();
}

window.startFullQuiz = startFullQuiz;
window.startMistakesQuiz = startMistakesQuiz;
window.goHome = goHome;
window.openMistakesScreen = openMistakesScreen;
window.answerSingle = answerSingle;
window.answerMatch = answerMatch;
window.prevQuestion = prevQuestion;
window.nextQuestion = nextQuestion;

render();
