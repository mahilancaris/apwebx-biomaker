/* =========================================================
   APWEBX BioMaker — Templates Library (templates.js)
   120 ready-made bios across 12 categories.
   Loads data/templates.json with embedded fallback for file://.
   ========================================================= */

window.BioTemplates = (function () {
  const FALLBACK_DATA = {
  "categories": [
    { "id": "love", "label": "Love", "emoji": "❤️" },
    { "id": "attitude", "label": "Attitude", "emoji": "😎" },
    { "id": "aesthetic", "label": "Aesthetic", "emoji": "🌸" },
    { "id": "sad", "label": "Sad", "emoji": "🥀" },
    { "id": "motivational", "label": "Motivational", "emoji": "🔥" },
    { "id": "friendship", "label": "Friendship", "emoji": "🤝" },
    { "id": "professional", "label": "Professional", "emoji": "💼" },
    { "id": "travel", "label": "Travel", "emoji": "✈️" },
    { "id": "photography", "label": "Photography", "emoji": "📸" },
    { "id": "business", "label": "Business", "emoji": "🚀" },
    { "id": "student", "label": "Student", "emoji": "🎓" },
    { "id": "simple", "label": "Simple & Stylish", "emoji": "✨" }
  ],
  "templates": [
    { "id": "love-1", "category": "love", "platform": "instagram", "text": "You are my favorite notification and my calmest thought. ❤️\nForever grateful for us." },
    { "id": "love-2", "category": "love", "platform": "instagram", "text": "Loving you is the easiest thing my heart has ever learned. 💕\nHere for the little moments." },
    { "id": "love-3", "category": "love", "platform": "whatsapp", "text": "In a world full of noise, your voice feels like home. 🏡❤️" },
    { "id": "love-4", "category": "love", "platform": "tiktok", "text": "Just two souls laughing through life together. ❤️✨\nOur story, my favorite chapter." },
    { "id": "love-5", "category": "love", "platform": "facebook", "text": "Choose the one who makes your ordinary days feel unforgettable. 🌹" },
    { "id": "love-6", "category": "love", "platform": "instagram", "text": "Heart taken by the kindest soul I know. 🔐❤️\nCollecting sunsets together." },
    { "id": "love-7", "category": "love", "platform": "personal", "text": "Soft heart, loyal love, endless patience. 💗\nAlways rooting for the people I cherish." },
    { "id": "love-8", "category": "love", "platform": "instagram", "text": "Every love song suddenly makes sense. 🎶❤️\nBlessed beyond words." },
    { "id": "love-9", "category": "love", "platform": "whatsapp", "text": "You + Me = My favorite kind of forever. ♾️❤️" },
    { "id": "love-10", "category": "love", "platform": "facebook", "text": "Still falling for the same smile every single day. 🥰✨" },

    { "id": "att-1", "category": "attitude", "platform": "instagram", "text": "Built different. Focused on my own lane. 😎\nNo need to explain the vision." },
    { "id": "att-2", "category": "attitude", "platform": "tiktok", "text": "I don't compete—I set the standard. 🔥\nWatch quietly." },
    { "id": "att-3", "category": "attitude", "platform": "instagram", "text": "Silent moves. Loud results. 🖤\nRespect is earned, never begged." },
    { "id": "att-4", "category": "attitude", "platform": "whatsapp", "text": "Too busy watering my own grass to check yours. 😎✨" },
    { "id": "att-5", "category": "attitude", "platform": "facebook", "text": "Confidence level: Selfie with no filter and zero apologies. 💯" },
    { "id": "att-6", "category": "attitude", "platform": "instagram", "text": "Be rare. Be real. Be impossible to replace. 👑\nLimited edition mindset." },
    { "id": "att-7", "category": "attitude", "platform": "tiktok", "text": "They doubted the process until the results spoke. 🎯😎" },
    { "id": "att-8", "category": "attitude", "platform": "personal", "text": "Kind soul with strong boundaries. 🖤\nDon't mistake my peace for weakness." },
    { "id": "att-9", "category": "attitude", "platform": "instagram", "text": "Outgrowing old rooms, leveling up every season. ⚡\nStay authentic." },
    { "id": "att-10", "category": "attitude", "platform": "whatsapp", "text": "Less talking, more proving. My vibe speaks first. 😎" },

    { "id": "aes-1", "category": "aesthetic", "platform": "instagram", "text": "golden hour chaser 🌸\ncoffee, soft playlists & quiet mornings\nliving slowly, feeling deeply" },
    { "id": "aes-2", "category": "aesthetic", "platform": "instagram", "text": "moonlit thoughts & warm tea 🌙☕\nfinding poetry in ordinary days ✨" },
    { "id": "aes-3", "category": "aesthetic", "platform": "tiktok", "text": "soft light, gentle energy, blooming at my own pace. 🌸🤍" },
    { "id": "aes-4", "category": "aesthetic", "platform": "instagram", "text": "curating calm moments in a loud world ☁️\nart • music • vintage skies" },
    { "id": "aes-5", "category": "aesthetic", "platform": "personal", "text": "romanticizing the small things: rain on windows, fresh pages & late sunsets. 🍂" },
    { "id": "aes-6", "category": "aesthetic", "platform": "whatsapp", "text": "somewhere between dreams and wildflowers 🌸✨" },
    { "id": "aes-7", "category": "aesthetic", "platform": "instagram", "text": "pastel skies, film grain & peaceful vibes 🎞️☁️\nwelcome to my little corner" },
    { "id": "aes-8", "category": "aesthetic", "platform": "facebook", "text": "keeping life minimal, meaningful, and softly lit. 🕯️✨" },
    { "id": "aes-9", "category": "aesthetic", "platform": "instagram", "text": "sunlight, playlists & slow Sundays 🌿\njust passing through with good energy" },
    { "id": "aes-10", "category": "aesthetic", "platform": "tiktok", "text": "creating a life that feels as good as it looks. 🌸🕊️" },

    { "id": "sad-1", "category": "sad", "platform": "instagram", "text": "Some chapters end quietly without a proper goodbye. 🥀\nStill learning to let go." },
    { "id": "sad-2", "category": "sad", "platform": "whatsapp", "text": "Smiling in public, healing in silence. 🥀" },
    { "id": "sad-3", "category": "sad", "platform": "instagram", "text": "Heavy heart, quiet mind, late-night thoughts. 🌧️\nTime heals what words cannot." },
    { "id": "sad-4", "category": "sad", "platform": "facebook", "text": "Not every broken piece makes a sound when it falls. 🥀🖤" },
    { "id": "sad-5", "category": "sad", "platform": "tiktok", "text": "Giving myself grace for the days that feel heavier than others. 🌧️" },
    { "id": "sad-6", "category": "sad", "platform": "personal", "text": "Even the loudest storms eventually run out of rain. 🥀\nHolding on to quieter days." },
    { "id": "sad-7", "category": "sad", "platform": "whatsapp", "text": "Out of words, full of feelings. 🖤🥀" },
    { "id": "sad-8", "category": "sad", "platform": "instagram", "text": "Missing versions of people who don't exist anymore. 🌙🥀" },
    { "id": "sad-9", "category": "sad", "platform": "facebook", "text": "Lost in memories I can't replay. Still breathing, still moving forward. 🍂" },
    { "id": "sad-10", "category": "sad", "platform": "instagram", "text": "Tired of pretending everything is fine. Choosing peace slowly. 🥀" },

    { "id": "mot-1", "category": "motivational", "platform": "instagram", "text": "Discipline beats motivation on the hard days. 🔥\n1% better every single day." },
    { "id": "mot-2", "category": "motivational", "platform": "instagram", "text": "Dream big. Start small. Stay consistent. 🚀\nYour future self is watching." },
    { "id": "mot-3", "category": "motivational", "platform": "tiktok", "text": "No shortcuts. Just hard work, patience, and faith in the process. 💪🔥" },
    { "id": "mot-4", "category": "motivational", "platform": "facebook", "text": "Every setback is just a setup for a stronger comeback. Keep going. ✨" },
    { "id": "mot-5", "category": "motivational", "platform": "whatsapp", "text": "Focus on the step in front of you, not the whole staircase. 🔥" },
    { "id": "mot-6", "category": "motivational", "platform": "youtube", "text": "Inspiring daily growth, smart habits, and unstoppable mindset. Subscribe to level up your life one video at a time. 🔥" },
    { "id": "mot-7", "category": "motivational", "platform": "personal", "text": "Turn pain into power and plans into action. ⚡\nStill writing my comeback story." },
    { "id": "mot-8", "category": "motivational", "platform": "instagram", "text": "Your only competition is who you were yesterday. 🏆\nKeep building." },
    { "id": "mot-9", "category": "motivational", "platform": "tiktok", "text": "Small daily wins compound into massive life changes. Start today. 🔥" },
    { "id": "mot-10", "category": "motivational", "platform": "instagram", "text": "Grind in private. Shine in public. Never stop learning. 🚀✨" },

    { "id": "fri-1", "category": "friendship", "platform": "instagram", "text": "Real friends feel like family you got to choose. 🤝\nForever thankful for my circle." },
    { "id": "fri-2", "category": "friendship", "platform": "whatsapp", "text": "Quality circle over a crowded room. Loyalty first, always. 🤝" },
    { "id": "fri-3", "category": "friendship", "platform": "instagram", "text": "Good vibes, loud laughs, and memories that never expire. ✨\nHere for my day ones." },
    { "id": "fri-4", "category": "friendship", "platform": "facebook", "text": "Distance means nothing when friendship means everything. 🤝💛" },
    { "id": "fri-5", "category": "friendship", "platform": "tiktok", "text": "Making core memories with the best crew on earth. 😂🤝" },
    { "id": "fri-6", "category": "friendship", "platform": "personal", "text": "Always a call away for coffee, chaos, or honest advice. ☕🤝" },
    { "id": "fri-7", "category": "friendship", "platform": "instagram", "text": "Surround yourself with people who cheer the loudest for you. 🎉" },
    { "id": "fri-8", "category": "friendship", "platform": "whatsapp", "text": "Small circle. Big trust. Zero drama. 🤝" },
    { "id": "fri-9", "category": "friendship", "platform": "facebook", "text": "Friends who laugh together stay together. Grateful for every moment. ✨" },
    { "id": "fri-10", "category": "friendship", "platform": "instagram", "text": "Partners in late-night talks and spontaneous road trips. 🚗🤝" },

    { "id": "pro-1", "category": "professional", "platform": "professional", "text": "Frontend Developer & UI Designer | Turning complex ideas into clean, fast web experiences. 💼\nOpen for collaborations." },
    { "id": "pro-2", "category": "professional", "platform": "professional", "text": "Digital Strategist & Brand Builder 🚀\nHelping modern businesses grow with clarity, design, and measurable results." },
    { "id": "pro-3", "category": "professional", "platform": "instagram", "text": "Software Engineer | Problem Solver 💻\nBuilding reliable products & sharing practical tech insights.\n📩 DM for work" },
    { "id": "pro-4", "category": "professional", "platform": "youtube", "text": "Welcome! I share practical tutorials on web development, design systems, and career growth. New uploads every week. 💼✨" },
    { "id": "pro-5", "category": "professional", "platform": "professional", "text": "Creative Director | Visual Storytelling & Product Design.\nCommitted to crafting experiences users genuinely love." },
    { "id": "pro-6", "category": "professional", "platform": "facebook", "text": "Helping startups launch faster with thoughtful design and clean engineering. Let's build something impactful. 💼" },
    { "id": "pro-7", "category": "professional", "platform": "professional", "text": "Project Manager | Agile Delivery & Team Leadership.\nConnecting strategy with execution every day." },
    { "id": "pro-8", "category": "professional", "platform": "instagram", "text": "UX Researcher & Designer 🎨\nSimplifying digital journeys one pixel at a time.\nPortfolio below 👇" },
    { "id": "pro-9", "category": "professional", "platform": "whatsapp", "text": "Available for freelance projects & consulting. Replies within 24h. 💼" },
    { "id": "pro-10", "category": "professional", "platform": "professional", "text": "Lifelong learner in tech, design & leadership. Building useful tools for the modern web. 🌐" },

    { "id": "trv-1", "category": "travel", "platform": "instagram", "text": "Chasing horizons & stamping passports. ✈️\nCollecting stories, not things.\nCurrently planning the next escape." },
    { "id": "trv-2", "category": "travel", "platform": "tiktok", "text": "Take the flight. See the world. Eat the local food. 🌍✈️" },
    { "id": "trv-3", "category": "travel", "platform": "instagram", "text": "Ocean air, mountain trails, and endless sunsets. 🏔️🌊\nLiving out of a carry-on." },
    { "id": "trv-4", "category": "travel", "platform": "youtube", "text": "Travel vlogs, hidden gems, and budget guides from around the globe. Join the journey one destination at a time! ✈️🌍" },
    { "id": "trv-5", "category": "travel", "platform": "facebook", "text": "Wander often, wonder always. Sharing postcards from every corner of the map. 🗺️✨" },
    { "id": "trv-6", "category": "travel", "platform": "whatsapp", "text": "Out of office. Mentally at the beach. 🌴✈️" },
    { "id": "trv-7", "category": "travel", "platform": "instagram", "text": "Born to explore, forced to pay rent. ✈️😂\nNext stop: somewhere sunny." },
    { "id": "trv-8", "category": "travel", "platform": "personal", "text": "Passionate traveler, coffee seeker, and sunrise lover. Always curious about what's beyond the next hill. 🌅" },
    { "id": "trv-9", "category": "travel", "platform": "instagram", "text": "One planet. Endless roads. Zero regrets. 🌍\nFollow for travel tips & views." },
    { "id": "trv-10", "category": "travel", "platform": "tiktok", "text": "POV: You finally booked that dream trip. ✈️📸" },

    { "id": "pho-1", "category": "photography", "platform": "instagram", "text": "Freezing fleeting moments in time. 📸\nPortraits • Street • Landscapes\n📩 Bookings via DM" },
    { "id": "pho-2", "category": "photography", "platform": "instagram", "text": "Telling stories through light, shadow & framing. 🎞️\nVisual creator behind the lens." },
    { "id": "pho-3", "category": "photography", "platform": "tiktok", "text": "Turning everyday streets into cinematic frames. 📸✨\nShot on mirrorless." },
    { "id": "pho-4", "category": "photography", "platform": "youtube", "text": "Photography tutorials, editing breakdowns, and behind-the-scenes shoots. Subscribe to sharpen your creative eye! 📸" },
    { "id": "pho-5", "category": "photography", "platform": "facebook", "text": "Capturing real emotions and timeless memories. Available for weddings, events & portraits. 📷" },
    { "id": "pho-6", "category": "photography", "platform": "whatsapp", "text": "Chasing golden hour & perfect light. 📷✨" },
    { "id": "pho-7", "category": "photography", "platform": "instagram", "text": "Moody tones & honest portraits. 🖤📸\nEvery frame tells a story." },
    { "id": "pho-8", "category": "photography", "platform": "personal", "text": "Observer of light. Lover of 35mm film and unposed laughter. 🎞️" },
    { "id": "pho-9", "category": "photography", "platform": "instagram", "text": "Drone views & city lights from above. 🚁📸\nCreating fresh perspectives daily." },
    { "id": "pho-10", "category": "photography", "platform": "instagram", "text": "Life through my viewfinder. Focus on what matters. 📷✨" },

    { "id": "biz-1", "category": "business", "platform": "instagram", "text": "Quality products designed for modern living. 🚀\nWorldwide shipping • 24/7 support\nShop now 👇" },
    { "id": "biz-2", "category": "business", "platform": "instagram", "text": "Helping brands stand out online with smart strategy & bold design. 🚀\n📩 Book a free call today" },
    { "id": "biz-3", "category": "business", "platform": "whatsapp", "text": "Official Business Account 🚀 | Fast replies, trusted quality & doorstep delivery." },
    { "id": "biz-4", "category": "business", "platform": "facebook", "text": "Built on trust, powered by innovation. Discover our latest offers and customer favorites. 🛍️✨" },
    { "id": "biz-5", "category": "business", "platform": "youtube", "text": "Official channel for product launches, tutorials, and customer success stories. Subscribe for exclusive updates! 🚀" },
    { "id": "biz-6", "category": "business", "platform": "professional", "text": "Founder & Entrepreneur | Scaling digital products with customer-first thinking and clean execution. 🚀" },
    { "id": "biz-7", "category": "business", "platform": "tiktok", "text": "Behind the scenes of building a brand from scratch. 📦🚀\nFollow the journey!" },
    { "id": "biz-8", "category": "business", "platform": "instagram", "text": "Simple pricing. Real value. Happy customers. 💼\nMessage us to get started." },
    { "id": "biz-9", "category": "business", "platform": "instagram", "text": "Crafting essentials you'll actually love using every day. ✨\nNew drops every Friday!" },
    { "id": "biz-10", "category": "business", "platform": "whatsapp", "text": "Orders open! Send us a message with your item name & location. 📦🚀" },

    { "id": "stu-1", "category": "student", "platform": "instagram", "text": "Surviving on coffee, curiosity & late-night deadlines. 🎓☕\nFuture innovator in progress." },
    { "id": "stu-2", "category": "student", "platform": "tiktok", "text": "Study tips, campus life & honest student struggles. 📚🎓\nWe've got this!" },
    { "id": "stu-3", "category": "student", "platform": "instagram", "text": "CS Student 💻 | Coding, learning, breaking things & fixing them again. 🎓" },
    { "id": "stu-4", "category": "student", "platform": "whatsapp", "text": "Probably studying... or thinking about snacks. 📚😅" },
    { "id": "stu-5", "category": "student", "platform": "facebook", "text": "Learning today to lead tomorrow. Grateful for every lesson along the way. 🎓✨" },
    { "id": "stu-6", "category": "student", "platform": "youtube", "text": "Study with me sessions, productivity hacks, and exam prep guides for students everywhere. Let's ace this together! 🎓" },
    { "id": "stu-7", "category": "student", "platform": "personal", "text": "Full-time learner, part-time dreamer. Always curious about tech, books, and big ideas. 📖" },
    { "id": "stu-8", "category": "student", "platform": "instagram", "text": "Chasing grades, goals & good memories on campus. 🎓🔥" },
    { "id": "stu-9", "category": "student", "platform": "tiktok", "text": "POV: Turning panic into a passing grade one night before the exam. 📚😭" },
    { "id": "stu-10", "category": "student", "platform": "whatsapp", "text": "Work in progress. Graduating into my best era. 🎓✨" },

    { "id": "sim-1", "category": "simple", "platform": "instagram", "text": "Less noise. More meaning. ✨" },
    { "id": "sim-2", "category": "simple", "platform": "instagram", "text": "Just me, growing quietly. 🌿" },
    { "id": "sim-3", "category": "simple", "platform": "whatsapp", "text": "Simple life, grateful heart. ✨" },
    { "id": "sim-4", "category": "simple", "platform": "tiktok", "text": "Good energy only. ✨" },
    { "id": "sim-5", "category": "simple", "platform": "facebook", "text": "Be kind. Stay curious. Keep smiling. 😊" },
    { "id": "sim-6", "category": "simple", "platform": "instagram", "text": "Creating my own sunshine. ☀️✨" },
    { "id": "sim-7", "category": "simple", "platform": "personal", "text": "Living simply, loving deeply, learning constantly. 🤍" },
    { "id": "sim-8", "category": "simple", "platform": "whatsapp", "text": "Calm mind. Clear goals. ✨" },
    { "id": "sim-9", "category": "simple", "platform": "instagram", "text": "Here for good vibes & honest moments. 🕊️" },
    { "id": "sim-10", "category": "simple", "platform": "facebook", "text": "Stay humble. Work quietly. Shine brightly. ✨" }
  ]
};

  let categories = FALLBACK_DATA.categories || [];
  let templates = FALLBACK_DATA.templates || [];
  let activeCategory = 'all';
  let searchQuery = '';

  function getCategories() {
    return categories;
  }

  function getAll() {
    return templates;
  }

  function getByCategory(catId) {
    if (catId === 'all') return templates;
    return templates.filter((t) => t.category === catId);
  }

  function getCategoryMeta(catId) {
    return categories.find((c) => c.id === catId) || { id: catId, label: catId, emoji: '✨' };
  }

  function renderFilters() {
    const wrap = document.getElementById('template-filters');
    if (!wrap) return;
    wrap.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `pill-btn${activeCategory === 'all' ? ' active' : ''}`;
    allBtn.textContent = `${window.BioLang.t('tpl_all')} (${templates.length})`;
    allBtn.addEventListener('click', () => {
      activeCategory = 'all';
      renderFilters();
      renderGrid();
    });
    wrap.appendChild(allBtn);

    const favCount = window.BioStorage.getFavorites().length;
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = `pill-btn${activeCategory === 'favorites' ? ' active' : ''}`;
    favBtn.textContent = `❤️ ${window.BioLang.t('tpl_favorites')} (${favCount})`;
    favBtn.addEventListener('click', () => {
      activeCategory = 'favorites';
      renderFilters();
      renderGrid();
    });
    wrap.appendChild(favBtn);

    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn${activeCategory === cat.id ? ' active' : ''}`;
      const label = window.BioLang.t('cat_' + cat.id) || cat.label;
      btn.textContent = `${cat.emoji} ${label}`;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderFilters();
        renderGrid();
      });
      wrap.appendChild(btn);
    });
  }

  function renderGrid() {
    const grid = document.getElementById('templates-grid');
    if (!grid) return;

    const favs = new Set(window.BioStorage.getFavorites());
    const q = searchQuery.trim().toLowerCase();

    const filtered = templates.filter((tpl) => {
      if (activeCategory === 'favorites' && !favs.has(tpl.id)) return false;
      if (activeCategory !== 'all' && activeCategory !== 'favorites' && tpl.category !== activeCategory) return false;
      if (q) {
        const catMeta = getCategoryMeta(tpl.category);
        const hay = `${tpl.text} ${tpl.category} ${tpl.platform} ${catMeta.label}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    grid.innerHTML = '';

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${window.BioApp.escapeHtml(window.BioLang.t('tpl_empty'))}</div>`;
      return;
    }

    filtered.forEach((tpl) => {
      const meta = getCategoryMeta(tpl.category);
      const isFav = favs.has(tpl.id);
      const catLabel = window.BioLang.t('cat_' + tpl.category) || meta.label;

      const card = document.createElement('article');
      card.className = 'template-card';

      const top = document.createElement('div');
      top.className = 'template-card-top';
      top.innerHTML = `<span class="badge">${window.BioApp.escapeHtml(meta.emoji)} ${window.BioApp.escapeHtml(catLabel)}</span>`;

      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = `btn-icon${isFav ? ' favorited' : ''}`;
      favBtn.setAttribute('aria-label', 'Favorite template');
      favBtn.innerHTML = `<i data-lucide="heart" style="${isFav ? 'fill:currentColor;' : ''}"></i>`;
      favBtn.addEventListener('click', () => {
        const added = window.BioStorage.toggleFavorite(tpl.id);
        window.BioApp.showToast(window.BioLang.t(added ? 'toast_fav_add' : 'toast_fav_rem'));
        renderFilters();
        renderGrid();
      });
      top.appendChild(favBtn);

      const textEl = document.createElement('p');
      textEl.className = 'template-text';
      textEl.textContent = tpl.text;

      const actions = document.createElement('div');
      actions.className = 'template-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-secondary btn-sm btn-copy-tpl';
      copyBtn.innerHTML = `<i data-lucide="copy"></i><span>${window.BioApp.escapeHtml(window.BioLang.t('btn_copy'))}</span>`;
      copyBtn.addEventListener('click', () => {
        window.BioStorage.addRecent(tpl.text);
        if (window.BioGenerator) window.BioGenerator.renderRecent();
        window.BioApp.copyText(tpl.text);
      });

      const useBtn = document.createElement('button');
      useBtn.type = 'button';
      useBtn.className = 'btn btn-primary btn-sm';
      useBtn.innerHTML = `<i data-lucide="wand-2"></i><span>${window.BioApp.escapeHtml(window.BioLang.t('tpl_use'))}</span>`;
      useBtn.addEventListener('click', () => {
        if (window.BioGenerator) {
          window.BioGenerator.loadBio(tpl.text, true);
          document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
        }
      });

      actions.appendChild(copyBtn);
      actions.appendChild(useBtn);

      card.appendChild(top);
      card.appendChild(textEl);
      card.appendChild(actions);
      grid.appendChild(card);
    });

    window.BioApp.refreshIcons();
  }

  async function init() {
    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch('data/templates.json');
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.categories) && Array.isArray(json.templates)) {
            categories = json.categories;
            templates = json.templates;
          }
        }
      } catch (e) {
        categories = FALLBACK_DATA.categories || [];
        templates = FALLBACK_DATA.templates || [];
      }
    }

    const searchInput = document.getElementById('template-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        renderGrid();
      });
    }

    renderFilters();
    renderGrid();
  }

  return { init, getCategories, getAll, getByCategory, renderFilters, renderGrid };
})();
