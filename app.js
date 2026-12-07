<!DOCTYPE html>
<html lang="tg">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Тест аз математика - Синфи 5</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background-color: #f0f4f8;
            color: #1e293b;
            margin: 0;
            padding: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }
        .quiz-container {
            background: #ffffff;
            border-radius: 16px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
            width: 100%;
            max-width: 600px;
            padding: 25px;
            box-sizing: border-box;
        }
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 12px;
            margin-bottom: 20px;
        }
        .topic-badge {
            background-color: #e0e7ff;
            color: #3730a3;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
        }
        .progress {
            font-size: 14px;
            font-weight: bold;
            color: #64748b;
        }
        .question-text {
            font-size: 19px;
            font-weight: 600;
            margin-bottom: 20px;
            line-height: 1.5;
        }
        .options-list {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .option-btn {
            background-color: #f8fafc;
            border: 2px solid #cbd5e1;
            border-radius: 12px;
            padding: 14px 18px;
            font-size: 16px;
            text-align: left;
            cursor: pointer;
            transition: all 0.2s;
            color: #1e293b;
            font-weight: 500;
        }
        .option-btn:hover:not(:disabled) {
            background-color: #eff6ff;
            border-color: #3b82f6;
        }
        .option-btn.correct {
            background-color: #dcfce7;
            border-color: #22c55e;
            color: #14532d;
        }
        .option-btn.incorrect {
            background-color: #fee2e2;
            border-color: #ef4444;
            color: #7f1d1d;
        }
        .feedback-box {
            margin-top: 18px;
            padding: 14px;
            border-radius: 10px;
            font-size: 15px;
            line-height: 1.4;
            display: none;
        }
        .feedback-box.correct {
            background-color: #f0fdf4;
            border-left: 4px solid #22c55e;
            color: #166534;
        }
        .feedback-box.incorrect {
            background-color: #fef2f2;
            border-left: 4px solid #ef4444;
            color: #991b1b;
        }
        .controls {
            margin-top: 22px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .hint-btn {
            background: none;
            border: none;
            color: #2563eb;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: underline;
        }
        .next-btn {
            background-color: #2563eb;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            display: none;
        }
        .next-btn:hover {
            background-color: #1d4ed8;
        }
        .hint-text {
            margin-top: 12px;
            font-size: 14px;
            color: #475569;
            background-color: #fefce8;
            padding: 10px;
            border-radius: 8px;
            border-left: 3px solid #eab308;
            display: none;
        }
        .result-screen {
            text-align: center;
            display: none;
        }
        .score-circle {
            width: 110px;
            height: 110px;
            border-radius: 50%;
            background-color: #eff6ff;
            border: 5px solid #2563eb;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 28px;
            font-weight: bold;
            color: #1e40af;
            margin: 20px auto;
        }
        .restart-btn {
            background-color: #10b981;
            color: white;
            border: none;
            padding: 14px 28px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 15px;
        }
    </style>
</head>
<body>

<div class="quiz-container">
    <div id="quiz-box">
        <div class="header">
            <span class="topic-badge" id="topic">Мавзӯъ</span>
            <span class="progress" id="progress">Саволи 1 аз 10</span>
        </div>
        <div class="question-text" id="question">Матни савол...</div>
        <div class="options-list" id="options"></div>
        <div class="hint-text" id="hint-box"></div>
        <div class="feedback-box" id="feedback"></div>
        <div class="controls">
            <button class="hint-btn" id="hint-btn" onclick="showHint()">💡 Нишон додани ишора</button>
            <button class="next-btn" id="next-btn" onclick="nextQuestion()">Саволи навбатӣ ➔</button>
        </div>
    </div>

    <div class="result-screen" id="result-box">
        <h2>Тест ба анҷом расид!</h2>
        <div class="score-circle" id="final-score">0 / 10</div>
        <p id="result-message" style="font-size: 18px; color: #334155;"></p>
        <button class="restart-btn" onclick="restartQuiz()">🔄 Аз нав оғоз кардан</button>
    </div>
</div>

<script>
    const quizData = [
        {
            topic: "Ададҳои натуралӣ",
            question: "Дар адади 748 529 рақами 4 дар кадом разряд (хона) ҷойгир аст?",
            options: [
                { text: "Хонаи даҳҳо", correct: false, reason: "Хато аст. Рақами 2 дар хонаи даҳҳо ҷойгир аст." },
                { text: "Хонаи ҳазорҳо", correct: false, reason: "Хато аст. Рақами 8 дар хонаи ҳазорҳо ҷойгир аст." },
                { text: "Хонаи даҳҳаҳои ҳазор", correct: true, reason: "Дуруст аст! Дар адади 748 529 рақами 4 маҳз дар разряди даҳҳаҳои ҳазор ҷойгир аст." },
                { text: "Хонаи садҳаҳои ҳазор", correct: false, reason: "Хато аст. Рақами 7 дар хонаи садҳаҳои ҳазор ҷойгир аст." }
            ],
            hint: "Ададро аз рост ба чап аз рӯи разрядҳо тақсим кунед: якҳо, даҳҳо, садҳо, ҳазорҳо, даҳҳаҳои ҳазор..."
        },
        {
            topic: "Амалҳои арифметика",
            question: "Қимати ифодаро ёбед: 450 + 55 × 2",
            options: [
                { text: "560", correct: true, reason: "Дуруст аст! Аввал амали зарб иҷро мешавад: 55 × 2 = 110, сипас ҷамъкунӣ: 450 + 110 = 560." },
                { text: "1010", correct: false, reason: "Хато аст. Шумо тартиби амалҳоро риоя накарда, аввал 450-ро ба 55 ҷамъ кардед." },
                { text: "505", correct: false, reason: "Хато аст. Дар ин ҷо зарб ба 2 аст, на ба 1." },
                { text: "1000", correct: false, reason: "Хато аст. Натиҷаи ҳисобкунӣ дигар аст." }
            ],
            hint: "Амали зарб ва тақсим нисбат ба ҷамъу тарҳ бартарӣ дорад ва аввал иҷро мешавад."
        },
        {
            topic: "Муодилаҳои содда",
            question: "Муодиларо ҳал кунед: x - 125 = 340",
            options: [
                { text: "x = 215", correct: false, reason: "Хато аст. Шумо 125-ро аз 340 тарҳ кардед, дар ҳоле ки камнешавандаро бояд ёфт." },
                { text: "x = 340", correct: false, reason: "Хато аст. x ба 340 баробар нест, зеро аз он 125 кам шудааст." },
                { text: "x = 325", correct: false, reason: "Хато аст. Хатогии ҳисобӣ дар ҷамъкунӣ рух додааст." },
                { text: "x = 465", correct: true, reason: "Дуруст аст! Барои ёфтани камнешаванда (x), фарқиятро бо тарҳшаванда ҷамъ мекунем: 340 + 125 = 465." }
            ],
            hint: "Барои ёфтани камнешаванда дар муодилаи тарҳкунӣ, натиҷаро бо адади тарҳшаванда ҷамъ кунед."
        },
        {
            topic: "Касрҳои одӣ",
            question: "Кулча ба 4 қисми баробар тақсим шуда, 3 қисмаш гирифта шуд. Ин ҳиссаро чӣ гуна менависанд?",
            options: [
                { text: "1/4", correct: false, reason: "Хато аст. Ин қисми боқимонда аст, на қисми гирифташуда." },
                { text: "4/3", correct: false, reason: "Хато аст. Шумо сурат ва махраҷро иваз кардед." },
                { text: "3/4", correct: true, reason: "Дуруст аст! Сурат (3) шумораи қисмҳои гирифташуда ва махраҷ (4) шумораи умумии қисмҳоро нишон медиҳад." },
                { text: "3/1", correct: false, reason: "Хато аст. Махраҷ шумораи умумии қисмҳо мебошад, на 1." }
            ],
            hint: "Дар касри одӣ шумораи қисмҳои гирифташуда дар сурат (боло) ва шумораи умумии қисмҳо дар махраҷ (поён) навишта мешавад."
        },
        {
            topic: "Касрҳои даҳӣ",
            question: "Касри оддии 3/10-ро ба шакли касри даҳӣ нависед:",
            options: [
                { text: "0.03", correct: false, reason: "Хато аст. 0.03 ба касри 3/100 мувофиқ аст." },
                { text: "0.3", correct: true, reason: "Дуруст аст! 3/10 дар шакли касри даҳӣ айнан 0.3 навишта мешавад." },
                { text: "3.10", correct: false, reason: "Хато аст. Ин навишт нодуруст аст." },
                { text: "0.003", correct: false, reason: "Хато аст. Ин адад ба 3/1000 баробар аст." }
            ],
            hint: "Агар дар махраҷ адади 10 бошад, пас аз вергул бояд танҳо як рақам бошад."
        },

