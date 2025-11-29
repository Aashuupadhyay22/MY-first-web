// Health Problem Options Data
const healthProblemsData = {
  depression: {
    title: "Depression",
    options: ["Persistent sadness", "Loss of interest", "Low energy", "Sleep issues", "Appetite changes", "Difficulty concentrating"]
  },
  anxiety: {
    title: "Anxiety",
    options: ["Excessive worry", "Physical symptoms", "Social anxiety", "Panic feelings", "Difficulty relaxing", "Restlessness"]
  },
  stress: {
    title: "Stress",
    options: ["Work stress", "Relationship issues", "Financial worry", "Health concerns", "Life changes", "Too many responsibilities"]
  },
  insomnia: {
    title: "Insomnia",
    options: ["Can't fall asleep", "Wake up frequently", "Wake too early", "Non-restorative sleep", "Daytime fatigue", "Irritability"]
  },
  panic: {
    title: "Panic Attacks",
    options: ["Sudden fear", "Heart palpitations", "Shortness of breath", "Dizziness", "Sweating", "Chest pain"]
  },
  ocd: {
    title: "OCD",
    options: ["Intrusive thoughts", "Compulsive behaviors", "Fear of harm", "Need for order", "Contamination fears", "Repetitive actions"]
  },
  ptsd: {
    title: "PTSD",
    options: ["Flashbacks", "Nightmares", "Avoidance", "Hypervigilance", "Emotional numbness", "Guilt or shame"]
  },
  addiction: {
    title: "Addiction",
    options: ["Substance use", "Behavioral addiction", "Loss of control", "Withdrawal symptoms", "Relationship impact", "Need for help"]
  }
};

// AI Chat Responses
const aiResponses = {
  depression: "Depression can feel overwhelming, but you're not alone. Try establishing small routines like getting sunlight, drinking water, and sleeping well. Consider reaching out to a therapist or calling a helpline. What specific symptom bothers you most?",
  anxiety: "Anxiety is manageable. Try the 5-4-3-2-1 grounding technique: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. Deep breathing also helps. What triggers your anxiety?",
  stress: "Stress management is important. Try breaking tasks into smaller steps, taking breaks, and doing activities you enjoy. Exercise and meditation are excellent. What's causing you stress right now?",
  insomnia: "Good sleep is crucial. Maintain a consistent bedtime, avoid screens 1 hour before bed, keep your room cool and dark, and try relaxation techniques. Would you like specific sleep tips?",
  panic: "Panic attacks are scary but manageable. Remember: they're not dangerous. Try grounding techniques, slow breathing (4 counts in, hold 4, out 4), and remind yourself it will pass. What helps you feel safe?",
  ocd: "OCD involves unwanted thoughts and repetitive behaviors. Professional help like Cognitive Behavioral Therapy (CBT) is very effective. Resisting compulsions gets easier with practice. Would you like coping strategies?",
  ptsd: "PTSD is a serious condition that responds well to treatment. Therapies like EMDR and trauma-focused CBT are evidence-based. Safety and support are key. Have you considered professional help?",
  addiction: "Addiction is a medical condition, not a weakness. Recovery is possible with support. Consider joining support groups, getting counseling, or entering a treatment program. What type of support would help?",
  help: "I'm here to support you with information about mental and physical health. You can ask me questions, and I'll provide resources and coping strategies. What would help you most today?",
  default: "Thank you for sharing. Remember to be kind to yourself. If you're in crisis, please contact emergency services or a crisis helpline. How can I support you better?"
};

// DOM Elements
const healthProblemsBtn = document.querySelectorAll('.health-btn');
const healthOptionsDiv = document.getElementById('healthOptions');
const optionsGrid = document.getElementById('optionsGrid');
const optionTitle = document.getElementById('optionTitle');
const helpCards = document.querySelectorAll('.help-card');
const modal = document.getElementById('resourceModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const modalLinks = document.getElementById('modalLinks');
const feedbackForm = document.getElementById('feedbackForm');
const feedbackList = document.getElementById('feedbackList');
const clearStorageBtn = document.getElementById('clearStorage');
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// ===== HEALTH PROBLEMS SELECTION =====
healthProblemsBtn.forEach(btn => {
  btn.addEventListener('click', function() {
    const problem = this.dataset.problem;
    const problemData = healthProblemsData[problem];
    
    // Remove active class from all buttons
    healthProblemsBtn.forEach(b => b.classList.remove('active'));
    
    // Add active class to clicked button
    this.classList.add('active');
    
    // Update options title
    optionTitle.textContent = `${problemData.title} — Select your specific concern:`;
    
    // Clear and populate options grid
    optionsGrid.innerHTML = '';
    problemData.options.forEach(option => {
      const optionCard = document.createElement('div');
      optionCard.className = 'option-card';
      optionCard.textContent = option;
      optionCard.addEventListener('click', function() {
        this.classList.toggle('selected');
      });
      optionsGrid.appendChild(optionCard);
    });
    
    // Show options section
    healthOptionsDiv.style.display = 'block';
    
    // Scroll to options
    healthOptionsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});

// ===== HELP CARDS / MODAL =====
helpCards.forEach(card => {
  card.addEventListener('click', function() {
    const title = this.dataset.title;
    const content = this.dataset.content;
    const linksStr = this.dataset.links;
    
    modalTitle.textContent = title;
    modalContent.textContent = content;
    
    // Clear previous links
    modalLinks.innerHTML = '';
    
    // Add links if they exist
    if (linksStr) {
      const links = linksStr.split(';');
      links.forEach(link => {
        const li = document.createElement('li');
        li.textContent = link.trim();
        modalLinks.appendChild(li);
      });
    }
    
    // Show modal
    modal.classList.add('active');
  });
  
  // Allow keyboard navigation
  card.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      this.click();
    }
  });
});

// ===== MODAL CLOSE =====
modalClose.addEventListener('click', function() {
  modal.classList.remove('active');
});

modal.addEventListener('click', function(e) {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    modal.classList.remove('active');
  }
});

// ===== CHAT FUNCTIONALITY =====
function addChatMessage(text, isUser) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${isUser ? 'user-msg' : 'ai-msg'}`;
  
  if (isUser) {
    messageDiv.innerHTML = `<strong>You:</strong> ${escapeHtml(text)}`;
  } else {
    messageDiv.innerHTML = `<strong>Support Bot:</strong> ${escapeHtml(text)}`;
  }
  
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

function getAIResponse(userMessage) {
  const lower = userMessage.toLowerCase();
  
  if (lower.includes('depression') || lower.includes('depressed') || lower.includes('sad')) {
    return aiResponses.depression;
  } else if (lower.includes('anxiety') || lower.includes('anxious') || lower.includes('nervous') || lower.includes('panic')) {
    return aiResponses.panic;
  } else if (lower.includes('stress') || lower.includes('stressed') || lower.includes('overwhelm')) {
    return aiResponses.stress;
  } else if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('tired') || lower.includes('insomn')) {
    return aiResponses.insomnia;
  } else if (lower.includes('ocd') || lower.includes('obsess') || lower.includes('compul')) {
    return aiResponses.ocd;
  } else if (lower.includes('ptsd') || lower.includes('trauma') || lower.includes('flashback')) {
    return aiResponses.ptsd;
  } else if (lower.includes('addiction') || lower.includes('addict') || lower.includes('substance') || lower.includes('alcohol') || lower.includes('drug')) {
    return aiResponses.addiction;
  } else if (lower.includes('help') || lower.includes('assist')) {
    return aiResponses.help;
  }
  return aiResponses.default;
}

function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;
  
  addChatMessage(message, true);
  chatInput.value = '';
  
  // AI response with delay
  setTimeout(() => {
    const aiResponse = getAIResponse(message);
    addChatMessage(aiResponse, false);
  }, 600);
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// ===== FEEDBACK FORM =====
feedbackForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const issue = document.getElementById('issue').value;
  const message = document.getElementById('message').value;
  
  // Create feedback object
  const feedback = {
    name,
    email,
    issue,
    message,
    timestamp: new Date().toLocaleString()
  };
  
  // Get existing feedback from localStorage
  let allFeedback = JSON.parse(localStorage.getItem('healthSupportFeedback')) || [];
  
  // Add new feedback
  allFeedback.push(feedback);
  
  // Save to localStorage
  localStorage.setItem('healthSupportFeedback', JSON.stringify(allFeedback));
  
  // Display feedback
  displayFeedback(allFeedback);
  
  // Create mailto link and open email client
  const emailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nConcern: ${issue}\n\nMessage:\n${message}`);
  window.location.href = `mailto:support@healthsupport.com?subject=Health Support Feedback from ${name}&body=${emailBody}`;
  
  // Reset form
  feedbackForm.reset();
  
  // Show success message
  alert('✅ Feedback saved! Your email client will open to send the email.');
});

// ===== DISPLAY FEEDBACK =====
function displayFeedback(feedbackArray) {
  feedbackList.innerHTML = '';
  
  feedbackArray.forEach((item, index) => {
    const feedbackItem = document.createElement('div');
    feedbackItem.className = 'feedback-item';
    feedbackItem.innerHTML = `
      <strong>${item.name}</strong> (${item.timestamp})<br>
      <strong>Issue:</strong> ${item.issue}<br>
      <strong>Message:</strong> <p>${escapeHtml(item.message)}</p>
    `;
    feedbackList.appendChild(feedbackItem);
  });
}

// Load feedback on page load
window.addEventListener('load', function() {
  const savedFeedback = JSON.parse(localStorage.getItem('healthSupportFeedback')) || [];
  if (savedFeedback.length > 0) {
    displayFeedback(savedFeedback);
  }
});

// ===== CLEAR STORAGE =====
clearStorageBtn.addEventListener('click', function() {
  if (confirm('Are you sure you want to clear all saved feedback? This cannot be undone.')) {
    localStorage.removeItem('healthSupportFeedback');
    feedbackList.innerHTML = '';
    alert('✅ All saved feedback has been cleared.');
  }
});

// ===== KEYBOARD ACCESSIBILITY =====
document.addEventListener('keydown', function(e) {
  // Focus management
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', function() {
  document.body.classList.remove('keyboard-nav');
});