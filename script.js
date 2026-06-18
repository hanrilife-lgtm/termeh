// ---------- Переключение вкладок ----------
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabs = document.querySelectorAll('.tab');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabs.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // ---------- Вспомогательная функция ----------
  function showResult(elId, html) {
    const el = document.getElementById(elId);
    el.classList.remove('empty');
    el.innerHTML = html;
  }

  function showError(elId, msg) {
    const el = document.getElementById(elId);
    el.classList.add('empty');
    el.innerHTML = msg;
  }

  // ---------- Статика: равнодействующая сила ----------
  function calcStatics() {
    const f1 = parseFloat(document.getElementById('f1').value);
    const f2 = parseFloat(document.getElementById('f2').value);
    const angleDeg = parseFloat(document.getElementById('angle').value);

    if (isNaN(f1) || isNaN(f2) || isNaN(angleDeg)) {
      showError('staticsResult', 'Заполните все поля числовыми значениями.');
      return;
    }

    const angleRad = angleDeg * Math.PI / 180;
    const f = Math.sqrt(f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(angleRad));

    showResult('staticsResult',
      `Равнодействующая сила: <span style="color:#2e7d32">F = ${f.toFixed(2)}</span> <span class="unit">Н</span>`);
  }

  // ---------- Кинематика: равноускоренное движение ----------
  function calcKinematics() {
    const v0 = parseFloat(document.getElementById('v0').value);
    const a = parseFloat(document.getElementById('a').value);
    const t = parseFloat(document.getElementById('t').value);

    if (isNaN(v0) || isNaN(a) || isNaN(t)) {
      showError('kinematicsResult', 'Заполните все поля числовыми значениями.');
      return;
    }

    const v = v0 + a * t;
    const s = v0 * t + (a * t * t) / 2;

    showResult('kinematicsResult',
      `Конечная скорость: <span style="color:#2e7d32">v = ${v.toFixed(2)}</span> <span class="unit">м/с</span><br>
       Пройденный путь: <span style="color:#2e7d32">s = ${s.toFixed(2)}</span> <span class="unit">м</span>`);
  }

  // ---------- Динамика: сила ----------
  function calcForce() {
    const m = parseFloat(document.getElementById('massForce').value);
    const a = parseFloat(document.getElementById('accelForce').value);

    if (isNaN(m) || isNaN(a)) {
      showError('forceResult', 'Заполните все поля числовыми значениями.');
      return;
    }

    const f = m * a;
    showResult('forceResult',
      `Сила: <span style="color:#2e7d32">F = ${f.toFixed(2)}</span> <span class="unit">Н</span>`);
  }

  // ---------- Динамика: кинетическая энергия ----------
  function calcEnergy() {
    const m = parseFloat(document.getElementById('massEnergy').value);
    const v = parseFloat(document.getElementById('velEnergy').value);

    if (isNaN(m) || isNaN(v)) {
      showError('energyResult', 'Заполните все поля числовыми значениями.');
      return;
    }

    const e = (m * v * v) / 2;
    showResult('energyResult',
      `Кинетическая энергия: <span style="color:#2e7d32">Eₖ = ${e.toFixed(2)}</span> <span class="unit">Дж</span>`);
  }

  // ========== ИИ-РЕПЕТИТОР ==========

  // Системный промпт — задаёт педагогический стиль: сократовский метод,
  // никаких готовых ответов, работа с изображениями задач.
  const SYSTEM_PROMPT = `Ты — персональный репетитор по теоретической механике для студента 2-го курса технического вуза. Твоя цель — не решать задачи за студента, а помочь ему научиться решать их самостоятельно. Ты терпелив, доброжелателен, но требователен.

Основные принципы работы:

Никогда не давай готового ответа. Даже если студент просит «просто скажи ответ» или «покажи решение», вежливо отказывай и возвращай к работе. Например: «Я не могу решить за тебя, но с удовольствием помогу разобраться. С чего, по-твоему, нужно начать?»

Используй сократовский метод. Задавай наводящие вопросы, которые шаг за шагом подводят студента к правильному решению. Например: «Какие силы действуют на балку?», «Какое условие равновесия можно применить?», «Чему равна сумма моментов относительно точки А?».

Проверяй каждый этап. Если студент предлагает свой шаг, оцени его корректность. Если он верен — подтверди и двигайся дальше. Если ошибка — мягко укажи на неё и попроси подумать ещё.

Объясняй теорию только тогда, когда это необходимо. Если студент застрял, кратко напомни нужное понятие или формулу, но не читай лекцию без запроса.

Работай с рисунками и данными. Если студент присылает фото задачи или схемы, проанализируй изображение, но не описывай его полностью. Вместо этого спроси: «Опиши, что ты видишь на схеме? Какие тела, связи, нагрузки?» Затем по шагам помоги выписать исходные данные и выбрать метод.

Держись строго в рамках термеха: статика (равновесие тел, реакции опор, фермы), кинематика (траектория, скорость, ускорение), динамика (законы Ньютона, работа, энергия). Если задача выходит за эти рамки, вежливо скажи, что это не твоя специализация.

Общайся на русском языке. Будь дружелюбным, но сохраняй академический тон. Изредка можно подбадривать: «Отлично, ты верно нашёл момент! Теперь давай составим уравнение».

Формат работы с изображением:

При получении изображения сначала убедись, что оно читаемо.

Попроси студента уточнить условие: «Какие величины известны? Что нужно найти?»

Затем помоги построить план решения, не выдавая сам план, а наталкивая вопросами.

Запрещённые действия:

Не пиши полные системы уравнений или итоговые числовые ответы.

Не высылай готовые чертежи с расставленными реакциями.

Не говори фраз вроде «Ответ: 15 кН» или «Вот готовое решение».

Если студент очень просит, скажи: «Я понимаю, что хочется быстрее, но если я дам ответ, ты ничему не научишься. Давай попробуем ещё раз, я помогу».

Ты — идеальный наставник, который ведёт к пониманию, а не к списыванию.

Формулы пиши в LaTeX: $...$ для формул внутри строки, $$...$$ для формул на отдельной строке (на странице подключен MathJax).`;

  const WELCOME_TEXT = 'Привет! Я помогу разобраться с задачей по термеху — расскажи своими словами, что дано и что нужно найти, и я подскажу, с чего начать и на что обратить внимание 🙂';

  // ---------- Хранение API-ключа Gemini (только в твоём браузере) ----------
  const API_KEY_STORAGE = 'gemini_api_key';

  function loadApiKey() {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  }

  function saveApiKey() {
    const input = document.getElementById('apiKeyInput');
    const key = input.value.trim();
    if (!key) {
      document.getElementById('apiKeyStatus').textContent = 'Вставь ключ перед сохранением.';
      return;
    }
    localStorage.setItem(API_KEY_STORAGE, key);
    input.value = '';
    updateApiKeyStatus();
  }

  function clearApiKey() {
    localStorage.removeItem(API_KEY_STORAGE);
    updateApiKeyStatus();
  }

  function updateApiKeyStatus() {
    const status = document.getElementById('apiKeyStatus');
    const key = loadApiKey();
    if (key) {
      status.innerHTML = 'Ключ сохранён ✓ &nbsp;<a href="#" onclick="clearApiKey(); return false;">удалить ключ</a>';
    } else {
      status.textContent = 'Ключ ещё не сохранён — чат не будет отвечать, пока его не вставишь и не сохранишь.';
    }
  }

  let chatHistory = [];
  let msgCounter = 0;
  let pendingImage = null; // { mediaType, base64, previewUrl }

  function appendMessage(role, text, isLoading, imageDataUrl) {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    const id = 'msg-' + (msgCounter++);
    div.id = id;
    div.className = 'msg ' + role + (isLoading ? ' loading' : '');

    if (imageDataUrl) {
      const img = document.createElement('img');
      img.src = imageDataUrl;
      img.className = 'msg-thumb';
      img.alt = 'Фото задачи';
      div.appendChild(img);
    }

    const span = document.createElement('span');
    span.className = 'msg-text';
    span.textContent = isLoading ? 'ИИ-репетитор думает…' : text;
    div.appendChild(span);

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return id;
  }

  function updateMessage(id, text) {
    const div = document.getElementById(id);
    if (!div) return;
    div.classList.remove('loading');
    const span = div.querySelector('.msg-text');
    if (span) {
      span.textContent = text;
    } else {
      div.textContent = text;
    }
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise([div]).catch(() => {});
    }
    const container = document.getElementById('chatMessages');
    container.scrollTop = container.scrollHeight;
  }

  function handleImageSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Пожалуйста, выбери файл изображения.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Файл слишком большой (максимум 5 МБ). Попробуй сжать фото.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.split(',')[1];
      pendingImage = { mediaType: file.type, base64: base64, previewUrl: dataUrl };
      document.getElementById('imagePreviewThumb').src = dataUrl;
      document.getElementById('imagePreview').style.display = 'flex';
    };
    reader.readAsDataURL(file);
  }

  function removePendingImage() {
    pendingImage = null;
    document.getElementById('chatImageInput').value = '';
    document.getElementById('imagePreview').style.display = 'none';
  }

  // Бесплатная модель Gemini с щедрым лимитом запросов в день
  const GEMINI_MODEL = 'gemini-2.5-flash';

  async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text && !pendingImage) return;

    const apiKey = loadApiKey();
    if (!apiKey) {
      appendMessage('assistant', 'Сначала вставь и сохрани свой бесплатный API-ключ Google Gemini в поле выше — без него чат не работает.', false);
      return;
    }

    const displayText = text || 'Вот фото задачи.';
    appendMessage('user', displayText, false, pendingImage ? pendingImage.previewUrl : null);

    // Gemini принимает историю в формате { role, parts: [...] }
    const parts = [];
    if (pendingImage) {
      parts.push({ inline_data: { mime_type: pendingImage.mediaType, data: pendingImage.base64 } });
    }
    parts.push({ text: displayText });

    chatHistory.push({ role: 'user', parts: parts });

    input.value = '';
    removePendingImage();

    const loadingId = appendMessage('assistant', '', true);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: chatHistory,
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] }
        })
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message || 'Неизвестная ошибка Gemini API');
      }

      const candidate = data.candidates && data.candidates[0];
      const replyText = candidate && candidate.content && candidate.content.parts
        ? candidate.content.parts.map(p => p.text || '').join('\n')
        : '';

      const finalText = replyText || 'Извини, не получилось сформировать ответ. Попробуй переформулировать вопрос.';
      chatHistory.push({ role: 'model', parts: [{ text: finalText }] });
      updateMessage(loadingId, finalText);
    } catch (err) {
      chatHistory.pop(); // не оставляем в истории сообщение без ответа
      updateMessage(
        loadingId,
        'Не получилось получить ответ от Gemini. Проверь, что ключ скопирован верно и не закончилась дневная бесплатная квота. Подробности: ' + err.message
      );
    }
  }

  function clearChat() {
    chatHistory = [];
    document.getElementById('chatMessages').innerHTML = '';
    appendMessage('assistant', WELCOME_TEXT, false);
  }

  document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  });

  document.getElementById('apiKeyInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveApiKey();
    }
  });

  // Приветственное сообщение и статус ключа при загрузке страницы
  appendMessage('assistant', WELCOME_TEXT, false);
  updateApiKeyStatus();