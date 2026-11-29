const ArabicWordData = (() => {
  const policy = typeof module !== 'undefined' && module.exports
    ? require('./arabic-letter-policy.js') : ArabicLetterPolicy;
  const seeds = [
    { id: 'lion', displayText: 'أسد', vocalizedText: 'أَسَدٌ', emoji: '🦁', category: 'animals', stage: 'A' },
    { id: 'rabbit', displayText: 'أرنب', vocalizedText: 'أَرْنَبٌ', emoji: '🐇', category: 'animals', stage: 'A' },
    { id: 'jug', displayText: 'إبريق', vocalizedText: 'إِبْرِيقٌ', emoji: '🫖', category: 'objects', stage: 'B', imageRecommendation: { type: 'illustration', description: 'إبريق ماء بمقبض وفوهة، وليس إبريق شاي.' } },
    { id: 'rice', displayText: 'أرز', vocalizedText: 'أَرُزٌّ', emoji: '🍚', category: 'food', stage: 'B' },
    { id: 'pear', displayText: 'إجاصة', vocalizedText: 'إِجَّاصَةٌ', emoji: '🍐', category: 'food', stage: 'B' },
    { id: 'princess', displayText: 'أميرة', vocalizedText: 'أَمِيرَةٌ', emoji: '👸', category: 'people', stage: 'B' },
    { id: 'duck', displayText: 'بطة', vocalizedText: 'بَطَّةٌ', emoji: '🦆', category: 'animals', stage: 'A' },
    { id: 'door', displayText: 'باب', vocalizedText: 'بَابٌ', emoji: '🚪', category: 'objects', stage: 'A' },
    { id: 'watermelon', displayText: 'بطيخ', vocalizedText: 'بِطِّيخٌ', emoji: '🍉', category: 'food', stage: 'B' },
    { id: 'orange-fruit', displayText: 'برتقال', vocalizedText: 'بُرْتُقَالٌ', emoji: '🍊', category: 'food', stage: 'B' },
    { id: 'biscuit', displayText: 'بسكويت', vocalizedText: 'بِسْكَوِيتٌ', emoji: '🍪', category: 'food', stage: 'B' },
    { id: 'apple', displayText: 'تفاحة', vocalizedText: 'تُفَّاحَةٌ', emoji: '🍎', category: 'food', stage: 'A' },
    { id: 'crown', displayText: 'تاج', vocalizedText: 'تَاجٌ', emoji: '👑', category: 'objects', stage: 'B' },
    { id: 'television', displayText: 'تلفاز', vocalizedText: 'تِلْفَازٌ', emoji: '📺', category: 'objects', stage: 'B' },
    { id: 'crocodile', displayText: 'تمساح', vocalizedText: 'تِمْسَاحٌ', emoji: '🐊', category: 'animals', stage: 'B' },
    { id: 'robe', displayText: 'ثوب', vocalizedText: 'ثَوْبٌ', emoji: '👘', category: 'clothing', stage: 'B' },
    { id: 'fox', displayText: 'ثعلب', vocalizedText: 'ثَعْلَبٌ', emoji: '🦊', category: 'animals', stage: 'A' },
    { id: 'snow', displayText: 'ثلج', vocalizedText: 'ثَلْجٌ', emoji: '❄️', category: 'nature', stage: 'B' },
    { id: 'snake', displayText: 'ثعبان', vocalizedText: 'ثُعْبَانٌ', emoji: '🐍', category: 'animals', stage: 'B' },
    { id: 'camel', displayText: 'جمل', vocalizedText: 'جَمَلٌ', emoji: '🐪', category: 'animals', stage: 'A' },
    { id: 'carrot', displayText: 'جزر', vocalizedText: 'جَزَرٌ', emoji: '🥕', category: 'food', stage: 'A' },
    { id: 'bell', displayText: 'جرس', vocalizedText: 'جَرَسٌ', emoji: '🔔', category: 'objects', stage: 'A' },
    { id: 'cheese', displayText: 'جبن', vocalizedText: 'جُبْنٌ', emoji: '🧀', category: 'food', stage: 'A' },
    { id: 'whale', displayText: 'حوت', vocalizedText: 'حُوتٌ', emoji: '🐳', category: 'animals', stage: 'A' },
    { id: 'milk', displayText: 'حليب', vocalizedText: 'حَلِيبٌ', emoji: '🥛', category: 'food', stage: 'A' },
    { id: 'horse', displayText: 'حصان', vocalizedText: 'حِصَانٌ', emoji: '🐎', category: 'animals', stage: 'A' },
    { id: 'bag', displayText: 'حقيبة', vocalizedText: 'حَقِيبَةٌ', emoji: '🎒', category: 'objects', stage: 'A' },
    { id: 'bread', displayText: 'خبز', vocalizedText: 'خُبْزٌ', emoji: '🍞', category: 'food', stage: 'A' },
    { id: 'sheep', displayText: 'خروف', vocalizedText: 'خَرُوفٌ', emoji: '🐑', category: 'animals', stage: 'A' },
    { id: 'cucumber', displayText: 'خيار', vocalizedText: 'خِيَارٌ', emoji: '🥒', category: 'food', stage: 'A' },
    { id: 'ring', displayText: 'خاتم', vocalizedText: 'خَاتَمٌ', emoji: '💍', category: 'objects', stage: 'B' },
    { id: 'chicken', displayText: 'دجاجة', vocalizedText: 'دَجَاجَةٌ', emoji: '🐔', category: 'animals', stage: 'A' },
    { id: 'bear', displayText: 'دب', vocalizedText: 'دُبٌّ', emoji: '🐻', category: 'animals', stage: 'A' },
    { id: 'bicycle', displayText: 'دراجة', vocalizedText: 'دَرَّاجَةٌ', emoji: '🚲', category: 'transport', stage: 'A' },
    { id: 'dolphin', displayText: 'دلفين', vocalizedText: 'دُلْفِينٌ', emoji: '🐬', category: 'animals', stage: 'B' },
    { id: 'corn', displayText: 'ذرة', vocalizedText: 'ذُرَةٌ', emoji: '🌽', category: 'food', stage: 'A' },
    { id: 'wolf', displayText: 'ذئب', vocalizedText: 'ذِئْبٌ', emoji: '🐺', category: 'animals', stage: 'C' },
    { id: 'fly', displayText: 'ذبابة', vocalizedText: 'ذُبَابَةٌ', emoji: '🪰', category: 'animals', stage: 'B' },
    { id: 'feather', displayText: 'ريشة', vocalizedText: 'رِيشَةٌ', emoji: '🪶', category: 'nature', stage: 'A' },
    { id: 'robot', displayText: 'روبوت', vocalizedText: 'رُوبُوتٌ', emoji: '🤖', category: 'objects', stage: 'B' },
    { id: 'radio', displayText: 'راديو', vocalizedText: 'رَادْيُو', emoji: '📻', category: 'objects', stage: 'B' },
    { id: 'olive', displayText: 'زيتون', vocalizedText: 'زَيْتُونٌ', emoji: '🫒', category: 'food', stage: 'B' },
    { id: 'giraffe', displayText: 'زرافة', vocalizedText: 'زَرَافَةٌ', emoji: '🦒', category: 'animals', stage: 'A' },
    { id: 'flower', displayText: 'زهرة', vocalizedText: 'زَهْرَةٌ', emoji: '🌸', category: 'nature', stage: 'A' },
    { id: 'butter', displayText: 'زبدة', vocalizedText: 'زُبْدَةٌ', emoji: '🧈', category: 'food', stage: 'B' },
    { id: 'fish', displayText: 'سمكة', vocalizedText: 'سَمَكَةٌ', emoji: '🐟', category: 'animals', stage: 'A' },
    { id: 'clock', displayText: 'ساعة', vocalizedText: 'سَاعَةٌ', emoji: '⌚', category: 'objects', stage: 'A' },
    { id: 'ship', displayText: 'سفينة', vocalizedText: 'سَفِينَةٌ', emoji: '🚢', category: 'transport', stage: 'B' },
    { id: 'turtle', displayText: 'سلحفاة', vocalizedText: 'سُلَحْفَاةٌ', emoji: '🐢', category: 'animals', stage: 'B' },
    { id: 'sun', displayText: 'شمس', vocalizedText: 'شَمْسٌ', emoji: '☀️', category: 'nature', stage: 'A' },
    { id: 'tree', displayText: 'شجرة', vocalizedText: 'شَجَرَةٌ', emoji: '🌳', category: 'nature', stage: 'A' },
    { id: 'tea', displayText: 'شاي', vocalizedText: 'شَايٌ', emoji: '🍵', category: 'food', stage: 'B' },
    { id: 'candle', displayText: 'شمعة', vocalizedText: 'شَمْعَةٌ', emoji: '🕯️', category: 'objects', stage: 'B' },
    { id: 'falcon', displayText: 'صقر', vocalizedText: 'صَقْرٌ', emoji: '🦅', category: 'animals', stage: 'B', imageRecommendation: { type: 'illustration', description: 'صقر واضح المعالم بأجنحة مدببة، وليس نسرًا.' } },
    { id: 'box', displayText: 'صندوق', vocalizedText: 'صُنْدُوقٌ', emoji: '📦', category: 'objects', stage: 'A' },
    { id: 'soap', displayText: 'صابون', vocalizedText: 'صَابُونٌ', emoji: '🧼', category: 'objects', stage: 'A' },
    { id: 'rocket', displayText: 'صاروخ', vocalizedText: 'صَارُوخٌ', emoji: '🚀', category: 'transport', stage: 'B' },
    { id: 'frog', displayText: 'ضفدع', vocalizedText: 'ضِفْدَعٌ', emoji: '🐸', category: 'animals', stage: 'B' },
    { id: 'tooth', displayText: 'ضرس', vocalizedText: 'ضِرْسٌ', emoji: '🦷', category: 'body', stage: 'B' },
    { id: 'fog', displayText: 'ضباب', vocalizedText: 'ضَبَابٌ', emoji: '🌫️', category: 'nature', stage: 'B' },
    { id: 'airplane', displayText: 'طائرة', vocalizedText: 'طَائِرَةٌ', emoji: '✈️', category: 'transport', stage: 'B' },
    { id: 'drum', displayText: 'طبل', vocalizedText: 'طَبْلٌ', emoji: '🥁', category: 'objects', stage: 'A' },
    { id: 'tomato', displayText: 'طماطم', vocalizedText: 'طَمَاطِمُ', emoji: '🍅', category: 'food', stage: 'B' },
    { id: 'peacock', displayText: 'طاووس', vocalizedText: 'طَاوُوسٌ', emoji: '🦚', category: 'animals', stage: 'B' },
    { id: 'gazelle', displayText: 'ظبي', vocalizedText: 'ظَبْيٌ', emoji: '🦌', category: 'animals', stage: 'B' },
    { id: 'envelope', displayText: 'ظرف', vocalizedText: 'ظَرْفٌ', emoji: '✉️', category: 'objects', stage: 'B' },
    { id: 'fingernail', displayText: 'ظفر', vocalizedText: 'ظُفْرٌ', emoji: '💅', category: 'body', stage: 'B' },
    { id: 'grapes', displayText: 'عنب', vocalizedText: 'عِنَبٌ', emoji: '🍇', category: 'food', stage: 'A' },
    { id: 'bird', displayText: 'عصفور', vocalizedText: 'عُصْفُورٌ', emoji: '🐦', category: 'animals', stage: 'A' },
    { id: 'honey', displayText: 'عسل', vocalizedText: 'عَسَلٌ', emoji: '🍯', category: 'food', stage: 'A' },
    { id: 'scorpion', displayText: 'عقرب', vocalizedText: 'عَقْرَبٌ', emoji: '🦂', category: 'animals', stage: 'B' },
    { id: 'cloud', displayText: 'غيمة', vocalizedText: 'غَيْمَةٌ', emoji: '☁️', category: 'nature', stage: 'A' },
    { id: 'washing-machine', displayText: 'غسالة', vocalizedText: 'غَسَّالَةٌ', emoji: '🧺', category: 'objects', stage: 'B', imageRecommendation: { type: 'illustration', description: 'غسالة ملابس بباب دائري ولوحة تحكم، وليست سلة غسيل.' } },
    { id: 'pepper', displayText: 'فلفل', vocalizedText: 'فُلْفُلٌ', emoji: '🫑', category: 'food', stage: 'B' },
    { id: 'butterfly', displayText: 'فراشة', vocalizedText: 'فَرَاشَةٌ', emoji: '🦋', category: 'animals', stage: 'A' },
    { id: 'elephant', displayText: 'فيل', vocalizedText: 'فِيلٌ', emoji: '🐘', category: 'animals', stage: 'A' },
    { id: 'dress', displayText: 'فستان', vocalizedText: 'فُسْتَانٌ', emoji: '👗', category: 'clothing', stage: 'A' },
    { id: 'moon', displayText: 'قمر', vocalizedText: 'قَمَرٌ', emoji: '🌙', category: 'nature', stage: 'A' },
    { id: 'pen', displayText: 'قلم', vocalizedText: 'قَلَمٌ', emoji: '✏️', category: 'objects', stage: 'A' },
    { id: 'hat', displayText: 'قبعة', vocalizedText: 'قُبَّعَةٌ', emoji: '🧢', category: 'clothing', stage: 'A' },
    { id: 'cat', displayText: 'قطة', vocalizedText: 'قِطَّةٌ', emoji: '🐱', category: 'animals', stage: 'A' },
    { id: 'book', displayText: 'كتاب', vocalizedText: 'كِتَابٌ', emoji: '📚', category: 'objects', stage: 'A', imageRecommendation: { type: 'illustration', description: 'كتاب واحد بغلاف وصفحات ظاهرة، وليس مجموعة كتب.' } },
    { id: 'chair', displayText: 'كرسي', vocalizedText: 'كُرْسِيٌّ', emoji: '🪑', category: 'objects', stage: 'A' },
    { id: 'cake', displayText: 'كعكة', vocalizedText: 'كَعْكَةٌ', emoji: '🍰', category: 'food', stage: 'A' },
    { id: 'ball', displayText: 'كرة', vocalizedText: 'كُرَةٌ', emoji: '⚽', category: 'objects', stage: 'A' },
    { id: 'lemon', displayText: 'ليمون', vocalizedText: 'لَيْمُونٌ', emoji: '🍋', category: 'food', stage: 'A' },
    { id: 'toy', displayText: 'لعبة', vocalizedText: 'لُعْبَةٌ', emoji: '🧸', category: 'objects', stage: 'A' },
    { id: 'tongue', displayText: 'لسان', vocalizedText: 'لِسَانٌ', emoji: '👅', category: 'body', stage: 'B' },
    { id: 'banana', displayText: 'موز', vocalizedText: 'مَوْزٌ', emoji: '🍌', category: 'food', stage: 'A' },
    { id: 'house', displayText: 'منزل', vocalizedText: 'مَنْزِلٌ', emoji: '🏠', category: 'objects', stage: 'A' },
    { id: 'key', displayText: 'مفتاح', vocalizedText: 'مِفْتَاحٌ', emoji: '🔑', category: 'objects', stage: 'A' },
    { id: 'rain', displayText: 'مطر', vocalizedText: 'مَطَرٌ', emoji: '🌧️', category: 'nature', stage: 'A' },
    { id: 'star', displayText: 'نجمة', vocalizedText: 'نَجْمَةٌ', emoji: '⭐', category: 'nature', stage: 'A' },
    { id: 'tiger', displayText: 'نمر', vocalizedText: 'نَمِرٌ', emoji: '🐅', category: 'animals', stage: 'A' },
    { id: 'bee', displayText: 'نحلة', vocalizedText: 'نَحْلَةٌ', emoji: '🐝', category: 'animals', stage: 'A' },
    { id: 'glasses', displayText: 'نظارة', vocalizedText: 'نَظَّارَةٌ', emoji: '👓', category: 'objects', stage: 'B' },
    { id: 'gift', displayText: 'هدية', vocalizedText: 'هَدِيَّةٌ', emoji: '🎁', category: 'objects', stage: 'A' },
    { id: 'phone', displayText: 'هاتف', vocalizedText: 'هَاتِفٌ', emoji: '📱', category: 'objects', stage: 'A' },
    { id: 'helicopter', displayText: 'هليكوبتر', vocalizedText: 'هِلِيكُوبْتَرٌ', emoji: '🚁', category: 'transport', stage: 'C' },
    { id: 'rose', displayText: 'وردة', vocalizedText: 'وَرْدَةٌ', emoji: '🌹', category: 'nature', stage: 'A' },
    { id: 'paper', displayText: 'ورق', vocalizedText: 'وَرَقٌ', emoji: '📄', category: 'objects', stage: 'A' },
    { id: 'face', displayText: 'وجه', vocalizedText: 'وَجْهٌ', emoji: '😊', category: 'body', stage: 'A' },
    { id: 'scarf', displayText: 'وشاح', vocalizedText: 'وِشَاحٌ', emoji: '🧣', category: 'clothing', stage: 'B' },
    { id: 'hand', displayText: 'يد', vocalizedText: 'يَدٌ', emoji: '✋', category: 'body', stage: 'A' },
    { id: 'yacht', displayText: 'يخت', vocalizedText: 'يَخْتٌ', emoji: '🛥️', category: 'transport', stage: 'B' },
    { id: 'dove', displayText: 'يمامة', vocalizedText: 'يَمَامَةٌ', emoji: '🕊️', category: 'animals', stage: 'B' },
    { id: 'adam', displayText: 'آدم', vocalizedText: 'آدَمُ', emoji: '👦', category: 'people', stage: 'B', imageRecommendation: { type: 'illustration', description: 'طفل مع بطاقة تحمل اسمه آدم بوضوح.' } },
    { id: 'father', displayText: 'أب', vocalizedText: 'أَبٌ', emoji: '👨', category: 'people', stage: 'A', imageRecommendation: { type: 'illustration', description: 'أب مع طفل في مشهد يوضح علاقة الأبوة.' } },
    { id: 'mother', displayText: 'أم', vocalizedText: 'أُمٌّ', emoji: '👩', category: 'people', stage: 'A', imageRecommendation: { type: 'illustration', description: 'أم مع طفل في مشهد يوضح علاقة الأمومة.' } },
    { id: 'name', displayText: 'اسم', vocalizedText: 'اِسْمٌ', emoji: '📛', category: 'concepts', stage: 'B', imageRecommendation: { type: 'illustration', description: 'بطاقة اسم تحمل اسمًا عربيًا واضحًا.' } },
    { id: 'one', displayText: 'واحد', vocalizedText: 'وَاحِدٌ', emoji: '1️⃣', category: 'numbers', stage: 'A' },
    { id: 'two', displayText: 'اثنان', vocalizedText: 'اِثْنَانِ', emoji: '2️⃣', category: 'numbers', stage: 'A' },
    { id: 'three', displayText: 'ثلاثة', vocalizedText: 'ثَلَاثَةٌ', emoji: '3️⃣', category: 'numbers', stage: 'A' },
    { id: 'four', displayText: 'أربعة', vocalizedText: 'أَرْبَعَةٌ', emoji: '4️⃣', category: 'numbers', stage: 'A' },
    { id: 'five', displayText: 'خمسة', vocalizedText: 'خَمْسَةٌ', emoji: '5️⃣', category: 'numbers', stage: 'A' },
    { id: 'six', displayText: 'ستة', vocalizedText: 'سِتَّةٌ', emoji: '6️⃣', category: 'numbers', stage: 'B' },
    { id: 'seven', displayText: 'سبعة', vocalizedText: 'سَبْعَةٌ', emoji: '7️⃣', category: 'numbers', stage: 'B' },
    { id: 'eight', displayText: 'ثمانية', vocalizedText: 'ثَمَانِيَةٌ', emoji: '8️⃣', category: 'numbers', stage: 'B' },
    { id: 'nine', displayText: 'تسعة', vocalizedText: 'تِسْعَةٌ', emoji: '9️⃣', category: 'numbers', stage: 'B' },
    { id: 'ten', displayText: 'عشرة', vocalizedText: 'عَشَرَةٌ', emoji: '🔟', category: 'numbers', stage: 'B' },
    { id: 'red', displayText: 'أحمر', vocalizedText: 'أَحْمَرُ', emoji: '🔴', category: 'colors', stage: 'A' },
    { id: 'blue', displayText: 'أزرق', vocalizedText: 'أَزْرَقُ', emoji: '🔵', category: 'colors', stage: 'A' },
    { id: 'green', displayText: 'أخضر', vocalizedText: 'أَخْضَرُ', emoji: '🟢', category: 'colors', stage: 'A' },
    { id: 'yellow', displayText: 'أصفر', vocalizedText: 'أَصْفَرُ', emoji: '🟡', category: 'colors', stage: 'A' },
    { id: 'orange-color', displayText: 'برتقالي', vocalizedText: 'بُرْتُقَالِيٌّ', emoji: '🟠', category: 'colors', stage: 'B' },
    { id: 'purple', displayText: 'بنفسجي', vocalizedText: 'بَنَفْسَجِيٌّ', emoji: '🟣', category: 'colors', stage: 'B' },
    { id: 'pink', displayText: 'وردي', vocalizedText: 'وَرْدِيٌّ', emoji: '🌸', category: 'colors', stage: 'B', imageRecommendation: { type: 'color-swatch', description: 'عينة لون وردي سادة دون زهرة أو جسم آخر.' } },
    { id: 'brown', displayText: 'بني', vocalizedText: 'بُنِّيٌّ', emoji: '🤎', category: 'colors', stage: 'B' },
    { id: 'black', displayText: 'أسود', vocalizedText: 'أَسْوَدُ', emoji: '⚫', category: 'colors', stage: 'A' },
    { id: 'pearl', displayText: 'لؤلؤ', vocalizedText: 'لُؤْلُؤٌ', emoji: '🦪', category: 'nature', stage: 'C', imageRecommendation: { type: 'illustration', description: 'عدة حبات لؤلؤ بيضاء مع بطاقة مكتوب عليها لؤلؤ، وليست محارة وحدها.' } }
  ];
  const alphabet = [
    { letter: 'ا', name: 'ألف', wordId: 'lion' }, { letter: 'ب', name: 'باء', wordId: 'duck' },
    { letter: 'ت', name: 'تاء', wordId: 'apple' }, { letter: 'ث', name: 'ثاء', wordId: 'fox' },
    { letter: 'ج', name: 'جيم', wordId: 'camel' }, { letter: 'ح', name: 'حاء', wordId: 'whale' },
    { letter: 'خ', name: 'خاء', wordId: 'bread' }, { letter: 'د', name: 'دال', wordId: 'chicken' },
    { letter: 'ذ', name: 'ذال', wordId: 'corn' }, { letter: 'ر', name: 'راء', wordId: 'feather' },
    { letter: 'ز', name: 'زاي', wordId: 'giraffe' }, { letter: 'س', name: 'سين', wordId: 'fish' },
    { letter: 'ش', name: 'شين', wordId: 'sun' }, { letter: 'ص', name: 'صاد', wordId: 'falcon' },
    { letter: 'ض', name: 'ضاد', wordId: 'frog' }, { letter: 'ط', name: 'طاء', wordId: 'airplane' },
    { letter: 'ظ', name: 'ظاء', wordId: 'gazelle' }, { letter: 'ع', name: 'عين', wordId: 'grapes' },
    { letter: 'غ', name: 'غين', wordId: 'cloud' }, { letter: 'ف', name: 'فاء', wordId: 'butterfly' },
    { letter: 'ق', name: 'قاف', wordId: 'moon' }, { letter: 'ك', name: 'كاف', wordId: 'book' },
    { letter: 'ل', name: 'لام', wordId: 'lemon' }, { letter: 'م', name: 'ميم', wordId: 'banana' },
    { letter: 'ن', name: 'نون', wordId: 'star' }, { letter: 'ه', name: 'هاء', wordId: 'gift' },
    { letter: 'و', name: 'واو', wordId: 'rose' }, { letter: 'ي', name: 'ياء', wordId: 'hand' }
  ];
  const pirateWordIds = [
    'lion', 'rabbit', 'jug', 'rice', 'pear', 'princess', 'duck', 'door', 'watermelon',
    'orange-fruit', 'biscuit', 'apple', 'crown', 'television', 'crocodile', 'robe',
    'fox', 'snow', 'snake', 'camel', 'carrot', 'bell', 'cheese', 'whale', 'milk',
    'horse', 'bag', 'bread', 'sheep', 'cucumber', 'ring', 'chicken', 'bear',
    'bicycle', 'dolphin', 'corn', 'wolf', 'fly', 'feather', 'robot', 'radio',
    'olive', 'giraffe', 'flower', 'butter', 'fish', 'clock', 'ship', 'turtle',
    'sun', 'tree', 'tea', 'candle', 'falcon', 'box', 'soap', 'rocket', 'frog',
    'tooth', 'fog', 'airplane', 'drum', 'tomato', 'peacock', 'gazelle', 'envelope',
    'fingernail', 'grapes', 'bird', 'honey', 'scorpion', 'cloud', 'washing-machine',
    'pepper', 'butterfly', 'elephant', 'dress', 'moon', 'pen', 'hat', 'cat',
    'book', 'chair', 'cake', 'ball', 'lemon', 'toy', 'tongue', 'banana', 'house',
    'key', 'rain', 'star', 'tiger', 'bee', 'glasses', 'gift', 'phone', 'helicopter',
    'rose', 'paper', 'face', 'scarf', 'hand', 'yacht', 'dove', 'adam', 'pearl'
  ];
  const wordTrainIds = ['father', 'mother', 'door', 'pen', 'book'];
  const alifPictureIds = ['lion', 'jug', 'adam', 'name'];
  const numberWordIds = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const colorWords = [
    { wordId: 'red', hex: '#e5484d' }, { wordId: 'blue', hex: '#2f7fe0' },
    { wordId: 'green', hex: '#32a875' }, { wordId: 'yellow', hex: '#ffd23f' },
    { wordId: 'orange-color', hex: '#ff9a3c' }, { wordId: 'purple', hex: '#8e5cd9' },
    { wordId: 'pink', hex: '#ff8fc0' }, { wordId: 'brown', hex: '#8a5a35' },
    { wordId: 'black', hex: '#222' }
  ];
  const riddles = [
    { wordId: 'lion', text: 'أَنَا حَيَوَانٌ لِي لِبْدَةٌ، وَصَوْتِي زَئِيرٌ. مَنْ أَنَا؟' },
    { wordId: 'apple', text: 'أَنَا فَاكِهَةٌ تَنْبُتُ عَلَى شَجَرَةٍ، لِي قِشْرَةٌ رَقِيقَةٌ وَلُبٌّ مُقَرْمِشٌ وَبُذُورٌ فِي دَاخِلِي. مَنْ أَنَا؟' },
    { wordId: 'book', text: 'لِي غِلَافٌ وَصَفَحَاتٌ نَقْرَأُ فِيهَا قِصَّةً. مَنْ أَنَا؟' },
    { wordId: 'whale', text: 'أَنَا حَيَوَانٌ ضَخْمٌ أَعِيشُ فِي الْبَحْرِ، وَأَصْعَدُ لِأَتَنَفَّسَ الْهَوَاءَ. مَنْ أَنَا؟' },
    { wordId: 'butterfly', text: 'أَنَا حَشَرَةٌ لِي أَجْنِحَةٌ مُلَوَّنَةٌ، وَأَطِيرُ قُرْبَ الزُّهُورِ. مَنْ أَنَا؟' },
    { wordId: 'sun', text: 'أَظْهَرُ فِي السَّمَاءِ نَهَارًا، وَأَمْنَحُ الْأَرْضَ ضَوْءًا وَدِفْئًا. مَنْ أَنَا؟' },
    { wordId: 'camel', text: 'أَنَا حَيَوَانٌ لِي سَنَامٌ، وَأَسْتَطِيعُ الْعَيْشَ فِي الصَّحْرَاءِ. مَنْ أَنَا؟' },
    { wordId: 'banana', text: 'أَنَا فَاكِهَةٌ طَوِيلَةٌ، غَالِبًا مَا أَكُونُ صَفْرَاءَ، وَتُزَالُ قِشْرَتِي قَبْلَ أَكْلِي. مَنْ أَنَا؟' }
  ];
  const pronunciationForms = {
    lion: ['ʔa.sad', 'wa.ʔa.sa.dun'],
    rabbit: ['ʔar.nab', 'wa.ʔar.na.bun'],
    jug: ['ʔib.riːq', 'wa.ʔib.riː.qun'],
    rice: ['ʔa.ruzz', 'wa.ʔa.ruz.zun'],
    pear: ['ʔid͡ʒ.d͡ʒaː.sˤah', 'wa.ʔid͡ʒ.d͡ʒaː.sˤa.tun'],
    princess: ['ʔa.miː.rah', 'wa.ʔa.miː.ra.tun'],
    duck: ['batˤ.tˤah', 'wa.batˤ.tˤa.tun'],
    door: ['baːb', 'wa.baː.bun'],
    watermelon: ['bitˤ.tˤiːx', 'wa.bitˤ.tˤiː.xun'],
    'orange-fruit': ['bur.tu.qaːl', 'wa.bur.tu.qaː.lun'],
    biscuit: ['bis.ka.wiːt', 'wa.bis.ka.wiː.tun'],
    apple: ['tuf.faː.ħah', 'wa.tuf.faː.ħa.tun'],
    crown: ['taːd͡ʒ', 'wa.taː.d͡ʒun'],
    television: ['til.faːz', 'wa.til.faː.zun'],
    crocodile: ['tim.saːħ', 'wa.tim.saː.ħun'],
    robe: ['θawb', 'wa.θaw.bun'],
    fox: ['θaʕ.lab', 'wa.θaʕ.la.bun'],
    snow: ['θald͡ʒ', 'wa.θal.d͡ʒun'],
    snake: ['θuʕ.baːn', 'wa.θuʕ.baː.nun'],
    camel: ['d͡ʒa.mal', 'wa.d͡ʒa.ma.lun'],
    carrot: ['d͡ʒa.zar', 'wa.d͡ʒa.za.run'],
    bell: ['d͡ʒa.ras', 'wa.d͡ʒa.ra.sun'],
    cheese: ['d͡ʒubn', 'wa.d͡ʒub.nun'],
    whale: ['ħuːt', 'wa.ħuː.tun'],
    milk: ['ħa.liːb', 'wa.ħa.liː.bun'],
    horse: ['ħi.sˤaːn', 'wa.ħi.sˤaː.nun'],
    bag: ['ħa.qiː.bah', 'wa.ħa.qiː.ba.tun'],
    bread: ['xubz', 'wa.xub.zun'],
    sheep: ['xa.ruːf', 'wa.xa.ruː.fun'],
    cucumber: ['xi.jaːr', 'wa.xi.jaː.run'],
    ring: ['xaː.tam', 'wa.xaː.ta.mun'],
    chicken: ['da.d͡ʒaː.d͡ʒah', 'wa.da.d͡ʒaː.d͡ʒa.tun'],
    bear: ['dubb', 'wa.dub.bun'],
    bicycle: ['dar.raː.d͡ʒah', 'wa.dar.raː.d͡ʒa.tun'],
    dolphin: ['dul.fiːn', 'wa.dul.fiː.nun'],
    corn: ['ðu.rah', 'wa.ðu.ra.tun'],
    wolf: ['ðiʔb', 'wa.ðiʔ.bun'],
    fly: ['ðu.baː.bah', 'wa.ðu.baː.ba.tun'],
    feather: ['riː.ʃah', 'wa.riː.ʃa.tun'],
    robot: ['ruː.buːt', 'wa.ruː.buː.tun'],
    radio: ['raːd.juː', 'wa.raːd.juː'],
    olive: ['zaj.tuːn', 'wa.zaj.tuː.nun'],
    giraffe: ['za.raː.fah', 'wa.za.raː.fa.tun'],
    flower: ['zah.rah', 'wa.zah.ra.tun'],
    butter: ['zub.dah', 'wa.zub.da.tun'],
    fish: ['sa.ma.kah', 'wa.sa.ma.ka.tun'],
    clock: ['saː.ʕah', 'wa.saː.ʕa.tun'],
    ship: ['sa.fiː.nah', 'wa.sa.fiː.na.tun'],
    turtle: ['su.laħ.faːh', 'wa.su.laħ.faː.tun'],
    sun: ['ʃams', 'wa.ʃam.sun'],
    tree: ['ʃa.d͡ʒa.rah', 'wa.ʃa.d͡ʒa.ra.tun'],
    tea: ['ʃaːj', 'wa.ʃaː.jun'],
    candle: ['ʃam.ʕah', 'wa.ʃam.ʕa.tun'],
    falcon: ['sˤaqr', 'wa.sˤaq.run'],
    box: ['sˤun.duːq', 'wa.sˤun.duː.qun'],
    soap: ['sˤaː.buːn', 'wa.sˤaː.buː.nun'],
    rocket: ['sˤaː.ruːx', 'wa.sˤaː.ruː.xun'],
    frog: ['dˤif.daʕ', 'wa.dˤif.da.ʕun'],
    tooth: ['dˤirs', 'wa.dˤir.sun'],
    fog: ['dˤa.baːb', 'wa.dˤa.baː.bun'],
    airplane: ['tˤaː.ʔi.rah', 'wa.tˤaː.ʔi.ra.tun'],
    drum: ['tˤabl', 'wa.tˤab.lun'],
    tomato: ['tˤa.maː.tˤim', 'wa.tˤa.maː.tˤi.mu'],
    peacock: ['tˤaː.wuːs', 'wa.tˤaː.wuː.sun'],
    gazelle: ['ðˤabj', 'wa.ðˤab.jun'],
    envelope: ['ðˤarf', 'wa.ðˤar.fun'],
    fingernail: ['ðˤufr', 'wa.ðˤuf.run'],
    grapes: ['ʕi.nab', 'wa.ʕi.na.bun'],
    bird: ['ʕusˤ.fuːr', 'wa.ʕusˤ.fuː.run'],
    honey: ['ʕa.sal', 'wa.ʕa.sa.lun'],
    scorpion: ['ʕaq.rab', 'wa.ʕaq.ra.bun'],
    cloud: ['ɣaj.mah', 'wa.ɣaj.ma.tun'],
    'washing-machine': ['ɣas.saː.lah', 'wa.ɣas.saː.la.tun'],
    pepper: ['ful.ful', 'wa.ful.fu.lun'],
    butterfly: ['fa.raː.ʃah', 'wa.fa.raː.ʃa.tun'],
    elephant: ['fiːl', 'wa.fiː.lun'],
    dress: ['fus.taːn', 'wa.fus.taː.nun'],
    moon: ['qa.mar', 'wa.qa.ma.run'],
    pen: ['qa.lam', 'wa.qa.la.mun'],
    hat: ['qub.ba.ʕah', 'wa.qub.ba.ʕa.tun'],
    cat: ['qitˤ.tˤah', 'wa.qitˤ.tˤa.tun'],
    book: ['ki.taːb', 'wa.ki.taː.bun'],
    chair: ['kur.sijj', 'wa.kur.sij.jun'],
    cake: ['kaʕ.kah', 'wa.kaʕ.ka.tun'],
    ball: ['ku.rah', 'wa.ku.ra.tun'],
    lemon: ['laj.muːn', 'wa.laj.muː.nun'],
    toy: ['luʕ.bah', 'wa.luʕ.ba.tun'],
    tongue: ['li.saːn', 'wa.li.saː.nun'],
    banana: ['mawz', 'wa.maw.zun'],
    house: ['man.zil', 'wa.man.zi.lun'],
    key: ['mif.taːħ', 'wa.mif.taː.ħun'],
    rain: ['ma.tˤar', 'wa.ma.tˤa.run'],
    star: ['nad͡ʒ.mah', 'wa.nad͡ʒ.ma.tun'],
    tiger: ['na.mir', 'wa.na.mi.run'],
    bee: ['naħ.lah', 'wa.naħ.la.tun'],
    glasses: ['naðˤ.ðˤaː.rah', 'wa.naðˤ.ðˤaː.ra.tun'],
    gift: ['ha.dij.jah', 'wa.ha.dij.ja.tun'],
    phone: ['haː.tif', 'wa.haː.ti.fun'],
    helicopter: ['hi.liː.kuːb.tar', 'wa.hi.liː.kuːb.ta.run'],
    rose: ['war.dah', 'wa.war.da.tun'],
    paper: ['wa.raq', 'wa.wa.ra.qun'],
    face: ['wad͡ʒh', 'wa.wad͡ʒ.hun'],
    scarf: ['wi.ʃaːħ', 'wa.wi.ʃaː.ħun'],
    hand: ['jad', 'wa.ja.dun'],
    yacht: ['jaxt', 'wa.jax.tun'],
    dove: ['ja.maː.mah', 'wa.ja.maː.ma.tun'],
    adam: ['ʔaː.dam', 'wa.ʔaː.da.mu'],
    father: ['ʔab', 'wa.ʔa.bun'],
    mother: ['ʔumm', 'wa.ʔum.mun'],
    name: ['ʔism', 'was.mun'],
    one: ['waː.ħid', 'wa.waː.ħi.dun'],
    two: ['ʔiθ.naːn', 'waθ.naː.ni'],
    three: ['θa.laː.θah', 'wa.θa.laː.θa.tun'],
    four: ['ʔar.ba.ʕah', 'wa.ʔar.ba.ʕa.tun'],
    five: ['xam.sah', 'wa.xam.sa.tun'],
    six: ['sit.tah', 'wa.sit.ta.tun'],
    seven: ['sab.ʕah', 'wa.sab.ʕa.tun'],
    eight: ['θa.maː.ni.jah', 'wa.θa.maː.ni.ja.tun'],
    nine: ['tis.ʕah', 'wa.tis.ʕa.tun'],
    ten: ['ʕa.ʃa.rah', 'wa.ʕa.ʃa.ra.tun'],
    red: ['ʔaħ.mar', 'wa.ʔaħ.ma.ru'],
    blue: ['ʔaz.raq', 'wa.ʔaz.ra.qu'],
    green: ['ʔax.dˤar', 'wa.ʔax.dˤa.ru'],
    yellow: ['ʔasˤ.far', 'wa.ʔasˤ.fa.ru'],
    'orange-color': ['bur.tu.qaː.lijj', 'wa.bur.tu.qaː.lij.jun'],
    purple: ['ba.naf.sa.d͡ʒijj', 'wa.ba.naf.sa.d͡ʒij.jun'],
    pink: ['war.dijj', 'wa.war.dij.jun'],
    brown: ['bun.nijj', 'wa.bun.nij.jun'],
    black: ['ʔas.wad', 'wa.ʔas.wa.du'],
    pearl: ['luʔ.luʔ', 'wa.luʔ.lu.ʔun']
  };
  const categories = ['animals', 'food', 'people', 'objects', 'nature', 'body', 'transport', 'clothing', 'concepts', 'numbers', 'colors'];
  const objectives = ['word-recognition', 'exact-letter-matching', 'initial-letter-recognition', 'word-spelling', 'alif-family-recognition', 'ta-family-recognition', 'hamza-form-recognition', 'counting', 'color-recognition'];
  const endingSounds = { 'ً': 'an', 'ٌ': 'un', 'ٍ': 'in', 'َ': 'a', 'ُ': 'u', 'ِ': 'i' };
  const ipaConsonant = '(?:d͡ʒ|[bdfghjklmnpqrstvwxyzʔʕħθðʃɣʒ])(?:ˤ)?';
  const ipaSyllable = new RegExp(`^${ipaConsonant}[aiu]ː?(?:${ipaConsonant}){0,2}$`, 'u');

  function finalEnding(vocalizedForm) {
    const marks = (vocalizedForm.match(/[\u064B-\u0652]+$/u) || [''])[0];
    const vowels = [...marks].filter(mark => Object.prototype.hasOwnProperty.call(endingSounds, mark));
    requireValid(vowels.length <= 1, 'pronunciation model: conflicting final vowels');
    return vowels.length ? { mark: vowels[0], sound: endingSounds[vowels[0]] } : { mark: '', sound: '' };
  }

  function initialWaslVowel(vocalizedForm) {
    const match = vocalizedForm.match(/^ا([َُِ])/u);
    return match ? endingSounds[match[1]] : '';
  }

  function pronunciationNotes(displayText, vocalizedForm) {
    const notes = ['الوصل هنا بعد «وَ» /wa/؛ الواو السابقة ليست جزءًا من الكلمة.'];
    const ending = finalEnding(vocalizedForm);
    if ('ًٌٍ'.includes(ending.mark) && ending.mark) {
      notes.push(`التنوين المكتوب يُنطق /${ending.sound}/ في هذا الوصل، ويُحذف عند الوقف.`);
    } else if (ending.mark) {
      notes.push(`تُنطق الحركة الأخيرة المكتوبة /${ending.sound}/ في هذا الوصل، وتُحذف عند الوقف.`);
    } else {
      notes.push('لا تظهر حركة أخيرة مكتوبة في هذا اللفظ؛ يبقى الصوت الأخير عند الوقف والوصل.');
    }
    if (displayText.includes('ا')) notes.push('الألف في موضع المد بعد الفتحة تمثل /aː/؛ وتختلف همزة الوصل في أول الكلمة.');
    if (displayText.includes('أ') || displayText.includes('إ')) notes.push('همزة القطع /ʔ/ تُنطق عند الابتداء وبعد «وَ»؛ يختلف موضع الهمزة المكتوب.');
    if (displayText.includes('آ')) notes.push('آ: همزة قطع يتبعها المد /ʔaː/، وليست ألفًا مجردة.');
    if (displayText.includes('ؤ')) notes.push('ؤ: همزة على واو تمثل صوت الهمزة /ʔ/؛ الواو هنا كرسي للهمزة.');
    if (displayText.includes('ئ')) notes.push('ئ: همزة على نبرة تمثل صوت الهمزة /ʔ/؛ النبرة هنا كرسي للهمزة.');
    if (displayText.endsWith('ة')) notes.push('التاء المربوطة تُنطق /h/ في نموذج الوقف و/t/ في الوصل؛ وقد يختلف أداؤها عند الوقف في النطق الحديث.');
    if (initialWaslVowel(vocalizedForm)) notes.push('همزة الوصل تُنطق بالحركة المكتوبة عند الابتداء، وتسقط الهمزة وحركتها بعد «وَ»؛ يتصل الصامت التالي بمقطع الواو.');
    if (vocalizedForm.includes('ّ')) notes.push('الشدة تدل على صامت مضاعف؛ قد يتوزع بين مقطعين.');
    return notes;
  }

  function createPronunciationModel(seed, vocalizedForm) {
    const forms = pronunciationForms[seed.id];
    requireValid(Array.isArray(forms) && forms.length === 2 && forms.every(form => typeof form === 'string' && form.length > 0), `${seed.id}: pronunciation model missing`);
    return {
      vocalizedForm,
      pausePronunciation: `/${forms[0]}/`,
      connectedPronunciation: `/${forms[1]}/`,
      syllables: forms[0].split('.'),
      pronunciationNotes: pronunciationNotes(seed.displayText.normalize('NFC'), vocalizedForm)
    };
  }

  function createWord(seed) {
    const displayText = seed.displayText.normalize('NFC');
    const vocalizedText = seed.vocalizedText.normalize('NFC');
    const exactLetters = [...new Set([...policy.normalize(displayText)])];
    const containsHamza = /[ءأإآؤئ]/u.test(displayText);
    const containsTaMarbuta = displayText.includes('ة');
    const learningObjectives = seed.category === 'numbers' ? ['counting']
      : seed.category === 'colors' ? ['color-recognition'] : ['word-recognition', 'exact-letter-matching'];
    if (alphabet.some(entry => entry.wordId === seed.id) || alifPictureIds.includes(seed.id)) learningObjectives.push('initial-letter-recognition');
    if (wordTrainIds.includes(seed.id) || alphabet.some(entry => entry.wordId === seed.id && displayText.length <= 5)) learningObjectives.push('word-spelling');
    if (seed.category !== 'numbers' && seed.category !== 'colors') {
      if (exactLetters.some(letter => policy.alifForms.includes(letter))) learningObjectives.push('alif-family-recognition');
      if (containsTaMarbuta || exactLetters.includes('ت')) learningObjectives.push('ta-family-recognition');
      if (containsHamza) learningObjectives.push('hamza-form-recognition');
    }
    return {
      id: seed.id, displayText, vocalizedText,
      pronunciationText: seed.pronunciationText === undefined ? vocalizedText : seed.pronunciationText.normalize('NFC'),
      pronunciationModel: createPronunciationModel(seed, vocalizedText), emoji: seed.emoji,
      category: seed.category, stage: seed.stage, learningObjectives, exactLetters,
      containsHamza, containsTaMarbuta,
      imageStatus: seed.imageStatus === undefined ? (seed.imageRecommendation === undefined ? 'emoji-placeholder' : 'replacement-needed') : seed.imageStatus,
      reviewStatus: seed.reviewStatus === undefined ? 'pending' : seed.reviewStatus,
      ...(seed.imageRecommendation === undefined ? {} : { imageRecommendation: seed.imageRecommendation })
    };
  }

  function requireValid(condition, message) {
    if (!condition) throw new Error(`Invalid word dataset: ${message}`);
  }

  function validateImageRecommendation(word) {
    const image = word.imageRecommendation;
    if (image === undefined) {
      requireValid(word.imageStatus !== 'replacement-needed', `${word.id}: image recommendation required`);
      return;
    }
    requireValid(word.imageStatus !== 'emoji-placeholder' && image && typeof image === 'object' && !Array.isArray(image) &&
      ['illustration', 'color-swatch'].includes(image.type) && typeof image.description === 'string' && image.description.trim().length > 0 &&
      (image.type !== 'color-swatch' || word.category === 'colors'), `${word.id}: image recommendation`);
  }

  function validatePronunciationModel(word) {
    const model = word.pronunciationModel;
    requireValid(model && typeof model === 'object' && !Array.isArray(model), `${word.id}: pronunciation model`);
    requireValid(model.vocalizedForm === word.vocalizedText, `${word.id}: pronunciation vocalized form`);
    requireValid(Array.isArray(model.syllables) && model.syllables.length > 0 &&
      model.syllables.every(syllable => typeof syllable === 'string' && ipaSyllable.test(syllable) && /[aiu]/u.test(syllable)), `${word.id}: pronunciation syllables`);
    requireValid(model.pausePronunciation === `/${model.syllables.join('.')}/`, `${word.id}: pause pronunciation`);
    requireValid(typeof model.connectedPronunciation === 'string' && /^\/wa[^/]+\/$/u.test(model.connectedPronunciation), `${word.id}: connected pronunciation`);
    const connectedSyllables = model.connectedPronunciation.slice(1, -1).split('.');
    requireValid(connectedSyllables.every(syllable => ipaSyllable.test(syllable) && /[aiu]/u.test(syllable)), `${word.id}: connected pronunciation syllables`);

    let stem = model.syllables.join('');
    const wasl = initialWaslVowel(word.vocalizedText);
    requireValid(!word.displayText.startsWith('ا') || wasl, `${word.id}: pronunciation model requires an explicit initial wasl vowel`);
    if (wasl) {
      requireValid(stem.startsWith(`ʔ${wasl}`), `${word.id}: pause pronunciation for hamzat al-wasl`);
      stem = stem.slice(1 + wasl.length);
    }
    if (word.displayText.endsWith('ة')) {
      requireValid(stem.endsWith('h'), `${word.id}: pause pronunciation for ta marbuta`);
      stem = `${stem.slice(0, -1)}t`;
    }
    const ending = finalEnding(word.vocalizedText);
    if (ending.mark === 'ً' && !word.displayText.endsWith('ة')) {
      requireValid(stem.endsWith('aː'), `${word.id}: pause pronunciation for tanwin al-fath`);
      stem = stem.slice(0, -2);
    }
    requireValid(connectedSyllables.join('').slice(2) === stem + ending.sound, `${word.id}: connected pronunciation differs from pause or written ending`);
    const writtenHamzas = [...word.displayText].filter(letter => 'ءأإآؤئ'.includes(letter)).length;
    const spokenHamzas = [...model.syllables.join('')].filter(letter => letter === 'ʔ').length - (wasl ? 1 : 0);
    requireValid(spokenHamzas >= writtenHamzas, `${word.id}: pause pronunciation missing hamza`);
    if (word.displayText.includes('آ')) requireValid(model.syllables.join('').includes('ʔaː'), `${word.id}: pause pronunciation missing maddah`);

    requireValid(Array.isArray(model.pronunciationNotes) && model.pronunciationNotes.length > 0 &&
      model.pronunciationNotes.every(note => typeof note === 'string' && note.trim().length > 0), `${word.id}: pronunciation notes`);
    const requiredNotes = [
      [word.displayText.includes('ا'), 'الألف'],
      [/[أإ]/u.test(word.displayText), 'همزة القطع'],
      [word.displayText.includes('آ'), 'المد'],
      [word.displayText.includes('ؤ'), 'همزة على واو'],
      [word.displayText.includes('ئ'), 'همزة على نبرة'],
      [word.displayText.endsWith('ة'), 'التاء المربوطة'],
      [wasl, 'همزة الوصل'],
      [word.vocalizedText.includes('ّ'), 'الشدة']
    ];
    for (const [needed, label] of requiredNotes) {
      requireValid(!needed || model.pronunciationNotes.some(note => note.includes(label)), `${word.id}: pronunciation notes missing ${label}`);
    }
  }

  function validate(data) {
    requireValid(data && data.schemaVersion === 1 && Array.isArray(data.words) && data.words.length > 0, 'schema or words');
    const ids = new Set(), spellings = new Set();
    for (const word of data.words) {
      requireValid(word && typeof word === 'object', 'word record');
      for (const field of ['id', 'displayText', 'vocalizedText', 'pronunciationText', 'emoji', 'category', 'stage', 'imageStatus', 'reviewStatus']) {
        requireValid(typeof word[field] === 'string' && word[field].length > 0, `${word.id}: ${field}`);
      }
      requireValid(/^[a-z][a-z0-9-]*$/.test(word.id) && !ids.has(word.id), `${word.id}: duplicate or invalid id`);
      requireValid(word.displayText === word.displayText.normalize('NFC') && /^[\u0621-\u063A\u0641-\u064A]+$/u.test(word.displayText), `${word.id}: display spelling`);
      requireValid(!spellings.has(word.displayText), `${word.id}: duplicate spelling`);
      ids.add(word.id); spellings.add(word.displayText);
      for (const field of ['vocalizedText', 'pronunciationText']) {
        requireValid(word[field] === word[field].normalize('NFC') && /[\u064B-\u0652]/u.test(word[field]) && policy.normalize(word[field]) === word.displayText, `${word.id}: ${field} spelling`);
      }
      requireValid(categories.includes(word.category) && ['A', 'B', 'C'].includes(word.stage), `${word.id}: category or stage`);
      requireValid(['emoji-placeholder', 'replacement-needed', 'reviewed'].includes(word.imageStatus) && ['pending', 'approved', 'needs-correction'].includes(word.reviewStatus), `${word.id}: review status`);
      validateImageRecommendation(word);
      requireValid(Array.isArray(word.learningObjectives) && word.learningObjectives.length > 0 && new Set(word.learningObjectives).size === word.learningObjectives.length && word.learningObjectives.every(objective => objectives.includes(objective)), `${word.id}: learning objectives`);
      const letters = [...new Set([...policy.normalize(word.displayText)])];
      requireValid(Array.isArray(word.exactLetters) && JSON.stringify(word.exactLetters) === JSON.stringify(letters), `${word.id}: exact letters`);
      requireValid(word.containsHamza === /[ءأإآؤئ]/u.test(word.displayText) && word.containsTaMarbuta === word.displayText.includes('ة'), `${word.id}: letter flags`);
      validatePronunciationModel(word);
    }
    for (const key of ['pirateWordIds', 'wordTrainIds', 'alifPictureIds', 'numberWordIds']) {
      requireValid(Array.isArray(data[key]) && data[key].length > 0 && new Set(data[key]).size === data[key].length && data[key].every(id => ids.has(id)), `${key}: references`);
    }
    requireValid(data.words.some(word => word.exactLetters.includes('ؤ') &&
      word.learningObjectives.includes('hamza-form-recognition') && data.pirateWordIds.includes(word.id)),
    'hamza-on-waw coverage: a pirate word with a hamza-form objective is required');
    requireValid(Array.isArray(data.alphabet) && data.alphabet.length === 28 && data.alphabet.every(entry => entry && typeof entry.letter === 'string' && 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.includes(entry.letter)) && new Set(data.alphabet.map(entry => entry.letter)).size === 28 && new Set(data.alphabet.map(entry => entry.wordId)).size === 28, 'alphabet inventory');
    for (const entry of data.alphabet) {
      const word = data.words.find(word => word.id === entry.wordId);
      requireValid(word && typeof entry.name === 'string' && entry.name.length > 0 && [...entry.letter].length === 1, 'alphabet reference');
      requireValid(policy.matches(word.displayText, entry.letter, entry.letter === 'ا' ? 'family' : 'exact', 'start'), `${entry.wordId}: alphabet association`);
      requireValid(word.learningObjectives.includes('initial-letter-recognition'), `${entry.wordId}: initial-letter objective`);
    }
    requireValid(data.alifPictureIds.length === 4 && new Set(data.alifPictureIds.map(id => policy.normalize(data.words.find(word => word.id === id).displayText)[0])).size === 4 && data.alifPictureIds.every(id => policy.alifForms.includes(policy.normalize(data.words.find(word => word.id === id).displayText)[0])), 'alif picture coverage');
    requireValid(data.alifPictureIds.every(id => data.words.find(word => word.id === id).learningObjectives.includes('initial-letter-recognition')), 'alif picture initial-letter objective');
    requireValid(data.wordTrainIds.length === 5, 'word train coverage');
    requireValid(Array.isArray(data.colorWords) && data.colorWords.length > 0 && data.colorWords.every(entry => entry && typeof entry.wordId === 'string' && typeof entry.hex === 'string') && new Set(data.colorWords.map(entry => entry.wordId)).size === data.colorWords.length, 'color words');
    for (const entry of data.colorWords) {
      requireValid(ids.has(entry.wordId) && /^#[a-f0-9]{3}(?:[a-f0-9]{3})?$/i.test(entry.hex) && data.words.find(word => word.id === entry.wordId).category === 'colors', `${entry.wordId}: color reference`);
    }
    requireValid(data.numberWordIds.length === 10 && data.numberWordIds.every(id => data.words.find(word => word.id === id).category === 'numbers'), 'number coverage or category');
    requireValid(Array.isArray(data.riddles) && data.riddles.length > 0 && data.riddles.every(riddle => riddle && typeof riddle.wordId === 'string') && new Set(data.riddles.map(riddle => riddle.wordId)).size === data.riddles.length, 'riddles');
    for (const riddle of data.riddles) {
      requireValid(ids.has(riddle.wordId) && data.alphabet.some(entry => entry.wordId === riddle.wordId) && typeof riddle.text === 'string' && riddle.text.length > 0, 'riddle reference');
    }
  }

  requireValid(Object.keys(pronunciationForms).length === seeds.length && seeds.every(seed => Object.prototype.hasOwnProperty.call(pronunciationForms, seed.id)), 'pronunciation model inventory');
  const dataset = { schemaVersion: 1, words: seeds.map(createWord), alphabet, pirateWordIds, wordTrainIds, alifPictureIds, numberWordIds, colorWords, riddles };
  validate(dataset);
  for (const word of dataset.words) {
    if (word.imageRecommendation) Object.freeze(word.imageRecommendation);
    Object.freeze(word.pronunciationModel.syllables); Object.freeze(word.pronunciationModel.pronunciationNotes); Object.freeze(word.pronunciationModel);
    Object.freeze(word.learningObjectives); Object.freeze(word.exactLetters); Object.freeze(word);
  }
  for (const key of ['alphabet', 'colorWords', 'riddles']) dataset[key].forEach(Object.freeze);
  for (const value of Object.values(dataset)) if (Array.isArray(value)) Object.freeze(value);
  const byId = new Map(dataset.words.map(word => [word.id, word]));
  function get(id) {
    const word = byId.get(id);
    if (!word) throw new RangeError(`Unknown word id: ${id}`);
    return word;
  }
  return Object.freeze({ ...dataset, get, validate });
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ArabicWordData;
}
