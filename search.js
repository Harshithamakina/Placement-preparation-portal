// Shared search module
// Datasets (can be extended or loaded from backend later)
const SEARCH_DATA = {
  topics: [
    { title: 'Arrays & Strings', description: 'Basics, two-pointers, sliding window', link: 'arrays.html' },
    { title: 'Array Basics', description: 'Intro to arrays, indexing, iteration', link: 'array_basics.html' },
    { title: 'String Manipulation', description: 'Common string operations and patterns', link: 'string_manipulation.html' },
    { title: 'Two Pointer Technique', description: 'Pair finding, window contraction/expansion', link: 'two_pointer.html' },
    { title: 'Sliding Window', description: 'Max subarray/substring, variable window', link: 'sliding_window.html' },
    { title: 'Linked Lists & Stacks', description: 'Implement LL, stack operations', link: 'linkedlist_stacks.html' },
    { title: 'Implement LinkedList', description: 'Build and operate on a singly linked list', link: 'implement_linkedlist.html' },
    { title: 'Stack Operations', description: 'Push, pop, peek, applications', link: 'stack_operations.html' },
    { title: 'Recursion Intro', description: 'Base case, recursive case, examples', link: 'recursion_intro.html' },
    { title: 'Recursion vs Iterative', description: 'Tradeoffs and conversion techniques', link: 'recursion_vs_iterative.html' },
    { title: 'Tail vs Head Recursion', description: 'Definitions and optimization notes', link: 'tail_head_recursion.html' },
    { title: 'Recursion & Backtracking', description: 'Patterns and classic problems', link: 'recursion_backtracking.html' },
    { title: 'ML Fundamentals', description: 'Supervised vs unsupervised, metrics', link: 'ml_fundamentals.html' },
    { title: 'ML Intro', description: 'Overview of machine learning topics', link: 'ml_intro.html' },
    { title: 'Deep Learning', description: 'Neural networks, CNNs, RNNs, backpropagation', link: 'deep_learning.html' },
    { title: 'NLP', description: 'Text preprocessing, embeddings, transformers', link: 'nlp.html' },
    { title: 'Supervised Learning', description: 'Regression and classification basics', link: 'supervised_learning.html' },
    { title: 'Unsupervised Learning', description: 'Clustering and dimensionality reduction', link: 'unsupervised_learning.html' },
    { title: 'Regression vs Classification', description: 'Task differences and algorithms', link: 'regression_classification.html' }
  ]
};

function normalize(s) { return (s || '').toLowerCase(); }
function contains(hay, needle) { hay = normalize(hay); needle = normalize(needle); return hay.includes(needle); }

function searchAll(query) {
  const q = normalize(query);
  if (!q) return { topics: [] };
  const pick = (arr) => arr.filter(it => contains(it.title, q) || contains(it.description, q));
  return { topics: pick(SEARCH_DATA.topics) };
}

function highlight(text, query) {
  const q = query.trim();
  if (!q) return text;
  const rx = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
  return text.replace(rx, '<mark>$1</mark>');
}

// Results rendering on searchbar.html
function renderSearchResults() {
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q') || '';
  const results = searchAll(query);
  const qEl = document.getElementById('searchQuery');
  if (qEl) qEl.innerText = query ? `Showing results for: "${query}"` : 'Type a query to search';

  const renderList = (containerId, items) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!items.length) { el.innerHTML = '<p>No results found</p>'; return; }
    el.innerHTML = items.map(it => {
      return `<div style="padding:10px 0; border-bottom:1px solid #eee;">
        <a href="${it.link}"><strong>${highlight(it.title, query)}</strong></a>
        <div style="font-size:14px; color:#555;">${highlight(it.description, query)}</div>
      </div>`;
    }).join('');
  };

  renderList('resultsTopics', results.topics);

  // Fill search box at top of results page
  const sb = document.getElementById('siteSearch');
  if (sb) sb.value = query;
}

// Header search bindings (used on all pages)
function submitSearch() {
  const input = document.getElementById('siteSearch');
  if (!input) return;
  const q = input.value.trim();
  const target = 'searchbar.html?q=' + encodeURIComponent(q);
  window.location.href = target;
}

function handleSearchInput(e) {
  const query = e.target.value.trim();
  const sug = document.getElementById('searchSuggestions');
  if (!sug) return;
  if (!query) { sug.style.display = 'none'; return; }
  const res = searchAll(query);
  const topMatches = res.topics.slice(0,3);
  if (!topMatches.length) { sug.style.display = 'none'; return; }
  sug.innerHTML = topMatches.map(it => `<div class="search-suggestion-item" onclick="window.location.href='${it.link}'"><strong>${highlight(it.title, query)}</strong><div style='font-size:12px;color:#666;'>${highlight(it.description, query)}</div></div>`).join('');
  sug.style.display = 'block';
}

// Expose for inline handlers
window.submitSearch = submitSearch;
window.handleSearchInput = handleSearchInput;
window.renderSearchResults = renderSearchResults;
