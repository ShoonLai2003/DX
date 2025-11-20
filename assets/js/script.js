document.addEventListener('DOMContentLoaded', () => {

  // クイズのデータ (ここに問題を追加していきます)
  const quizData = [
      {
          question: "「DX」とは何の略称ですか？",
          options: [
              "Digital eXperience (デジタル体験)",
              "Data eXchange (データ交換)",
              "Digital Transformation (デジタルトランスフォーメーション)",
              "Development X (開発エックス)"
          ],
          answer: "Digital Transformation (デジタルトランスフォーメーション)",
          hint: "「Transformation」は「変革」という意味です。"
      },
      {
          question: "DXの目的として、最も適切なものはどれですか？",
          options: [
              "紙の書類をPDFにして保存すること",
              "社内の連絡をチャットツールに変えること",
              "デジタル技術でビジネスモデルや組織を変革し、競争力を高めること",
              "AIやIoTなどの新しい技術をとにかく導入すること"
          ],
          answer: "デジタル技術でビジネスモデルや組織を変革し、競争力を高めること",
          hint: "DXは単なる「IT化」ではなく、もっと大きな「変革」を指します。"
      },
      {
          question: "経済産業省が警告した、古いITシステムがDXの足かせとなる問題を何と呼びますか？",
          options: [
              "2025年の崖",
              "デジタル・デバイド",
              "Y2K問題（2000年問題）",
              "ITブラックホール"
          ],
          answer: "2025年の崖",
          hint: "古いシステムが「崖」のように大きな障害になるという警告です。"
      },
      {
          question: "インターネット経由でソフトウェアを利用できる「Gmail」や「Office 365」などのサービス形態を何と呼びますか？",
          options: [
              "IaaS (イアース)",
              "PaaS (パース)",
              "SaaS (サース)",
              "DaaS (ダース)"
          ],
          answer: "SaaS (サース)",
          hint: "「Software as a Service（サービスとしてのソフトウェア）」の略です。"
      },
      {
          question: "家電や工場の機械など、様々な「モノ」がインターネットに接続される技術を何と呼びますか？",
          options: [
              "AI (人工知能)",
              "IoT (モノのインターネット)",
              "5G (第5世代移動通信システム)",
              "Blockchain (ブロックチェーン)"
          ],
          answer: "IoT (モノのインターネット)",
          hint: "「Internet of Things」の頭文字です。"
      }
  ];

  // --- ここからクイズのロジック ---
  
  const questionText = document.getElementById('question-text');
  const optionsList = document.getElementById('options-list');
  const hintBtn = document.getElementById('hint-btn');
  const hintText = document.getElementById('hint-text');
  const feedback = document.getElementById('feedback');
  const nextBtn = document.getElementById('next-btn');
  
  const quizArea = document.getElementById('quiz-area');
  const quizResult = document.getElementById('quiz-result');
  const scoreText = document.getElementById('score');
  const correctCountText = document.getElementById('correct-count');

  let currentQuestionIndex = 0;
  let correctAnswers = 0;
  let answered = false;

  function loadQuestion() {
      answered = false;
      const currentQuiz = quizData[currentQuestionIndex];

      questionText.textContent = `問題 ${currentQuestionIndex + 1}: ${currentQuiz.question}`;
      optionsList.innerHTML = ""; // 選択肢をクリア
      feedback.textContent = "";
      hintText.style.display = 'none';
      hintText.textContent = currentQuiz.hint;
      nextBtn.style.display = 'none';

      // 選択肢を作成
      currentQuiz.options.forEach(option => {
          const li = document.createElement('li');
          li.textContent = option;
          li.addEventListener('click', () => checkAnswer(li, option, currentQuiz.answer));
          optionsList.appendChild(li);
      });
  }

  function checkAnswer(selectedLi, selectedOption, correctAnswer) {
      if (answered) return; // 既に回答済みなら何もしない
      answered = true;

      if (selectedOption === correctAnswer) {
          selectedLi.classList.add('correct');
          feedback.textContent = "正解です！";
          correctAnswers++;
      } else {
          selectedLi.classList.add('incorrect');
          feedback.textContent = `不正解です。正解は「${correctAnswer}」です。`;
          
          // TODO: 復習リストに保存 (localStorage)
          // saveToReviewList(quizData[currentQuestionIndex].question);
      }
      
      // 他の選択肢も正解・不正解を表示
      Array.from(optionsList.children).forEach(li => {
          if (li.textContent === correctAnswer) {
              li.classList.add('correct');
          }
      });

      nextBtn.style.display = 'block';
  }

  hintBtn.addEventListener('click', () => {
      hintText.style.display = 'block';
  });

  nextBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
          loadQuestion();
      } else {
          // クイズ終了
          showResults();
      }
  });
  
  function showResults() {
      quizArea.style.display = 'none';
      quizResult.style.display = 'block';
      scoreText.textContent = quizData.length;
      correctCountText.textContent = correctAnswers;
  }

  // 最初の問題を読み込む
  loadQuestion();
});