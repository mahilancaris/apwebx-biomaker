/* =========================================================
   APWEBX BioMaker — Multilingual Support (language.js)
   Supports English (en), Tamil (ta), and Sinhala (si).
   Loads data/translations.json with embedded fallback for file://.
   ========================================================= */

window.BioLang = (function () {
  const FALLBACK_TRANSLATIONS = {
  "en": {
    "brand_tagline": "Create Your Identity. Express Yourself.",
    "nav_home": "Home",
    "nav_generator": "Bio Generator",
    "nav_fonts": "Stylish Fonts",
    "nav_username": "Username Generator",
    "nav_templates": "Templates",
    "nav_github": "GitHub",
    "hero_badge": "Free • Open Source • Privacy First",
    "hero_title_1": "Your Bio. Your Style.",
    "hero_title_2": "Your Identity.",
    "hero_desc": "Create stunning social media bios, stylish text and unique usernames in seconds.",
    "hero_cta_primary": "Create Your Bio",
    "hero_cta_secondary": "Explore Templates",
    "stat_templates": "120+ Bio Templates",
    "stat_fonts": "10+ Stylish Fonts",
    "stat_languages": "3 Languages",
    "stat_privacy": "100% Local & Private",
    "gen_section_tag": "Studio",
    "gen_section_title": "Social Media Bio Generator",
    "gen_section_desc": "Pick your platform, choose a category, customize with emojis and stylish fonts, and preview live.",
    "lbl_platform": "Platform",
    "lbl_category": "Bio Category",
    "lbl_display_name": "Display Name",
    "lbl_handle": "Username / Handle",
    "lbl_bio_text": "Bio Text",
    "lbl_emoji_picker": "Emoji Bio Creator",
    "lbl_font_style": "Apply Stylish Font",
    "lbl_quick_templates": "Quick Template Selector",
    "btn_random": "Random Bio",
    "btn_clear": "Clear",
    "btn_copy": "Copy Bio",
    "btn_copy_all": "Copy All",
    "btn_download_png": "Download PNG",
    "btn_save_recent": "Save to Recent",
    "preview_title": "Live Profile Preview",
    "lbl_recent": "Recently Used Bios",
    "lbl_no_recent": "No recent bios yet. Copy or save a bio to see it here.",
    "len_optimal": "Optimal length",
    "len_near": "Near limit",
    "len_over": "Over limit",
    "tpl_section_tag": "Library",
    "tpl_section_title": "120+ Ready-Made Bio Templates",
    "tpl_section_desc": "Filter by category, search by keyword, favorite your picks, or send straight to the editor.",
    "tpl_search_ph": "Search templates (e.g. coffee, love, developer, travel)...",
    "tpl_all": "All",
    "tpl_favorites": "Favorites",
    "tpl_use": "Use in Editor",
    "tpl_empty": "No matching templates found. Try another search or category.",
    "fonts_section_tag": "Typography",
    "fonts_section_title": "Stylish Text Generator",
    "fonts_section_desc": "Type once and transform your text into eye-catching Unicode fonts ready for any bio.",
    "fonts_input_label": "Enter your text",
    "fonts_input_ph": "APWEBX BioMaker",
    "user_section_tag": "Branding",
    "user_section_title": "Creative Username Generator",
    "user_section_desc": "Generate unique, memorable handles from your name, nickname, interests, and style preferences.",
    "user_name_lbl": "Name",
    "user_nick_lbl": "Nickname",
    "user_interest_lbl": "Interests",
    "user_keyword_lbl": "Keywords",
    "user_include_num": "Include numbers",
    "user_include_sym": "Include special characters (_ . x)",
    "user_generate_btn": "Generate Usernames",
    "user_copy_all_btn": "Copy All Suggestions",
    "user_empty": "Enter at least a name, nickname, or keyword and click Generate.",
    "toast_copied": "Copied to clipboard!",
    "toast_cleared": "Editor cleared.",
    "toast_saved": "Saved to recently used!",
    "toast_png": "Bio card downloaded as PNG!",
    "toast_loaded": "Template loaded into editor.",
    "toast_fav_add": "Added to favorites.",
    "toast_fav_rem": "Removed from favorites.",
    "footer_desc": "Free, open-source social media bio studio built by APWEBX. Everything runs locally in your browser—no sign-ups, no servers, no tracking.",
    "footer_links": "Navigation",
    "footer_project": "Project",
    "footer_privacy": "100% client-side. Your bios and favorites stay in LocalStorage.",
    "cat_love": "Love",
    "cat_attitude": "Attitude",
    "cat_aesthetic": "Aesthetic",
    "cat_sad": "Sad",
    "cat_motivational": "Motivational",
    "cat_friendship": "Friendship",
    "cat_professional": "Professional",
    "cat_travel": "Travel",
    "cat_photography": "Photography",
    "cat_business": "Business",
    "cat_student": "Student",
    "cat_simple": "Simple & Stylish"
  },
  "ta": {
    "brand_tagline": "உங்கள் அடையாளத்தை உருவாக்குங்கள். உங்களை வெளிப்படுத்துங்கள்.",
    "nav_home": "முகப்பு",
    "nav_generator": "பயோ உருவாக்கி",
    "nav_fonts": "ஸ்டைலிஷ் எழுத்துக்கள்",
    "nav_username": "பயனர்பெயர் உருவாக்கி",
    "nav_templates": "டெம்ப்ளேட்கள்",
    "nav_github": "GitHub",
    "hero_badge": "இலவசம் • திறந்த மூல • தனியுரிமை பாதுகாப்பு",
    "hero_title_1": "உங்கள் பயோ. உங்கள் ஸ்டைல்.",
    "hero_title_2": "உங்கள் அடையாளம்.",
    "hero_desc": "நொடிகளில் அழகான சமூக ஊடக பயோக்கள், ஸ்டைலிஷ் எழுத்துக்கள் மற்றும் தனித்துவமான பயனர்பெயர்களை உருவாக்குங்கள்.",
    "hero_cta_primary": "உங்கள் பயோவை உருவாக்குங்கள்",
    "hero_cta_secondary": "டெம்ப்ளேட்களைப் பார்க்கவும்",
    "stat_templates": "120+ பயோ டெம்ப்ளேட்கள்",
    "stat_fonts": "10+ ஸ்டைலிஷ் எழுத்துக்கள்",
    "stat_languages": "3 மொழிகள்",
    "stat_privacy": "100% உள்நாட்டு மற்றும் பாதுகாப்பானது",
    "gen_section_tag": "ஸ்டுடியோ",
    "gen_section_title": "சமூக ஊடக பயோ உருவாக்கி",
    "gen_section_desc": "தளத்தைத் தேர்ந்தெடுத்து, வகையைப் பெற்று, எமோஜிகள் மற்றும் எழுத்துருக்களுடன் நேரடி முன்னோட்டத்தில் உருவாக்குங்கள்.",
    "lbl_platform": "தளம்",
    "lbl_category": "பயோ வகை",
    "lbl_display_name": "காட்சிப் பெயர்",
    "lbl_handle": "பயனர்பெயர் / ஹேண்டில்",
    "lbl_bio_text": "பயோ உரை",
    "lbl_emoji_picker": "எமோஜி பயோ உருவாக்கி",
    "lbl_font_style": "ஸ்டைலிஷ் எழுத்துருவைப் பயன்படுத்து",
    "lbl_quick_templates": "விரைவு டெம்ப்ளேட் தேர்வு",
    "btn_random": "சீரற்ற பயோ",
    "btn_clear": "அழி",
    "btn_copy": "பயோ நகலெடு",
    "btn_copy_all": "அனைத்தையும் நகலெடு",
    "btn_download_png": "PNG பதிவிறக்கு",
    "btn_save_recent": "சமீபத்தியதில் சேமி",
    "preview_title": "நேரடி சுயவிவர முன்னோட்டம்",
    "lbl_recent": "சமீபத்தில் பயன்படுத்திய பயோக்கள்",
    "lbl_no_recent": "சமீபத்திய பயோக்கள் இன்னும் இல்லை. இங்கே பார்க்க நகலெடுக்கவும் அல்லது சேமிக்கவும்.",
    "len_optimal": "சிறந்த நீளம்",
    "len_near": "வரம்புக்கு அருகில்",
    "len_over": "வரம்பை மீறியது",
    "tpl_section_tag": "நூலகம்",
    "tpl_section_title": "120+ தயார்நிலை பயோ டெம்ப்ளேட்கள்",
    "tpl_section_desc": "வகையின்படி வடிகட்டவும், தேடவும், பிடித்தவற்றைச் சேமிக்கவும் அல்லது எடிட்டரில் பயன்படுத்தவும்.",
    "tpl_search_ph": "டெம்ப்ளேட்களைத் தேடுங்கள் (எ.கா. love, coffee, travel)...",
    "tpl_all": "அனைத்தும்",
    "tpl_favorites": "பிடித்தவை",
    "tpl_use": "எடிட்டரில் பயன்படுத்து",
    "tpl_empty": "பொருந்தும் டெம்ப்ளேட்கள் எதுவும் கிடைக்கவில்லை.",
    "fonts_section_tag": "எழுத்துக்கலை",
    "fonts_section_title": "ஸ்டைலிஷ் உரை உருவாக்கி",
    "fonts_section_desc": "ஒருமுறை தட்டச்சு செய்து அழகான யூனிகோட் எழுத்துருக்களாக மாற்றி உடனே நகலெடுங்கள்.",
    "fonts_input_label": "உங்கள் உரையை உள்ளிடவும்",
    "fonts_input_ph": "APWEBX BioMaker",
    "user_section_tag": "பிராண்டிங்",
    "user_section_title": "பயனர்பெயர் உருவாக்கி",
    "user_section_desc": "உங்கள் பெயர், புனைப்பெயர் மற்றும் ஆர்வங்களிலிருந்து தனித்துவமான பயனர்பெயர்களை உருவாக்குங்கள்.",
    "user_name_lbl": "பெயர்",
    "user_nick_lbl": "புனைப்பெயர்",
    "user_interest_lbl": "ஆர்வங்கள்",
    "user_keyword_lbl": "முக்கியச் சொற்கள்",
    "user_include_num": "எண்களைச் சேர்",
    "user_include_sym": "சிறப்பு குறியீடுகளைச் சேர் (_ . x)",
    "user_generate_btn": "பயனர்பெயர்களை உருவாக்கு",
    "user_copy_all_btn": "அனைத்தையும் நகலெடு",
    "user_empty": "குறைந்தது ஒரு பெயர் அல்லது சொல்லை உள்ளிட்டு உருவாக்கவும்.",
    "toast_copied": "நகலெடுக்கப்பட்டது!",
    "toast_cleared": "எடிட்டர் அழிக்கப்பட்டது.",
    "toast_saved": "சமீபத்தியதில் சேமிக்கப்பட்டது!",
    "toast_png": "PNG படமாக பதிவிறக்கப்பட்டது!",
    "toast_loaded": "டெம்ப்ளேட் எடிட்டரில் ஏற்றப்பட்டது.",
    "toast_fav_add": "பிடித்தவையில் சேர்க்கப்பட்டது.",
    "toast_fav_rem": "பிடித்தவையிலிருந்து நீக்கப்பட்டது.",
    "footer_desc": "APWEBX உருவாக்கிய இலவச, திறந்த மூல பயோ ஸ்டுடியோ. அனைத்தும் உங்கள் உலாவியில் பாதுகாப்பாக இயங்கும்.",
    "footer_links": "வழிசெலுத்தல்",
    "footer_project": "திட்டம்",
    "footer_privacy": "100% உலாவி அடிப்படையிலானது. LocalStorage இல் சேமிக்கப்படுகிறது.",
    "cat_love": "காதல்",
    "cat_attitude": "ஆட்டிட்யூட்",
    "cat_aesthetic": "அழகியல்",
    "cat_sad": "சோகம்",
    "cat_motivational": "உத்வேகம்",
    "cat_friendship": "நட்பு",
    "cat_professional": "தொழில்முறை",
    "cat_travel": "பயணம்",
    "cat_photography": "புகைப்படம்",
    "cat_business": "வணிகம்",
    "cat_student": "மாணவர்",
    "cat_simple": "எளிய & ஸ்டைலிஷ்"
  },
  "si": {
    "brand_tagline": "ඔබේ අනන්‍යතාවය නිර්මාණය කරන්න. ඔබව ප්‍රකාශ කරන්න.",
    "nav_home": "මුල් පිටුව",
    "nav_generator": "බයෝ නිර්මාපකය",
    "nav_fonts": "ස්ටයිලිෂ් අකුරු",
    "nav_username": "පරිශීලක නාම",
    "nav_templates": "ටෙම්ප්ලේට්",
    "nav_github": "GitHub",
    "hero_badge": "නොමිලේ • විවෘත මූලාශ්‍ර • පෞද්ගලිකත්වය සුරක්ෂිතයි",
    "hero_title_1": "ඔබේ බයෝ. ඔබේ ස්ටයිල්.",
    "hero_title_2": "ඔබේ අනන්‍යතාවය.",
    "hero_desc": "තත්පර කිහිපයකින් ආකර්ෂණීය සමාජ මාධ්‍ය බයෝ, ස්ටයිලිෂ් අකුරු සහ අනන්‍ය පරිශීලක නාම නිර්මාණය කරන්න.",
    "hero_cta_primary": "ඔබේ බයෝ නිර්මාණය කරන්න",
    "hero_cta_secondary": "ටෙම්ප්ලේට් බලන්න",
    "stat_templates": "120+ බයෝ ටෙම්ප්ලේට්",
    "stat_fonts": "10+ ස්ටයිලිෂ් අකුරු",
    "stat_languages": "භාෂා 3ක්",
    "stat_privacy": "100% පෞද්ගලිකයි",
    "gen_section_tag": "ස්ටුඩියෝ",
    "gen_section_title": "සමාජ මාධ්‍ය බයෝ නිර්මාපකය",
    "gen_section_desc": "වේදිකාව තෝරා, කාණ්ඩය තෝරා, ඉමෝජි සහ අකුරු සමඟ සජීවී පෙරදසුනක් බලන්න.",
    "lbl_platform": "වේදිකාව",
    "lbl_category": "බයෝ කාණ්ඩය",
    "lbl_display_name": "ප්‍රදර්ශන නාමය",
    "lbl_handle": "පරිශීලක නාමය",
    "lbl_bio_text": "බයෝ පෙළ",
    "lbl_emoji_picker": "ඉමෝජි බයෝ නිර්මාපකය",
    "lbl_font_style": "ස්ටයිලිෂ් අකුරු යොදන්න",
    "lbl_quick_templates": "ඉක්මන් ටෙම්ප්ලේට් තේරීම",
    "btn_random": "අහඹු බයෝ",
    "btn_clear": "මකන්න",
    "btn_copy": "බයෝ පිටපත් කරන්න",
    "btn_copy_all": "සියල්ල පිටපත් කරන්න",
    "btn_download_png": "PNG බාගත කරන්න",
    "btn_save_recent": "මෑතකදී භාවිත කළ දේට එක් කරන්න",
    "preview_title": "සජීවී පැතිකඩ පෙරදසුන",
    "lbl_recent": "මෑතකදී භාවිත කළ බයෝ",
    "lbl_no_recent": "මෑතකදී භාවිත කළ බයෝ නැත. පිටපත් කර හෝ සුරැකීමෙන් මෙහි බලන්න.",
    "len_optimal": "සුදුසු දිග",
    "len_near": "සීමාවට ආසන්නයි",
    "len_over": "සීමාව ඉක්මවා ඇත",
    "tpl_section_tag": "පුස්තකාලය",
    "tpl_section_title": "120+ සූදානම් බයෝ ටෙම්ප්ලේට්",
    "tpl_section_desc": "කාණ්ඩය අනුව පෙරහන් කරන්න, සොයන්න, ප්‍රියතමයන්ට එක් කරන්න හෝ සංස්කාරකයේ භාවිත කරන්න.",
    "tpl_search_ph": "ටෙම්ප්ලේට් සොයන්න (උදා: love, travel, coffee)...",
    "tpl_all": "සියල්ල",
    "tpl_favorites": "ප්‍රියතම",
    "tpl_use": "සංස්කාරකයේ භාවිත කරන්න",
    "tpl_empty": "ගැලපෙන ටෙම්ප්ලේට් හමු නොවීය.",
    "fonts_section_tag": "අක්ෂර කලාව",
    "fonts_section_title": "ස්ටයිලිෂ් අකුරු නිර්මාපකය",
    "fonts_section_desc": "එක් වරක් ටයිප් කර ඕනෑම බයෝ එකකට ගැලපෙන ලස්සන යුනිකෝඩ් අකුරු ලබා ගන්න.",
    "fonts_input_label": "ඔබේ පෙළ ඇතුළත් කරන්න",
    "fonts_input_ph": "APWEBX BioMaker",
    "user_section_tag": "සන්නාමකරණය",
    "user_section_title": "පරිශීලක නාම නිර්මාපකය",
    "user_section_desc": "ඔබේ නම, අන්වර්ථ නාමය සහ රුචිකත්වයන් අනුව අනන්‍ය පරිශීලක නාම සාදන්න.",
    "user_name_lbl": "නම",
    "user_nick_lbl": "අන්වර්ථ නාමය",
    "user_interest_lbl": "රුචිකත්වයන්",
    "user_keyword_lbl": "මූල පද",
    "user_include_num": "අංක ඇතුළත් කරන්න",
    "user_include_sym": "විශේෂ සලකුණු ඇතුළත් කරන්න (_ . x)",
    "user_generate_btn": "පරිශීලක නාම සාදන්න",
    "user_copy_all_btn": "සියල්ල පිටපත් කරන්න",
    "user_empty": "අවම වශයෙන් නමක් හෝ මූල පදයක් ඇතුළත් කරන්න.",
    "toast_copied": "පිටපත් කරන ලදී!",
    "toast_cleared": "සංස්කාරකය මකා දමන ලදී.",
    "toast_saved": "මෑතකදී භාවිත කළ ලැයිස්තුවට එක් කරන ලදී!",
    "toast_png": "PNG රූපයක් ලෙස බාගත විය!",
    "toast_loaded": "ටෙම්ප්ලේට් සංස්කාරකයට පූරණය විය.",
    "toast_fav_add": "ප්‍රියතමයන්ට එක් කරන ලදී.",
    "toast_fav_rem": "ප්‍රියතමයන්ගෙන් ඉවත් කරන ලදී.",
    "footer_desc": "APWEBX විසින් නිර්මාණය කළ නොමිලේ සහ විවෘත මූලාශ්‍ර බයෝ ස්ටුඩියෝවකි.",
    "footer_links": "සංචලනය",
    "footer_project": "ව්‍යාපෘතිය",
    "footer_privacy": "100% ඔබේ බ්‍රවුසරයේම ක්‍රියා කරයි. LocalStorage හි සුරැකේ.",
    "cat_love": "ආදරය",
    "cat_attitude": "ආකල්ප",
    "cat_aesthetic": "සෞන්දර්යාත්මක",
    "cat_sad": "දුක්බර",
    "cat_motivational": "අභිප්‍රේරණ",
    "cat_friendship": "මිත්‍රත්වය",
    "cat_professional": "වෘත්තීය",
    "cat_travel": "සංචාරක",
    "cat_photography": "ඡායාරූපකරණය",
    "cat_business": "ව්‍යාපාරික",
    "cat_student": "ශිෂ්‍ය",
    "cat_simple": "සරල සහ ස්ටයිලිෂ්"
  }
};

  let dict = FALLBACK_TRANSLATIONS;
  let currentLang = 'en';

  function t(key) {
    return (dict[currentLang] && dict[currentLang][key]) || (dict.en && dict.en[key]) || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    const switcher = document.getElementById('lang-switcher');
    if (switcher && switcher.value !== currentLang) {
      switcher.value = currentLang;
    }

    if (window.BioTemplates && window.BioTemplates.renderFilters) {
      window.BioTemplates.renderFilters();
      window.BioTemplates.renderGrid();
    }
    if (window.BioFonts && window.BioFonts.renderFontCards) {
      window.BioFonts.renderFontCards();
    }
    if (window.BioGenerator && window.BioGenerator.renderQuickCategories) {
      window.BioGenerator.renderQuickCategories();
      window.BioGenerator.renderRecent();
      window.BioGenerator.updateAll();
    }
  }

  function setLanguage(lang) {
    if (!dict[lang]) return;
    currentLang = lang;
    window.BioStorage.setLanguage(lang);
    applyTranslations();
  }

  async function init() {
    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch('data/translations.json');
        if (res.ok) {
          dict = await res.json();
        }
      } catch (e) {
        dict = FALLBACK_TRANSLATIONS;
      }
    }

    currentLang = window.BioStorage.getLanguage();
    const switcher = document.getElementById('lang-switcher');
    if (switcher) {
      switcher.value = currentLang;
      switcher.addEventListener('change', () => setLanguage(switcher.value));
    }

    applyTranslations();
  }

  return { init, setLanguage, t, getCurrent: () => currentLang };
})();
