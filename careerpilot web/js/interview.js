document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role') || 'software-engineer';
    const level = urlParams.get('level') || 'student';
    const category = urlParams.get('category') || 'technical';
    const mode = urlParams.get('mode') || 'voice';

    const qCounter = document.getElementById('q-counter');
    const timerVal = document.getElementById('timer-val');
    const progressBar = document.getElementById('progress-bar');
    const questionText = document.getElementById('question-text');
    const repeatVoiceBtn = document.getElementById('repeat-voice-btn');
    const answerInput = document.getElementById('answer-input');
    const visualizerBox = document.getElementById('visualizer-box');
    const micBtn = document.getElementById('mic-btn');
    const micStatusLabel = document.getElementById('mic-status-label');
    const submitAnswerBtn = document.getElementById('submit-answer-btn');
    const endSessionBtn = document.getElementById('end-session-btn');
    const avatar = document.getElementById('avatar');
    const statusText = document.getElementById('status-text');
    const narrationToggle = document.getElementById('narration-toggle');

    let matchedQuestions = window.questionsDb.filter(q => 
        q.role === role && q.level === level && q.category === category
    );

    if (matchedQuestions.length < 5) {
        const extraQuestions = window.questionsDb.filter(q => 
            q.category === category && !matchedQuestions.some(mq => mq.id === q.id)
        );
        matchedQuestions = [...matchedQuestions, ...extraQuestions];
    }
    
    if (matchedQuestions.length < 5) {
        const remaining = window.questionsDb.filter(q => !matchedQuestions.some(mq => mq.id === q.id));
        matchedQuestions = [...matchedQuestions, ...remaining];
    }

    matchedQuestions = matchedQuestions.sort(() => 0.5 - Math.random()).slice(0, 5);

    let currentIdx = 0;
    let primaryCount = 1;
    const totalPrimary = 5;
    
    let secondsLeft = 90;
    let timerInterval = null;
    let totalSessionSeconds = 0;
    let sessionTimerInterval = null;
    
    let recognition = null;
    let isListening = false;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            isListening = true;
            micBtn.style.background = 'rgba(255, 0, 127, 0.2)';
            micBtn.style.borderColor = 'var(--accent-pink)';
            micBtn.innerHTML = '<i class="fa-solid fa-microphone-slash" style="color: var(--accent-pink);"></i>';
            micStatusLabel.textContent = "Listening... Click to stop";
            visualizerBox.style.display = 'flex';
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            if (finalTranscript) {
                answerInput.value += (answerInput.value ? ' ' : '') + finalTranscript;
            }
        };

        recognition.onerror = (event) => { stopRecording(); };
        recognition.onend = () => {
            isListening = false;
            micBtn.style.background = 'transparent';
            micBtn.style.borderColor = 'var(--border-glass)';
            micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
            micStatusLabel.textContent = "Click to Record Voice";
            visualizerBox.style.display = 'none';
        };
    } else {
        micBtn.style.display = 'none';
        micStatusLabel.textContent = "Speech recognition not supported in this browser.";
    }

    const sessionAnswers = [];

    function startTimer() {
        clearInterval(timerInterval);
        secondsLeft = 90;
        updateTimerDisplay();
        
        timerInterval = setInterval(() => {
            secondsLeft--;
            updateTimerDisplay();
            if (secondsLeft <= 0) {
                clearInterval(timerInterval);
                submitAnswer();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const mins = Math.floor(secondsLeft / 60);
        const secs = secondsLeft % 60;
        timerVal.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        if (secondsLeft <= 15) {
            timerVal.style.color = 'var(--accent-pink)';
        } else {
            timerVal.style.color = 'var(--text-primary)';
        }
    }

    function speakQuestion(text) {
        if (!narrationToggle.checked) return;
        window.speechSynthesis.cancel();
        
        avatar.classList.add('speaking');
        statusText.textContent = "Speaking...";

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => {
            avatar.classList.remove('speaking');
            statusText.textContent = "Listening for your response...";
        };
        utterance.onerror = () => {
            avatar.classList.remove('speaking');
            statusText.textContent = "Listening for your response...";
        };
        
        window.speechSynthesis.speak(utterance);
    }

    function startRecording() {
        if (recognition && !isListening) {
            try { recognition.start(); } catch (e) { console.error(e); }
        }
    }

    function stopRecording() {
        if (recognition && isListening) recognition.stop();
    }

    function loadQuestion() {
        stopRecording();
        const currentQ = matchedQuestions[currentIdx];
        
        if (currentQ.isFollowUp) {
            qCounter.textContent = `Question ${primaryCount} of ${totalPrimary} (Follow-up)`;
            qCounter.style.color = 'var(--accent-blue)';
        } else {
            qCounter.textContent = `Question ${primaryCount} of ${totalPrimary}`;
            qCounter.style.color = 'var(--text-secondary)';
            progressBar.style.width = `${((primaryCount - 1) / totalPrimary) * 100}%`;
        }
        
        questionText.textContent = currentQ.question;
        answerInput.value = '';
        speakQuestion(currentQ.question);
        startTimer();

        if (currentIdx === matchedQuestions.length - 1 && !currentQ.isFollowUp) {
            submitAnswerBtn.innerHTML = 'Submit Interview <i class="fa-solid fa-square-check"></i>';
        } else {
            submitAnswerBtn.innerHTML = 'Next Question <i class="fa-solid fa-arrow-right"></i>';
        }
    }

    function evaluateAnswer(userAns, idealKeywords) {
        if (!userAns.trim()) return { accuracy: 0, matchedKeywords: [] };
        const cleanUserAns = userAns.toLowerCase();
        const matched = [];
        idealKeywords.forEach(kw => {
            if (cleanUserAns.includes(kw.toLowerCase())) matched.push(kw);
        });

        let accuracy = Math.round((matched.length / Math.max(1, idealKeywords.length)) * 100);
        if (userAns.trim().length > 150 && accuracy < 85) accuracy += 15;
        else if (userAns.trim().length > 80 && accuracy < 90) accuracy += 5;

        return { accuracy: Math.min(100, Math.max(0, accuracy)), matchedKeywords: matched };
    }

    function generateFollowUp(userAns) {
        const lowerAns = userAns.toLowerCase();
        let followUpQ = "";
        let idealKeywords = [];
        let idealAnswer = "";
        
        if (lowerAns.includes("python")) {
            followUpQ = "You mentioned Python. Can you briefly explain how memory management works in Python?";
            idealKeywords = ["garbage collection", "reference counting", "memory"];
            idealAnswer = "Python uses automatic memory management via reference counting and a cyclic garbage collector.";
        } else if (lowerAns.includes("java")) {
            followUpQ = "Since you brought up Java, could you explain the role of the JVM?";
            idealKeywords = ["Java Virtual Machine", "bytecode", "platform independent", "execution"];
            idealAnswer = "The JVM runs Java bytecode, making Java platform-independent (Write Once, Run Anywhere).";
        } else if (lowerAns.includes("sql") || lowerAns.includes("database")) {
            followUpQ = "Relating to databases, what is the difference between a JOIN and a UNION?";
            idealKeywords = ["join", "union", "columns", "rows", "tables"];
            idealAnswer = "JOIN combines columns from different tables based on related keys. UNION combines the result sets (rows) of two or more queries into a single column set.";
        } else if (lowerAns.includes("array") || lowerAns.includes("list")) {
            followUpQ = "You talked about arrays/lists. What is the time complexity of inserting an element in the middle of an array?";
            idealKeywords = ["O(N)", "linear", "shift", "elements"];
            idealAnswer = "It is O(N) because you have to shift all subsequent elements to make room for the new element.";
        } else {
            followUpQ = "Interesting approach. What would you say is the biggest trade-off or disadvantage of the solution you just described?";
            idealKeywords = ["trade-off", "performance", "memory", "complexity", "scaling"];
            idealAnswer = "Any valid technical trade-off involving time complexity, space complexity, or maintainability.";
        }

        return {
            id: 'followup_' + Date.now(),
            isFollowUp: true,
            question: followUpQ,
            idealKeywords,
            idealAnswer
        };
    }

    function submitAnswer() {
        const currentQ = matchedQuestions[currentIdx];
        const userAnswer = answerInput.value;
        const evalResult = evaluateAnswer(userAnswer, currentQ.idealKeywords);
        
        sessionAnswers.push({
            id: currentQ.id,
            isFollowUp: currentQ.isFollowUp || false,
            text: currentQ.question,
            userAnswer: userAnswer,
            idealAnswer: currentQ.idealAnswer,
            accuracy: evalResult.accuracy,
            matchedKeywords: evalResult.matchedKeywords,
            idealKeywords: currentQ.idealKeywords
        });

        // Trigger Follow-up logic if primary question
        if (!currentQ.isFollowUp && userAnswer.trim().length > 10) {
            const followUpObj = generateFollowUp(userAnswer);
            // Insert follow-up immediately after current question
            matchedQuestions.splice(currentIdx + 1, 0, followUpObj);
        }

        if (!currentQ.isFollowUp) {
            primaryCount++;
        }

        if (currentIdx < matchedQuestions.length - 1) {
            currentIdx++;
            loadQuestion();
        } else {
            progressBar.style.width = `100%`;
            finishInterview();
        }
    }

    function finishInterview() {
        clearInterval(timerInterval);
        clearInterval(sessionTimerInterval);
        window.speechSynthesis.cancel();
        
        const totalAccuracy = sessionAnswers.reduce((sum, item) => sum + item.accuracy, 0);
        const avgAccuracy = Math.round(totalAccuracy / sessionAnswers.length);
        
        const allText = sessionAnswers.map(a => a.userAnswer).join(' ');
        const totalLength = allText.length;
        const avgLength = Math.round(totalLength / sessionAnswers.length);
        
        const fillerList = ['um', 'uh', 'like', 'actually', 'basically', 'you know', 'sort of'];
        let fillerCount = 0;
        const words = allText.toLowerCase().split(/\s+/);
        words.forEach(w => {
            if (fillerList.includes(w.replace(/[^a-zA-Z]/g, ""))) {
                fillerCount++;
            }
        });

        let paceScore = 80;
        if (fillerCount > 8) paceScore = 60;
        else if (fillerCount > 5) paceScore = 70;
        else if (fillerCount === 0 && totalLength > 100) paceScore = 95;

        let confidenceScore = Math.min(100, Math.max(40, Math.round(85 - (fillerCount * 2) + (totalLength / 100))));

        const overallScore = Math.round((avgAccuracy * 0.5) + (paceScore * 0.25) + (confidenceScore * 0.25));

        const strengths = [];
        const weaknesses = [];
        
        if (avgAccuracy >= 75) strengths.push("Strong Technical Accuracy");
        else weaknesses.push("Technical Knowledge Gaps");

        if (fillerCount <= 3) strengths.push("Clear Articulation");
        else weaknesses.push("High Filler Word Usage");

        if (avgLength > 150) strengths.push("Comprehensive Explanations");
        else weaknesses.push("Brief Answers");

        if (confidenceScore >= 80) strengths.push("Confident Delivery");
        
        if (strengths.length === 0) strengths.push("Structured Format");
        if (weaknesses.length === 0) weaknesses.push("Minor Pacing adjustments");

        const suggestions = [];
        if (weaknesses.includes("Technical Knowledge Gaps")) {
            suggestions.push("Review technical concepts and recommended keywords in the detailed Q&A below.");
        }
        if (weaknesses.includes("High Filler Word Usage")) {
            suggestions.push("Practice pausing silently instead of using filler words ('like', 'um', 'actually').");
        }
        if (weaknesses.includes("Brief Answers")) {
            suggestions.push("Try using the STAR method (Situation, Task, Action, Result) to expand behavioral answers.");
        }
        if (suggestions.length === 0) {
            suggestions.push("Superb job! Try another category or level up your experience parameters for harder challenges.");
        }

        const newSession = {
            id: 'sess_' + Date.now(),
            timestamp: Date.now(),
            role,
            level,
            category,
            mode,
            score: overallScore,
            metrics: {
                tech: avgAccuracy,
                pace: paceScore,
                confidence: confidenceScore
            },
            analysis: {
                avgLength,
                fillers: fillerCount,
                strengths,
                weaknesses,
                suggestions
            },
            questions: sessionAnswers
        };

        const history = JSON.parse(localStorage.getItem('interview_history') || '[]');
        history.push(newSession);
        localStorage.setItem('interview_history', JSON.stringify(history));

        window.location.href = `interview-feedback.html?id=${newSession.id}`;
    }

    micBtn.addEventListener('click', () => {
        if (isListening) stopRecording();
        else startRecording();
    });

    submitAnswerBtn.addEventListener('click', () => { submitAnswer(); });
    repeatVoiceBtn.addEventListener('click', () => { speakQuestion(matchedQuestions[currentIdx].question); });

    endSessionBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to end this interview? Your progress for this session will not be saved.")) {
            window.location.href = 'interview-lobby.html';
        }
    });

    answerInput.addEventListener('keydown', () => {
        if (isListening) stopRecording();
    });

    statusText.textContent = "Setting up interview room...";
    setTimeout(() => {
        statusText.textContent = "Interviewer connected";
        loadQuestion();
        sessionTimerInterval = setInterval(() => { totalSessionSeconds++; }, 1000);
    }, 1200);
});
