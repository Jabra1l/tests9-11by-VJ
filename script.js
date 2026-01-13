// =================== Функции =====================

// Перемешивание массива
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// =================== Тесты =======================
const tests = {
    geo: [
        {q:"Кадом уқёнус калонтарин аст?", a:["Атлантик","Ором","Ҳинд","Яхбанд"], c:1},
        {q:"Қитъаи калонтарин?", a:["Аврупо","Осиё","Африка","Амрико"], c:1},
        {q:"Харита чӣ нишон медиҳад?", a:["Вақт","Макон","Ҳарорат","Садо"], c:1},
        {q:"Кадом кӯҳ баландтар аст?", a:["Алп","Ҳимолой","Тиёншон","Урал"], c:1},
        {q:"Экватор чист?", a:["Кӯҳ","Хат","Дарё","Қитъа"], c:1},
        {q:"Кадом давлат баҳр надорад?", a:["Италия","Норвегия","Швейтсария","Испания"], c:2},
        {q:"Иқлим чист?", a:["Об","Об-ҳаво","Харита","Шамол"], c:1},
        {q:"Қутбҳо дар куҷоянд?", a:["Экватор","Шимол ва Ҷануб","Ғарб","Шарқ"], c:1},
        {q:"Дарё ба куҷо мерезад?", a:["Кӯҳ","Баҳр","Осмон","Ҷангал"], c:1},
        {q:"Қитъа чандто аст?", a:["4","5","6","7"], c:3},
        {q:"Сахро чист?", a:["Ҷангал","Биёбон","Кӯҳ","Дарё"], c:1},
        {q:"Харитаи сиёсӣ нишон медиҳад?", a:["Кӯҳ","Сарҳад","Иқлим","Об"], c:1},
        {q:"Кадом уқёнус сардтар аст?", a:["Ором","Атлантик","Яхбанд","Ҳинд"], c:2},
        {q:"Баландӣ чиро нишон медиҳад?", a:["Фосила","Сатҳ","Самт","Суръат"], c:1},
        {q:"Кадом қитъа гармтар аст?", a:["Африка","Аврупо","Антарктида","Осиё"], c:0},
        {q:"Кадом баҳр баста аст?", a:["Сиёҳ","Арал","Сурх","Кариб"], c:1},
        {q:"Масштаб чист?", a:["Андоза","Таносуб","Ранг","Шакл"], c:1},
        {q:"Кадом давлат калон аст?", a:["Фаронса","Чин","Ҷопон","Италия"], c:1},
        {q:"Шимол бо чӣ муайян мешавад?", a:["Қутб","Офтоб","Соя","Об"], c:0},
        {q:"География чиро меомӯзад?", a:["Таърих","Макон","Забон","Адабиёт"], c:1}
    ],
    history: [
        {q:"Таърих чиро меомӯзад?", a:["Оянда","Гузашта","Табиат","Забон"], c:1},
        {q:"Сарчашмаи таърихӣ чист?", a:["Афсона","Ҳуҷҷат","Хаёл","Реклама"], c:1},
        {q:"Аср чанд сол дорад?", a:["10","50","100","1000"], c:2},
        {q:"Тақвим барои чӣ лозим?", a:["Вақт","Ҷой","Масофа","Ҳарорат"], c:0},
        {q:"Империя чист?", a:["Шаҳр","Давлати калон","Қишлоқ","Ҷазира"], c:1},
        {q:"Ҷанг чӣ аст?", a:["Бозӣ","Низоъ","Сайр","Созиш"], c:1},
        {q:"Сулҳ чӣ маъно дорад?", a:["Низоъ","Созиш","Ҷанг","Фишор"], c:1},
        {q:"Солнома чист?", a:["Ҳикоя","Сабт","Афсона","Қоида"], c:1},
        {q:"Подшоҳ кист?", a:["Роҳбар","Омӯзгор","Сарбоз","Кишоварз"], c:0},
        {q:"Инқилоб чист?", a:["Оромӣ","Тағйироти калон","Сайр","Созиш"], c:1},
        {q:"Сана чист?", a:["Ҷой","Вақт","Шахс","Ҳодиса"], c:1},
        {q:"Давра чист?", a:["Фосила","Замон","Макон","Ранг"], c:1},
        {q:"Қонун чист?", a:["Маслиҳат","Қоида","Афсона","Реклама"], c:1},
        {q:"Таърихнигор кист?", a:["Муҳандис","Таърихшинос","Сайёҳ","Шоир"], c:1},
        {q:"Маданият чист?", a:["Ҷанг","Мерос","Фишор","Қоида"], c:1},
        {q:"Тамаддун чист?", a:["Дараҷа","Пешрафт","Бозӣ","Ҷазира"], c:1},
        {q:"Асри миёна кадом аст?", a:["XV–XVIII","V–XV","I–V","XX"], c:0},
        {q:"Қадим чӣ маъно дорад?", a:["Нав","Кӯҳна","Оянда","Ҳозира"], c:1},
        {q:"Сарчашмаи хаттӣ?", a:["Санг","Ҳуҷҷат","Овоз","Расм"], c:1},
        {q:"Таърих барои чӣ лозим?", a:["Фаҳмиш","Хаёл","Зебоӣ","Бозӣ"], c:0}
    ],
    tj: [
        {q:"Калимаи абстрактӣ кадом аст?", a:["Санг","Адолат","Дарахт","Китоб"], c:1},
        {q:"Матни мантиқӣ чӣ дорад?", a:["Эҳсос","Пайдарпайӣ","Ороиш","Қофия"], c:1},
        {q:"Синоними «таҳлил»?", a:["Баррасӣ","Пинҳонкунӣ","Ороиш","Нусхабардорӣ"], c:0},
        {q:"Кадом ҷумла далел аст?", a:["Ман фикр мекунам","Ба назарам","Тадқиқот исбот кард","Шояд"], c:2},
        {q:"Антоними «калон»?", a:["Васеъ","Баланд","Хурд","Дароз"], c:2},
        {q:"Калимаи умумӣ?", a:["Саг","Гурба","Ҳайвон","Асп"], c:2},
        {q:"Барои хулоса кадом калима лозим?", a:["Аммо","Зеро","Пас","Гарчанде"], c:2},
        {q:"Кадом услуб илмӣ аст?", a:["Эҳсосӣ","Гуфтугӯӣ","Илмӣ","Бадеӣ"], c:2},
        {q:"Матни илмӣ чӣ надорад?", a:["Факт","Истилоҳ","Эҳсос","Мантиқ"], c:2},
        {q:"Далели қавӣ чист?", a:["Андеша","Эҳсос","Омор","Тахмин"], c:2},
        {q:"Сабаб ва натиҷа ин…", a:["Пайванд","Бозӣ","Тасодуф","Ороиш"], c:0},
        {q:"Калимаи китобӣ?", a:["Раванд","Хона","Об","Даст"], c:0},
        {q:"Кадом зиёдатист?", a:["Тез","Оҳиста","Ором","Миз"], c:3},
        {q:"Мантиқ барои чӣ лозим?", a:["Ороиш","Фаҳмиш","Хаёл","Суръат"], c:1},
        {q:"Мақсади баҳс?", a:["Ғалаба","Ҳақиқат","Ханда","Зебоӣ"], c:1},
        {q:"Ҷумлаи объективӣ?", a:["Ман мехоҳам","Ба фикрам","Маълумот нишон медиҳад","Ман фикр мекунам"], c:2},
                {q:"Антоними «афзоиш»?", a:["Коҳиш","Илова","Баландӣ","Васеъшавӣ"], c:0},
        {q:"Матн чӣ гуна фаҳмо мешавад?", a:["Эҳсос","Сохтор","Ороиш","Қофия"], c:1},
        {q:"Калимаи абстрактӣ?", a:["Озодӣ","Курсӣ","Қалам","Девор"], c:0},
        {q:"Мантиқ чист?", a:["Бетартибӣ","Қоида","Эҳсос","Фантазия"], c:1}
    ],

    ru: [
        {q:"Какая формулировка является фактом?", a:["Я думаю","Возможно","Данные показывают","По моему мнению"], c:2},
        {q:"Синоним слова «анализировать»?", a:["Анализировать","Скрывать","Украшать","Повторять"], c:0},
        {q:"Что делает текст логичным?", a:["Эмоции","Связность","Объём","Оформление"], c:1},
        {q:"Какое слово является абстрактным?", a:["Стол","Дом","Свобода","Ручка"], c:2},
        {q:"Что не относится к доказательству?", a:["Факт","Пример","Мнение","Статистика"], c:2},
        {q:"Антоним слова «увеличить»?", a:["Добавить","Расширить","Повысить","Уменьшить"], c:3},
        {q:"Какой стиль является нейтральным?", a:["Разговорный","Научный","Эмоциональный","Художественный"], c:1},
        {q:"Слово, выражающее вывод?", a:["Но","Хотя","Итак","Потому что"], c:2},
        {q:"Что является лишним?", a:["Яблоко","Груша","Морковь","Виноград"], c:2},
        {q:"Что важно для рассуждения?", a:["Рифма","Скорость","Структура","Высота"], c:2},
        {q:"Какое предложение объективно?", a:["Мне нравится","По-моему","Я считаю","Исследование показало"], c:3},
        {q:"Что такое логика?", a:["Эмоция","Фантазия","Порядок","Хаос"], c:2},
        {q:"Общее понятие?", a:["Ель","Сосна","Дерево","Куст"], c:2},
        {q:"Что не характерно для научного текста?", a:["Факт","Логика","Эмоции","Термины"], c:2},
        {q:"Причина и следствие — это…", a:["Связь","Случайность","Украшение","Игра"], c:0},
        {q:"Что делает аргумент сильнее?", a:["Эмоция","Мнение","Факт","Вопрос"], c:2},
        {q:"Какое слово является книжным?", a:["Стол","Дом","Процесс","Рука"], c:2},
        {q:"Главная цель рассуждения?", a:["Красота","Истина","Смех","Скорость"], c:1},
        {q:"Что является лишним?", a:["Быстро","Медленно","Тихо","Стул"], c:3},
        {q:"Логика помогает…", a:["Смешивать","Понимать","Украшать","Фантазировать"], c:1}
   ],

    en: [
        {q:"What is a fact?", a:["Opinion","Feeling","Proven information","Guess"], c:2},
        {q:"Synonym of analyze?", a:["Break down","Hide","Decorate","Repeat"], c:0},
        {q:"Opposite of increase?", a:["Add","Raise","Reduce","Expand"], c:2},
        {q:"Abstract word?", a:["Table","Freedom","Book","Pen"], c:1},
        {q:"Logical text has?", a:["Emotion","Structure","Decoration","Rhyme"], c:1},
        {q:"What is evidence?", a:["Opinion","Fact","Guess","Feeling"], c:1},
        {q:"Purpose of logic?", a:["Confuse","Understand","Decorate","Dream"], c:1},
        {q:"Which is objective?", a:["I think","I like","Research shows","In my view"], c:2},
        {q:"Opposite of fast?", a:["Quick","Slow","Strong","Big"], c:1},
        {q:"General word?", a:["Apple","Fruit","Pear","Grape"], c:1},
        {q:"Scientific style avoids?", a:["Facts","Terms","Emotions","Logic"], c:2},
        {q:"Cause and effect is?", a:["Link","Chance","Game","Art"], c:0},
        {q:"Bookish word?", a:["Process","Home","Hand","Water"], c:0},
        {q:"Strong argument uses?", a:["Emotion","Opinion","Facts","Questions"], c:2},
        {q:"Logic helps to?", a:["Mix","Understand","Decorate","Confuse"], c:1},
        {q:"Opposite of old?", a:["Ancient","New","Past","Used"], c:1},
        {q:"Abstract idea?", a:["Chair","Justice","Wall","Stone"], c:1},
        {q:"Purpose of reasoning?", a:["Beauty","Truth","Speed","Fun"], c:1},
        {q:"Logical connector?", a:["But","Because","Therefore","Although"], c:2},
        {q:"Which is extra?", a:["Fast","Slow","Quiet","Chair"], c:3}
    ]
};


// Переменные
let currentSubject = "";
let currentTestQuestions = [];
let currentQuestionIndex = 0;
let currentScore = 0;
let currentTimeInSeconds = 300;
let timerInterval;
let hasAnsweredCurrentQuestion = false;
let testResultsHistory = []; // {name, subject, score, percent, grade, date, time}

const menuDiv = document.getElementById("menu");
const testDiv = document.getElementById("test");
const resultDiv = document.getElementById("result");
const historyDiv = document.getElementById("history");
const historyListDiv = document.getElementById("historyList");
const studentNameInput = document.getElementById("studentName");
const subjectTitleElement = document.getElementById("subjectTitle");
const questionNumberElement = document.getElementById("qNum");
const timerElement = document.getElementById("timer");
const questionTextElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");

// ================== Начало теста ==================
function startTest(subject){
    if(!studentNameInput.value){ alert("Номро ворид кунед"); return; }
    currentSubject = subject;
    currentTestQuestions = JSON.parse(JSON.stringify(tests[subject]));
    shuffleArray(currentTestQuestions);

    // перемешиваем ответы
    currentTestQuestions.forEach(qObj=>{
        let answerObjects = qObj.a.map((t,i)=>({text:t,index:i}));
        shuffleArray(answerObjects);
        qObj.a = answerObjects.map(a=>a.text);
        answerObjects.forEach((a,i)=>{if(a.index===qObj.c) qObj.c=i;});
    });

    menuDiv.classList.add("hidden");
    testDiv.classList.remove("hidden");
    subjectTitleElement.innerText = "Фан: " + getSubjectName(currentSubject);
    currentScore=0; currentQuestionIndex=0; currentTimeInSeconds=300;
    timerElement.textContent="05:00";
    startTimer();
    loadQuestion();
}

// ================== Таймер ==================
function startTimer(){
    clearInterval(timerInterval);
    timerInterval = setInterval(()=>{
        currentTimeInSeconds--;
        let minutes = String(Math.floor(currentTimeInSeconds/60)).padStart(2,"0");
        let seconds = String(currentTimeInSeconds%60).padStart(2,"0");
        timerElement.textContent=`${minutes}:${seconds}`;
        if(currentTimeInSeconds<=0) finishTest();
    },1000);
}

// ================== Загрузка вопроса ==================
function loadQuestion(){
    hasAnsweredCurrentQuestion=false;
    questionNumberElement.textContent=currentQuestionIndex+1;
    questionTextElement.textContent=currentTestQuestions[currentQuestionIndex].q;
    answersContainer.innerHTML="";
    currentTestQuestions[currentQuestionIndex].a.forEach((ans,idx)=>{
        const btn=document.createElement("button");
        btn.textContent=ans;
        btn.onclick=()=>answerQuestion(idx,btn);
        answersContainer.appendChild(btn);
    });
}

// ================== Ответ на вопрос ==================
function answerQuestion(selectedIndex,btn){
    if(hasAnsweredCurrentQuestion) return;
    hasAnsweredCurrentQuestion=true;
    const correctIndex = currentTestQuestions[currentQuestionIndex].c;
    const allButtons = answersContainer.querySelectorAll("button");
    allButtons.forEach((b,i)=>{
        b.disabled=true;
        if(i===correctIndex) b.classList.add("correct");
    });
    if(selectedIndex===correctIndex) currentScore+=10;
    else btn.classList.add("wrong");
}

// ================== Следующий вопрос ==================
function nextQuestion(){
    if(!hasAnsweredCurrentQuestion) return;
    currentQuestionIndex++;
    if(currentQuestionIndex>=currentTestQuestions.length) finishTest();
    else loadQuestion();
}

// ================== Конец теста ==================
function finishTest(){
    clearInterval(timerInterval);
    testDiv.classList.add("hidden");
    resultDiv.classList.remove("hidden");

    const percent=Math.round(currentScore/(currentTestQuestions.length*10)*100);
    const grade=percent>=90?10:percent>=80?9:percent>=70?8:percent>=60?7:percent>=50?6:percent>=40?5:percent>=30?4:percent>=20?3:percent>=10?2:1;

    const now=new Date();
    testResultsHistory.push({
        name: studentNameInput.value,
        subject: getSubjectName(currentSubject),
        score: currentScore,
        percent: percent,
        grade: grade,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString()
    });

    resultDiv.innerHTML=`
        <h2>Тест ба итмом расид</h2>
        <p><b>Хонанда:</b> ${studentNameInput.value}</p>
        <p><b>Фан:</b> ${getSubjectName(currentSubject)}</p>
        <p><b>Хол:</b> ${currentScore}/${currentTestQuestions.length*10}</p>
        <p><b>Фоиз:</b> ${percent}%</p>
        <p><b>Баҳо:</b> ${grade}</p>
        <button class="next" onclick="goToMenu()">Ба саҳифаи асосӣ</button>
        <button class="next" onclick="showAllResults()">Натиҷаҳои ҳамаи фанҳо</button>
    `;
}

// ================== Главное меню ==================
function goToMenu(){
    testDiv.classList.add("hidden");
    resultDiv.classList.add("hidden");
    historyDiv.classList.add("hidden");
    menuDiv.classList.remove("hidden");
}

// ================== История результатов ==================
function showAllResults(){
    menuDiv.classList.add("hidden");
    resultDiv.classList.add("hidden");
    historyDiv.classList.remove("hidden");
    historyListDiv.innerHTML="";

    if(testResultsHistory.length===0){
        const div=document.createElement("div");
        div.textContent="Натиҷаҳо холӣ аст";
        div.style.textAlign="center";
        div.style.fontSize="20px";
        div.style.fontWeight="600";
        div.style.padding="40px 0";
        historyListDiv.appendChild(div);
    } else {
        const table=document.createElement("table");
        table.style.width="100%";
        table.style.borderCollapse="collapse";
        const headerRow=document.createElement("tr");
        ["Хонанда","Фан","Хол","Фоиз","Баҳо","Сана","Сомон"].forEach(text=>{
            const th=document.createElement("th");
            th.textContent=text;
            th.style.border="1px solid #c7d2fe";
            th.style.padding="10px";
            headerRow.appendChild(th);
        });
        table.appendChild(headerRow);
        testResultsHistory.forEach(r=>{
            const tr=document.createElement("tr");
            [r.name,r.subject,r.score,r.percent+"%",r.grade,r.date,r.time].forEach(val=>{
                const td=document.createElement("td");
                td.textContent=val;
                td.style.border="1px solid #c7d2fe";
                td.style.padding="10px";
                td.style.textAlign="center";
                tr.appendChild(td);
            });
            table.appendChild(tr);
        });
        historyListDiv.appendChild(table);
    }

    const backBtn=document.createElement("button");
    backBtn.textContent="Ба саҳифаи асосӣ";
    backBtn.className="next";
    backBtn.style.marginTop="20px";
    backBtn.onclick=goToMenu;
    historyListDiv.appendChild(backBtn);
}

// ================== Названия предметов ==================
function getSubjectName(code){
    const map={geo:"География",history:"Таърих",tj:"Тоҷикӣ",ru:"Русӣ",en:"English"};
    return map[code]||code;
}
