// Navigation
function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');

    // Best effort: set active style on clicked tab when available
    try {
      const evt = window.event || event;
      if (evt && evt.target && evt.target.classList.contains('nav-tab')) {
        document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
        evt.target.classList.add('active');
      }
    } catch (_) {}
}
  
  // Roadmap
  function showRoadmap(type) {
    document.querySelectorAll('.roadmap-path').forEach(p => p.classList.remove('active'));
    document.getElementById(type + '-roadmap').classList.add('active');
  }
  
  // AI Tutor
  function askQuestion() {
    const question = document.getElementById('userQuestion').value;
    if (!question.trim()) return;
  
    const chat = document.getElementById('chatContainer');
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.innerHTML = `<strong>You:</strong> ${question}`;
    chat.appendChild(userMsg);
  
    document.getElementById('userQuestion').value = '';
  
    setTimeout(() => {
      const aiMsg = document.createElement('div');
      aiMsg.className = 'message ai-message';
      aiMsg.innerHTML = `<strong>AI Tutor:</strong> ${getAIResponse(question)}`;
      chat.appendChild(aiMsg);
      chat.scrollTop = chat.scrollHeight;
    }, 1000);
  
    chat.scrollTop = chat.scrollHeight;
  }
  
  function getAIResponse(q) {
    const responses = {
      'time complexity': 'Time complexity is how runtime grows with input size. O(1) constant, O(log n) logarithmic, O(n) linear.',
      'binary search': 'Binary search splits sorted array in half repeatedly. O(log n).',
      'dynamic programming': 'DP = break into subproblems, reuse results. Memoization or Tabulation.',
      'system design': 'Start with requirements, design components, scalability, caching, DB choices.'
    };
    const lower = q.toLowerCase();
    for (let key in responses) if (lower.includes(key)) return responses[key];
    return "That's a great question! Let me think... 🤔";
  }
  
  function handleEnter(e) {
    if (e.key === 'Enter') askQuestion();
  }
  
// (Removed legacy chart init and index-based tab switching to avoid conflicts)

