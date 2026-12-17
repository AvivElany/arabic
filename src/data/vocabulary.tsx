export interface IWord {
    hebrew: string;
    taatik: string;
    arabic: string;
    english: string;
}

export interface IVocabularyCategory {
    category: string;
    /** first-contact words: shown under "חיוני בשטח" */
    essential?: boolean;
    words: IWord[];
}

export const vocabulary: IVocabularyCategory[] = [
    {category: "תכולת בית",
        words: [
            { hebrew: "בית", taatik: "בֵּית", arabic: "بيت", english: "house" },
            { hebrew: "דלת", taatik: "בַּאבּ", arabic: "باب", english: "door" },
            { hebrew: "כסף", taatik: "מַסַארִי", arabic: "مصاري", english: "money" },
            { hebrew: "מיטה", taatik: "תַחְת", arabic: "تخت", english: "bed" },
            { hebrew: "מזרון", taatik: "פַרְשֶה", arabic: "فرشة", english: "mattress" },
            { hebrew: "ארון", taatik: "חְזַאנֶה", arabic: "خزانة", english: "closet / wardrobe" },
            { hebrew: "שולחן", taatik: "טַאוְלֶה", arabic: "طاولة", english: "table" },
            { hebrew: "כיסא", taatik: "כֻּרְסִי", arabic: "كرسي", english: "chair" },
            { hebrew: "ספה", taatik: "כַּנַבֶּה", arabic: "كنبة", english: "sofa / couch" },
            { hebrew: "מנורה", taatik: "לַמְבָּה", arabic: "لمبة", english: "lamp / lightbulb" },
            { hebrew: "וילון", taatik: "בַּרְדֶּה", arabic: "بردة", english: "curtain" },
            { hebrew: "שטיח", taatik: "סַגַּ'אדֶה", arabic: "سجادة", english: "carpet" },
            { hebrew: "מקרר", taatik: "תַלַּאגֶ'ה", arabic: "تلاجة", english: "fridge" },
            { hebrew: "תנור", taatik: "פֻרְן", arabic: "فرن", english: "oven" },
            { hebrew: "כיריים", taatik: "עַ'אז", arabic: "غاز", english: "gas stove" },
            { hebrew: "מיקרוגל", taatik: "מַיְכְּרוֹוֵוִיף", arabic: "مايكروويف", english: "microwave" },
            { hebrew: "קומקום", taatik: "אִבְּרִיק", arabic: "إبريق", english: "kettle" },
            { hebrew: "טלוויזיה", taatik: "תַלְפֶזְיוֹן", arabic: "تلفزيون", english: "television" },
            { hebrew: "מחשב", taatik: "כּוֹמְפְּיוּטֵר", arabic: "كمبيوتر", english: "computer" },
            { hebrew: "מכונת כביסה", taatik: "עַ'ַסַּאלֶה", arabic: "غسالة", english: "washing machine" },
            { hebrew: "מראה", taatik: "מִרְיַאיֶה", arabic: "مراية", english: "mirror" },
            { hebrew: "שירותים", taatik: "חַמַּאם", arabic: "حمّام", english: "bathroom / toilet" },
            { hebrew: "כיור", taatik: "מַעְ'סַלֶה", arabic: "مغسلة", english: "sink" }
        ]
    },

    {category: "בגדים",
        words: [
            { hebrew: "בגד", taatik: "מַלַאבֶּס", arabic: "ملابس", english: "clothing" },
            { hebrew: "חולצה", taatik: "בּלוזה", arabic: "بلوزة", english: "shirt" },
            { hebrew: "חולצה", taatik: "קַמִיס", arabic: "قميص", english: "shirt" },
            { hebrew: "מכנסיים", taatik: "בַּנְטַלון", arabic: "بنطلون", english: "pants" },
            { hebrew: "מעיל", taatik: "גַ'אכֵּט", arabic: "جاكيت", english: "jacket / coat" },
            { hebrew: "מדי צבא", taatik: "לִבּאס עַסְכַּרִי", arabic: "لباس عسكري", english: "military uniform" },
            { hebrew: "מגפיים", taatik: "בּוּט", arabic: "بوط", english: "boots" },
            { hebrew: "כובע", taatik: "טַאקִיֶּה / כֻּבַּע", arabic: "طاقية / قبعة", english: "hat / cap" },
            { hebrew: "נעליים", taatik: "כַּנְַדרַה / שַרַאטִי", arabic: "كندرة / شَرَاطي", english: "shoes" },
            { hebrew: "גרביים", taatik: "כַלְסֵין", arabic: "كلسات", english: "socks" },
            { hebrew: "חולצה קצרה", taatik: "קַמִיס נֻסַסַיֶר", arabic: "قميص نصير", english: "T-shirt / short-sleeved shirt" },
            { hebrew: "חולצה ארוכה", taatik: "קַמִיס אִידֵין טְוִילַאת", arabic: "قميص إيدين طويلات", english: "long-sleeved shirt" },
            { hebrew: "תחתונים", taatik: "כַלְסוֹן", arabic: "كلسون", english: "underwear" },
            { hebrew: "חגורה", taatik: "חְזַאם", arabic: "حزام", english: "belt" },
            { hebrew: "משקפיים", taatik: "נַסַארַה", arabic: "نظارة", english: "glasses" },
            { hebrew: "צעיף", taatik: "לַפְחַה / שַאל", arabic: "لفة / شال", english: "scarf" }
        ]
    },

    {category: "מילות השאלה הבסיסיות", essential: true,
        words: [
            { hebrew: "מי?", taatik: "מִין?", arabic: "مين؟", english: "who?" },
            { hebrew: "מה?", taatik: "שׁוּ?", arabic: "شو؟", english: "what?" },
            { hebrew: "מתי?", taatik: "אֵימְתַא?", arabic: "إيمتى؟", english: "when?" },
            { hebrew: "למה?", taatik: "לֵישׁ?", arabic: "ليش؟", english: "why?" },
            { hebrew: "איפה?", taatik: "וֵין?", arabic: "وين؟", english: "where?" },
            { hebrew: "איך?", taatik: "כִּיף?", arabic: "كيف؟", english: "how?" },
        ]
    },

    {category: "מילים בסיסיות", essential: true,
        words: [
            { hebrew: "שלום", taatik: "סַלַאם", arabic: "سلام", english: "hello / peace" },
            { hebrew: "מה שלומך?", taatik: "כִּיף חַאלַכּ?", arabic: "كيف حالك؟", english: "how are you?" },
            { hebrew: "תודה", taatik: "שֻכְּרַן", arabic: "شكراً", english: "thank you" },
            { hebrew: "בבקשה", taatik: "תְפַדְ'ל", arabic: "تفضل", english: "please / go ahead" },
            { hebrew: "כן", taatik: "אַיְוַה", arabic: "ايوه", english: "yes" },
            { hebrew: "לא", taatik: "לַא", arabic: "لا", english: "no" },
            { hebrew: "עכשיו", taatik: "הַלַּא", arabic: "هلا", english: "now" },
            { hebrew: "מהר", taatik: "בִּסִרְעַה", arabic: "بسرعة", english: "quickly" },
            { hebrew: "שב", taatik: "אֻקְעֻד", arabic: "اقعد", english: "sit down" },
            { hebrew: "קום", taatik: "קֻום", arabic: "قوم", english: "stand up" },
            { hebrew: "תעמוד פה", taatik: "וַאקֵף הוֹן", arabic: "واقف هون", english: "stand here" },
            { hebrew: "הראה לי", taatik: "פַרְגִ'ינִי", arabic: "فرجيني", english: "show me" },
            { hebrew: "תעודת זהות", taatik: "הַוִיֶּה", arabic: "هوية", english: "ID card" },
            { hebrew: "אישור עבודה", taatik: "תַסְרִיח שֻעְ'ל", arabic: "تصريح شغل", english: "work permit" },
            { hebrew: "רישיון נהיגה", taatik: "רֻחְ'סַת סוַאקַה", arabic: "رخصة سواقة", english: "driver’s license" },
            { hebrew: "מותר / בסדר", taatik: "מַאשִי", arabic: "ماشي", english: "okay / allowed" },
            { hebrew: "אסור", taatik: "מַמְנוּע", arabic: "ممنوع", english: "forbidden" },
            { hebrew: "אני בסדר", taatik: "אַנַא מְנִיח", arabic: "أنا منيح", english: "I'm fine" },
            { hebrew: "לא הבנתי", taatik: "מִש פַאהֵם", arabic: "مش فاهم", english: "I didn’t understand" },
            { hebrew: "אתה מבין?", taatik: "פַאהֵם?", arabic: "فاهم؟", english: "do you understand?" }
        ]
    },

    {category: "נימוס והרגעה", essential: true,
        words: [
            { hebrew: "בוקר טוב", taatik: "צַבַּאח אִל-ח'ֵיר", arabic: "صباح الخير", english: "good morning" },
            { hebrew: "ערב טוב", taatik: "מַסַא אִל-ח'ֵיר", arabic: "مسا الخير", english: "good evening" },
            { hebrew: "להתראות", taatik: "מַע אִס-סַלַאמֶה", arabic: "مع السلامة", english: "goodbye" },
            { hebrew: "סליחה", taatik: "מַעְלֵש / עַפְוַן", arabic: "معلش / عفواً", english: "sorry / excuse me" },
            { hebrew: "אין בעיה", taatik: "מַא פִי מֻשְכִּלֶה", arabic: "ما في مشكلة", english: "no problem" },
            { hebrew: "תירגע", taatik: "רוּק / אִהְדַא", arabic: "روق / اهدا", english: "calm down" },
            { hebrew: "אל תפחד", taatik: "לַא תְח'ַאף", arabic: "لا تخاف", english: "don't be afraid" },
            { hebrew: "הכל בסדר", taatik: "כֻּל אִשִי תַמַאם", arabic: "كل إشي تمام", english: "everything is fine" },
            { hebrew: "רגע", taatik: "לַחְטַ'ה", arabic: "لحظة", english: "one moment" },
            { hebrew: "חכה", taatik: "אִסְתַנַּא", arabic: "استنى", english: "wait" },
            { hebrew: "אני לא מדבר ערבית טוב", taatik: "אַנַא מַא בַּחְכִּי עַרַבִּי מְנִיח", arabic: "أنا ما بحكي عربي منيح", english: "I don't speak Arabic well" },
            { hebrew: "דבר לאט", taatik: "אִחְכִּי שְוַי שְוַי", arabic: "احكي شوي شوي", english: "speak slowly" },
            { hebrew: "תחזור על זה", taatik: "עִיד כַּמַאן מַרַּה", arabic: "عيد كمان مرة", english: "say it again" },
            { hebrew: "מי מדבר עברית?", taatik: "מִין בִּיחְכִּי עִבְרִי?", arabic: "مين بيحكي عبري؟", english: "who speaks Hebrew?" },
            { hebrew: "מי מדבר אנגלית?", taatik: "מִין בִּיחְכִּי אִנְגְלִיזִי?", arabic: "مين بيحكي انجليزي؟", english: "who speaks English?" },
            { hebrew: "תתרגם לו", taatik: "תַרְגִ'ם-לוֹ", arabic: "ترجمله", english: "translate for him" }
        ]
    },

    {category: "פקודות בשטח", essential: true,
        words: [
            { hebrew: "עצור!", taatik: "וַקֵּף!", arabic: "وقّف!", english: "stop!" },
            { hebrew: "אל תזוז!", taatik: "לַא תִתְחַרַּכּ!", arabic: "لا تتحرك!", english: "don't move!" },
            { hebrew: "בוא לפה!", taatik: "תַעַאל לַהוֹן!", arabic: "تعال لهون!", english: "come here!" },
            { hebrew: "לך אחורה!", taatik: "אִרְגַ'ע לַוַרַא!", arabic: "ارجع لورا!", english: "go back!" },
            { hebrew: "תתרחק!", taatik: "אִבְּעַד!", arabic: "ابعد!", english: "move away!" },
            { hebrew: "הרם ידיים!", taatik: "אִרְפַע אִידֵיכּ!", arabic: "ارفع ايديك!", english: "hands up!" },
            { hebrew: "הורד ידיים", taatik: "נַזֵּל אִידֵיכּ", arabic: "نزّل ايديك", english: "lower your hands" },
            { hebrew: "שכב על הרצפה!", taatik: "נַאם עַל-אַרְד'!", arabic: "نام عالأرض!", english: "lie on the ground!" },
            { hebrew: "כרע על הברכיים!", taatik: "אִרְכַּע!", arabic: "اركع!", english: "kneel!" },
            { hebrew: "תסתובב!", taatik: "לִף / דוּר!", arabic: "لف / دور!", english: "turn around!" },
            { hebrew: "שקט!", taatik: "אִסְכּוּת!", arabic: "اسكت!", english: "quiet!" },
            { hebrew: "לאט לאט", taatik: "שְוַי שְוַי", arabic: "شوي شوي", english: "slowly" },
            { hebrew: "תפתח!", taatik: "אִפְתַח!", arabic: "افتح!", english: "open!" },
            { hebrew: "תסגור!", taatik: "סַכֵּר!", arabic: "سكّر!", english: "close!" },
            { hebrew: "תוציא", taatik: "טַלֵּע", arabic: "طلّع", english: "take out" },
            { hebrew: "תביא", taatik: "גִ'יבּ", arabic: "جيب", english: "bring" },
            { hebrew: "תן לי", taatik: "אַעְטִינִי", arabic: "أعطيني", english: "give me" },
            { hebrew: "תיכנס", taatik: "פוּת", arabic: "فوت", english: "come in / enter" },
            { hebrew: "צא החוצה", taatik: "אֻטְלֻע בַּרַּא", arabic: "اطلع برا", english: "get out" },
            { hebrew: "לך", taatik: "רוּח", arabic: "روح", english: "go" },
            { hebrew: "תעשה מה שאני אומר", taatik: "אִעְמַל זַי מַא בַּקֻלַּכּ", arabic: "اعمل زي ما بقلك", english: "do as I tell you" }
        ]
    },

    {category: "זיהוי ומסמכים", essential: true,
        words: [
            { hebrew: "שם", taatik: "אִסְם", arabic: "اسم", english: "name" },
            { hebrew: "מה השם שלך?", taatik: "שוּ אִסְמַכּ?", arabic: "شو اسمك؟", english: "what's your name?" },
            { hebrew: "שם האב", taatik: "אִסְם אַבּוּכּ", arabic: "اسم أبوك", english: "father's name" },
            { hebrew: "שם משפחה", taatik: "אִסְם אִל-עֵילֶה", arabic: "اسم العيلة", english: "family name" },
            { hebrew: "גיל", taatik: "עֻמֻר", arabic: "عمر", english: "age" },
            { hebrew: "בן כמה אתה?", taatik: "אַדֵּיש עֻמְרַכּ?", arabic: "قديش عمرك؟", english: "how old are you?" },
            { hebrew: "מאיפה אתה?", taatik: "מִן וֵין אִנְתֵ?", arabic: "من وين إنت؟", english: "where are you from?" },
            { hebrew: "איפה אתה גר?", taatik: "וֵין סַאכֵּן?", arabic: "وين ساكن؟", english: "where do you live?" },
            { hebrew: "כתובת", taatik: "עִנְוַאן", arabic: "عنوان", english: "address" },
            { hebrew: "כפר", taatik: "בַּלַד / קַרְיֶה", arabic: "بلد / قرية", english: "village" },
            { hebrew: "עיר", taatik: "מַדִינֶה", arabic: "مدينة", english: "city" },
            { hebrew: "מחנה פליטים", taatik: "מֻח'ַיַּם", arabic: "مخيّم", english: "refugee camp" },
            { hebrew: "דרכון", taatik: "גַ'וַאז סַפַר", arabic: "جواز سفر", english: "passport" },
            { hebrew: "היתר", taatik: "תַצְרִיח", arabic: "تصريح", english: "permit" },
            { hebrew: "מספר", taatik: "רַקַם / נִמְרַה", arabic: "رقم / نمرة", english: "number" },
            { hebrew: "טלפון נייד", taatik: "גַ'וַּאל", arabic: "جوال", english: "mobile phone" },
            { hebrew: "מספר טלפון", taatik: "נִמְרַת תִלִפוֹן", arabic: "نمرة تلفون", english: "phone number" },
            { hebrew: "עבודה", taatik: "שֻגְ'ל", arabic: "شغل", english: "work" },
            { hebrew: "איפה אתה עובד?", taatik: "וֵין בְּתִשְתְע'ֵל?", arabic: "وين بتشتغل؟", english: "where do you work?" },
            { hebrew: "סטודנט", taatik: "טַאלֵבּ", arabic: "طالب", english: "student" }
        ]
    },

    {category: "חיפוש וממצאים", essential: true,
        words: [
            { hebrew: "חיפוש", taatik: "תַפְתִיש", arabic: "تفتيش", english: "search" },
            { hebrew: "תיק", taatik: "שַנְטַה", arabic: "شنطة", english: "bag" },
            { hebrew: "כיס", taatik: "גֵ'יבֶּה", arabic: "جيبة", english: "pocket" },
            { hebrew: "ארנק", taatik: "גִ'זְדַאן", arabic: "جزدان", english: "wallet" },
            { hebrew: "מפתח", taatik: "מִפְתַאח", arabic: "مفتاح", english: "key" },
            { hebrew: "מפתחות", taatik: "מַפַאתִיח", arabic: "مفاتيح", english: "keys" },
            { hebrew: "נשק", taatik: "סִלַאח", arabic: "سلاح", english: "weapon" },
            { hebrew: "אקדח", taatik: "מֻסַדַּס / פַרְד", arabic: "مسدس / فرد", english: "pistol" },
            { hebrew: "רובה", taatik: "בַּארוּדֶה", arabic: "بارودة", english: "rifle" },
            { hebrew: "תחמושת", taatik: "רַצַאץ / פַשַכּ", arabic: "رصاص / فشك", english: "ammunition" },
            { hebrew: "סכין", taatik: "סִכִּינֶה", arabic: "سكينة", english: "knife" },
            { hebrew: "מטען חבלה", taatik: "עַבְוֶה", arabic: "عبوة", english: "explosive device" },
            { hebrew: "בקבוק תבערה", taatik: "מוֹלוֹטוֹף", arabic: "مولوتوف", english: "molotov cocktail" },
            { hebrew: "אבן", taatik: "חַגַ'ר", arabic: "حجر", english: "stone" },
            { hebrew: "זיקוקים", taatik: "מַפְרַקְעַאת", arabic: "مفرقعات", english: "fireworks" },
            { hebrew: "מצלמה", taatik: "כַּמִירַה", arabic: "كاميرا", english: "camera" },
            { hebrew: "סמים", taatik: "מֻח'ַדִּרַאת", arabic: "مخدرات", english: "drugs" },
            { hebrew: "מה זה?", taatik: "שוּ הַאדַא?", arabic: "شو هادا؟", english: "what is this?" },
            { hebrew: "של מי זה?", taatik: "לַמִין הַאדַא?", arabic: "لمين هادا؟", english: "whose is this?" },
            { hebrew: "יש לך נשק?", taatik: "מַעַכּ סִלַאח?", arabic: "معك سلاح؟", english: "do you have a weapon?" },
            { hebrew: "יש עוד מישהו בבית?", taatik: "פִי חַדַא תַאנִי בִּל-בֵּית?", arabic: "في حدا تاني بالبيت؟", english: "is anyone else in the house?" }
        ]
    },

    {category: "אנשים ותפקידים", essential: true,
        words: [
            { hebrew: "חייל", taatik: "גֻ'נְדִי", arabic: "جندي", english: "soldier" },
            { hebrew: "צבא", taatik: "גֵ'יש", arabic: "جيش", english: "army" },
            { hebrew: "שוטר", taatik: "שֻרְטִי", arabic: "شرطي", english: "police officer" },
            { hebrew: "משטרה", taatik: "שֻרְטַה", arabic: "شرطة", english: "police" },
            { hebrew: "גבר", taatik: "זַלַמֶה", arabic: "زلمة", english: "man" },
            { hebrew: "אישה", taatik: "מַרַה / סִתּ", arabic: "مرة / ست", english: "woman" },
            { hebrew: "ילדים", taatik: "וְלַאד", arabic: "ولاد", english: "children" },
            { hebrew: "זקן", taatik: "ח'ִתְיַאר", arabic: "ختيار", english: "old man" },
            { hebrew: "זקנה", taatik: "ח'ִתְיַארַה", arabic: "ختيارة", english: "old woman" },
            { hebrew: "בעל הבית", taatik: "צַאחֵבּ אִל-בֵּית", arabic: "صاحب البيت", english: "homeowner" },
            { hebrew: "שכן", taatik: "גַ'אר", arabic: "جار", english: "neighbor" },
            { hebrew: "מוכתר", taatik: "מֻח'ְתַאר", arabic: "مختار", english: "village head (mukhtar)" },
            { hebrew: "רופא", taatik: "דַּכְּתוֹר", arabic: "دكتور", english: "doctor" },
            { hebrew: "נהג", taatik: "שוֹפֵיר / סַוַּאק", arabic: "شوفير / سواق", english: "driver" },
            { hebrew: "נוסע", taatik: "רַאכֵּבּ", arabic: "راكب", english: "passenger" },
            { hebrew: "מבוקש", taatik: "מַטְלוּבּ", arabic: "مطلوب", english: "wanted person" },
            { hebrew: "עציר", taatik: "מֻעְתַקַל", arabic: "معتقل", english: "detainee" },
            { hebrew: "חבר", taatik: "צַאחֵבּ", arabic: "صاحب", english: "friend" }
        ]
    },

    {category: "מבנה הבית", essential: true,
        words: [
            { hebrew: "חדר", taatik: "אוֹדַה / עֻ'רְפֶה", arabic: "أوضة / غرفة", english: "room" },
            { hebrew: "חדר שינה", taatik: "אוֹדַת נוֹם", arabic: "أوضة نوم", english: "bedroom" },
            { hebrew: "סלון", taatik: "צַאלוֹן", arabic: "صالون", english: "living room" },
            { hebrew: "מטבח", taatik: "מַטְבַּח'", arabic: "مطبخ", english: "kitchen" },
            { hebrew: "גג", taatik: "סַטְח", arabic: "سطح", english: "roof" },
            { hebrew: "קומה", taatik: "טַאבֶּק", arabic: "طابق", english: "floor (storey)" },
            { hebrew: "מדרגות", taatik: "דַּרַג'", arabic: "درج", english: "stairs" },
            { hebrew: "מרתף", taatik: "קַבּוּ", arabic: "قبو", english: "basement" },
            { hebrew: "חצר", taatik: "חוֹש / סַאחַה", arabic: "حوش / ساحة", english: "yard" },
            { hebrew: "שער", taatik: "בַּוַּאבֶּה", arabic: "بوابة", english: "gate" },
            { hebrew: "חלון", taatik: "שֻבַּאכּ", arabic: "شباك", english: "window" },
            { hebrew: "קיר", taatik: "חֵיט", arabic: "حيط", english: "wall" },
            { hebrew: "מחסן", taatik: "מַח'ְזַן", arabic: "مخزن", english: "storeroom" },
            { hebrew: "מרפסת", taatik: "בַּרַנְדַה", arabic: "برندة", english: "balcony" }
        ]
    },

    {category: "רכב ומחסום", essential: true,
        words: [
            { hebrew: "מחסום", taatik: "מַחְסוֹם / חַאגִ'ז", arabic: "محسوم / حاجز", english: "checkpoint" },
            { hebrew: "מנוע", taatik: "מוֹטוֹר", arabic: "موتور", english: "engine" },
            { hebrew: "תא מטען", taatik: "שַנְטַת אִל-סַיַּארַה", arabic: "شنطة السيارة", english: "trunk" },
            { hebrew: "מכסה מנוע", taatik: "כַּבּוּת", arabic: "كبوت", english: "hood" },
            { hebrew: "לוחית רישוי", taatik: "נִמְרַת אִל-סַיַּארַה", arabic: "نمرة السيارة", english: "license plate" },
            { hebrew: "רישיון רכב", taatik: "רֻח'ְצַת אִל-סַיַּארַה", arabic: "رخصة السيارة", english: "vehicle registration" },
            { hebrew: "מפתח רכב", taatik: "מִפְתַאח אִל-סַיַּארַה", arabic: "مفتاح السيارة", english: "car key" },
            { hebrew: "דלק", taatik: "בַּנְזִין", arabic: "بنزين", english: "fuel" },
            { hebrew: "צמיג", taatik: "דוּלַאבּ", arabic: "دولاب", english: "tire" },
            { hebrew: "תכבה את המנוע!", taatik: "טַפִּי אִל-מוֹטוֹר!", arabic: "طفّي الموتور!", english: "turn off the engine!" },
            { hebrew: "תדליק את האור!", taatik: "צַוִּי אִל-צַו!", arabic: "ضوّي الضو!", english: "turn on the light!" },
            { hebrew: "תפתח את החלון!", taatik: "אִפְתַח אִל-שֻבַּאכּ!", arabic: "افتح الشباك!", english: "open the window!" },
            { hebrew: "כל הנוסעים לרדת!", taatik: "כֻּל אִר-רֻכַּאבּ יִנְזְלוּ!", arabic: "كل الركاب ينزلوا!", english: "all passengers get out!" }
        ]
    },

    {category: "הרכב משפחה",
        words: [
            { hebrew: "משפחה", taatik: "עַיְלֶה", arabic: "عيلة", english: "family" },
            { hebrew: "אבא", taatik: "אַבּוּ", arabic: "أبّو", english: "father" },
            { hebrew: "אמא", taatik: "אִם", arabic: "إم", english: "mother" },
            { hebrew: "ילד", taatik: "וַלַד", arabic: "ولد", english: "boy / child" },
            { hebrew: "ילדה", taatik: "בִּנְת", arabic: "بنت", english: "girl" },
            { hebrew: "אח", taatik: "אַח'", arabic: "أخ", english: "brother" },
            { hebrew: "אחות", taatik: "אֻחְ'ת", arabic: "أخت", english: "sister" }
        ]
    },

    {category: "מספרים",
        words: [
            { hebrew: "אפס", taatik: "סִפֶר", arabic: "صفر", english: "zero" },
            { hebrew: "אחד", taatik: "וַאחֵד", arabic: "واحد", english: "one" },
            { hebrew: "שתיים", taatik: "תְנֵין", arabic: "اتنين", english: "two" },
            { hebrew: "שלוש", taatik: "תַלַאתֵה", arabic: "تلاتة", english: "three" },
            { hebrew: "ארבע", taatik: "אַרְבַּעַה", arabic: "أربعة", english: "four" },
            { hebrew: "חמש", taatik: "חַמְסַה", arabic: "خمسة", english: "five" },
            { hebrew: "שש", taatik: "סִתֵּה", arabic: "ستة", english: "six" },
            { hebrew: "שבע", taatik: "סַבַּעַה", arabic: "سبعة", english: "seven" },
            { hebrew: "שמונה", taatik: "תַמַנְיֵה", arabic: "تمانية", english: "eight" },
            { hebrew: "תשע", taatik: "תִסְעַה", arabic: "تسعة", english: "nine" },
            { hebrew: "עשר", taatik: "עַשַרַה", arabic: "عشرة", english: "ten" },

            { hebrew: "אחת עשרה", taatik: "חְַדעַש", arabic: "حدعش", english: "eleven" },
            { hebrew: "שתים עשרה", taatik: "תְנַעַש", arabic: "تنعش", english: "twelve" },
            { hebrew: "שלוש עשרה", taatik: "תַלַתַעַש", arabic: "تلتعش", english: "thirteen" },
            { hebrew: "ארבע עשרה", taatik: "אַרְבַּעְתַעַש", arabic: "أربعتعش", english: "fourteen" },
            { hebrew: "חמש עשרה", taatik: "חַמְסְתַעַש", arabic: "خمستعش", english: "fifteen" },
            { hebrew: "שש עשרה", taatik: "סִתַּעַש", arabic: "ستعش", english: "sixteen" },
            { hebrew: "שבע עשרה", taatik: "סַבַּעְתַעַש", arabic: "سبعتعش", english: "seventeen" },
            { hebrew: "שמונה עשרה", taatik: "תַמַנְתַעַש", arabic: "تممنتعش", english: "eighteen" },
            { hebrew: "תשע עשרה", taatik: "תִסְעַתַעַש", arabic: "تسعتعش", english: "nineteen" },
            { hebrew: "עשרים", taatik: "עִשְרִין", arabic: "عشرين", english: "twenty" },

            { hebrew: "עשרים ואחד", taatik: "וַאחֵד וְעִשְרִין", arabic: "واحد وعشرين", english: "twenty-one" },
            { hebrew: "עשרים ושתיים", taatik: "תְנֵין וְעִשְרִין", arabic: "اتنين وعشرين", english: "twenty-two" },
            { hebrew: "עשרים ושלוש", taatik: "תַלַאתֵה וְעִשְרִין", arabic: "تلاتة وعشرين", english: "twenty-three" },
            { hebrew: "עשרים וארבע", taatik: "אַרְבַּעַה וְעִשְרִין", arabic: "أربعة وعشرين", english: "twenty-four" },
            { hebrew: "עשרים וחמש", taatik: "חַמְסַה וְעִשְרִין", arabic: "خمسة وعشرين", english: "twenty-five" },
            { hebrew: "עשרים ושש", taatik: "סִתֵּה וְעִשְרִין", arabic: "ستة وعشرين", english: "twenty-six" },
            { hebrew: "עשרים ושבע", taatik: "סַבַּעַה וְעִשְרִין", arabic: "سبعة وعشرين", english: "twenty-seven" },
            { hebrew: "עשרים ושמונה", taatik: "תַמַנְיֵה וְעִשְרִין", arabic: "تمانية وعشرين", english: "twenty-eight" },
            { hebrew: "עשרים ותשע", taatik: "תִסְעַה וְעִשְרִין", arabic: "تسعة وعشرين", english: "twenty-nine" },
            { hebrew: "שלושים", taatik: "תַלַאתִין", arabic: "تلاتين", english: "thirty" },

            { hebrew: "ארבעים", taatik: "אַרְבְּעִין", arabic: "أربعين", english: "forty" },
            { hebrew: "חמישים", taatik: "חַמְסִין", arabic: "خمسين", english: "fifty" },
            { hebrew: "שישים", taatik: "סִתִּין", arabic: "ستين", english: "sixty" },
            { hebrew: "שבעים", taatik: "סַבְּעִין", arabic: "سبعين", english: "seventy" },
            { hebrew: "שמונים", taatik: "תַמַאנִין", arabic: "تمانين", english: "eighty" },
            { hebrew: "תשעים", taatik: "תִסְעִין", arabic: "تسعين", english: "ninety" },
            { hebrew: "מאה", taatik: "מִיֶּה", arabic: "مية", english: "one hundred" },
            
            { hebrew: "מאתיים", taatik: "מִיתֵין", arabic: "ميتين", english: "two hundred" },
            { hebrew: "שלוש מאות", taatik: "תַלַאת מִיֶּה", arabic: "تلات ميه", english: "three hundred" },
            { hebrew: "ארבע מאות", taatik: "אַרְבַּע מִיֶּה", arabic: "أربع ميه", english: "four hundred" },
            { hebrew: "חמש מאות", taatik: "חַמְס מִיֶּה", arabic: "خمس ميه", english: "five hundred" },
            { hebrew: "אלף", taatik: "אַלֶף", arabic: "ألف", english: "one thousand" },
            { hebrew: "אלפיים", taatik: "אַלְפֵין", arabic: "ألفين", english: "two thousand" },

            { hebrew: "חצי", taatik: "נוֹסְ", arabic: "نص", english: "half" },
            { hebrew: "רבע", taatik: "רוֹבֶּע", arabic: "ربع", english: "quarter" },
        ]
    },

    {category: "כיוונים ומרחב",
        words: [
            { hebrew: "צפון", taatik: "שְמַל", arabic: "شمال", english: "north" },
            { hebrew: "דרום", taatik: "גַ'נוּב", arabic: "جنوب", english: "south" },
            { hebrew: "מזרח", taatik: "שַרְאֵק", arabic: "شرق", english: "east" },
            { hebrew: "מערב", taatik: "עַ'רְבּ", arabic: "غرب", english: "west" },

            { hebrew: "קדימה", taatik: "לְקוּדָּאם", arabic: "لقدّام", english: "forward" },
            { hebrew: "אחורה", taatik: "לוּרַא", arabic: "لورا", english: "backward" },
            { hebrew: "למעלה", taatik: "לְפוֹק", arabic: "لفوق", english: "up" },
            { hebrew: "למטה", taatik: "לְתַחֵת", arabic: "لتحت", english: "down" },

            { hebrew: "ימינה", taatik: "יַמִין", arabic: "عاليمين", english: "to the right" },
            { hebrew: "שמאלה", taatik: "יַסַאר", arabic: "عاليسار", english: "to the left" },

            { hebrew: "בצד ימין", taatik: "בִּגִ׳ּאןֵב אִל־יַמִין", arabic: "بجانب اليمين", english: "on the right side" },
            { hebrew: "בצד שמאל", taatik: "בִּגִ׳ּאןֵב אִל־יַסַאר", arabic: "بجانب اليسار", english: "on the left side" },

            { hebrew: "כיוון", taatik: "אִתִּיגַ'ה", arabic: "اتجاه", english: "direction" },
            { hebrew: "אמצע", taatik: "וַסֶט", arabic: "وسط", english: "middle / center" },

            { hebrew: "המרכז", taatik: "אִל־וַסֶט", arabic: "الوسط", english: "the center" },
            { hebrew: "המרחב", taatik: "אִל־מַסַאחַה", arabic: "المساحة", english: "area / space" },

            { hebrew: "המזרח התיכון", taatik: "אִל־שַרְאֶק אִל־אַוְסַט", arabic: "الشرق الأوسط", english: "Middle East" },
            { hebrew: "הגדה המערבית", taatik: "אִל־דַ׳פֵה אִל־עַ׳רְבִּיֶה", arabic: "الضفة الغربية", english: "West Bank" },
            { hebrew: "מזרח ירושלים", taatik: "קֻדְס אִשְּרְאִיֶה", arabic: "القدس الشرقية", english: "East Jerusalem" }
        ]
    },

    {category: "מילות יחס",
        words: [
            { hebrew: "על", taatik: "עַלַא", arabic: "على", english: "on / about" },
            { hebrew: "מתחת ל", taatik: "תַחְתַ'", arabic: "تحت", english: "under" },
            { hebrew: "ליד", taatik: "גַ'נֶבּ", arabic: "جنب", english: "next to" },
            { hebrew: "מאחורי", taatik: "וַרַא", arabic: "ورا", english: "behind" },
            { hebrew: "לפני", taatik: "קַבֶּל", arabic: "قبل", english: "before / in front of" },
            { hebrew: "אחרי", taatik: "בַּעְד", arabic: "بعد", english: "after" },
            { hebrew: "בתוך", taatik: "גֻּוַּאת", arabic: "جوات", english: "inside" },
            { hebrew: "מחוץ ל", taatik: "בַּרַּא", arabic: "برا", english: "outside of" }
        ]
    },

    {category: "מילות תיאור",
        words: [
            { hebrew: "גדול", taatik: "כַבִּיר", arabic: "كبير", english: "big" },
            { hebrew: "קטן", taatik: "סַעְ'יר", arabic: "صغير", english: "small" },
            { hebrew: "חדש", taatik: "ג'אדִיד", arabic: "جديد", english: "new" },
            { hebrew: "ישן", taatik: "קַדִים", arabic: "قديم", english: "old" },
            { hebrew: "יפה", taatik: "ג'אמִיל", arabic: "جميل", english: "beautiful" },
            { hebrew: "מהיר", taatik: "סַרִיעַ", arabic: "سريع", english: "fast" },
            { hebrew: "איטי", taatik: "בַדִיעַ", arabic: "بطيء", english: "slow" }
        ]
    },

    {category: "זמנים",
        words: [
            { hebrew: "שעה", taatik: "סַאעַה", arabic: "ساعة", english: "hour" },
            { hebrew: "דקה", taatik: "דַקִּיקַה", arabic: "دقيقة", english: "minute" },
            { hebrew: "שנייה", taatik: "תַ'אנְיֶה", arabic: "ثانية", english: "second" },
            { hebrew: "יום", taatik: "יוֹם", arabic: "يوم", english: "day" },
            { hebrew: "שבוע", taatik: "אֻסְבּוּעַ", arabic: "أسبوع", english: "week" },
            { hebrew: "חודש", taatik: "שַהְר", arabic: "شهر", english: "month" },
            { hebrew: "שנה", taatik: "סַנַה", arabic: "سنة", english: "year" }
        ]
    },

    {category: "זמנים ביום",
        words: [
            { hebrew: "בוקר", taatik: "סַבַּאח", arabic: "صباح", english: "morning" },
            { hebrew: "ערב", taatik: "מַסַאא'", arabic: "مسا", english: "evening" },
            { hebrew: "לילה", taatik: "לֵיל", arabic: "ليل", english: "night" },
            { hebrew: "היום", taatik: "אִלְיוֹם", arabic: "اليوم", english: "today" },
            { hebrew: "מחר", taatik: "בֻּכְּרַה", arabic: "بكرة", english: "tomorrow" },
            { hebrew: "אתמול", taatik: "אִמְבַּארֵח", arabic: "امبارح", english: "yesterday" },
            { hebrew: "לפני שבוע", taatik: "קַבֶּל אֻסְבּוּעַ", arabic: "قبل أسبوع", english: "a week ago" },
            { hebrew: "בעוד שבוע", taatik: "בַּעְד אֻסְבּוּעַ", arabic: "بعد أسبوع", english: "in a week" },
            { hebrew: "לפני חודש", taatik: "קַבֶּל שַהְר", arabic: "قبل شهر", english: "a month ago" },
            { hebrew: "בעוד חודש", taatik: "בַּעְד שַהְר", arabic: "بعد شهر", english: "in a month" }
        ]
    },

    {category: "ימי השבוע",
        words: [
            { hebrew: "ראשון", taatik: "אִל-אַחַד", arabic: "الأحد", english: "Sunday" },
            { hebrew: "שני", taatik: "אִל-תְּנֵין", arabic: "الاثنين", english: "Monday" },
            { hebrew: "שלישי", taatik: "אִל-תַּלַאתַא", arabic: "الثلاثاء", english: "Tuesday" },
            { hebrew: "רביעי", taatik: "אִל-אַרְבְּעַא", arabic: "الأربعاء", english: "Wednesday" },
            { hebrew: "חמישי", taatik: "אִל-ח'ַמִיס", arabic: "الخميس", english: "Thursday" },
            { hebrew: "שישי", taatik: "אִל-גֻ'מְעַה", arabic: "الجمعة", english: "Friday" },
            { hebrew: "שבת", taatik: "אִל-סַבְּת", arabic: "السبت", english: "Saturday" },
            { hebrew: "ביום ראשון", taatik: "יוֹם אִל-אַחַד", arabic: "يوم الأحد", english: "on Sunday" }
        ]
    },

    {category: "שעה ותזמון",
        words: [
            { hebrew: "מה השעה?", taatik: "אַדֵּיש אִל-סַאעַה?", arabic: "قديش الساعة؟", english: "what time is it?" },
            { hebrew: "בשעה חמש", taatik: "אִל-סַאעַה ח'ַמְסֶה", arabic: "الساعة خمسة", english: "at five o'clock" },
            { hebrew: "חמש וחצי", taatik: "ח'ַמְסֶה וּנֻץ", arabic: "خمسة ونص", english: "half past five" },
            { hebrew: "בעוד חצי שעה", taatik: "בַּעְד נֻץ סַאעַה", arabic: "بعد نص ساعة", english: "in half an hour" },
            { hebrew: "בעוד רבע שעה", taatik: "בַּעְד רֻבְּע סַאעַה", arabic: "بعد ربع ساعة", english: "in a quarter of an hour" },
            { hebrew: "עכשיו", taatik: "הַלְּא", arabic: "هلأ", english: "now" },
            { hebrew: "עוד מעט", taatik: "כַּמַאן שְוַי", arabic: "كمان شوي", english: "in a little while" },
            { hebrew: "אחר כך", taatik: "בַּעְדֵין", arabic: "بعدين", english: "later" },
            { hebrew: "מתי?", taatik: "אֵימְתַא?", arabic: "إيمتى؟", english: "when?" },
            { hebrew: "מוקדם", taatik: "בַּכִּיר", arabic: "بكير", english: "early" },
            { hebrew: "מאוחר", taatik: "מִתְאַח'ֵּר", arabic: "متأخر", english: "late" },
            { hebrew: "בצהריים", taatik: "אִל-דֻּ'הֻר", arabic: "الظهر", english: "at noon" },
            { hebrew: "בחצות", taatik: "נֻץ אִל-לֵיל", arabic: "نص الليل", english: "at midnight" }
        ]
    },

    {category: "נסיעה והכוונה",
        words: [
            { hebrew: "ישר", taatik: "דֻּעְ'רִי", arabic: "دغري", english: "straight ahead" },
            { hebrew: "פנה ימינה", taatik: "לִיף יַמִין", arabic: "لفّ يمين", english: "turn right" },
            { hebrew: "פנה שמאלה", taatik: "לִיף שְמַאל", arabic: "لفّ شمال", english: "turn left" },
            { hebrew: "הסיבוב הבא", taatik: "אִל-לַפֶּה אִל-גַ'איֶה", arabic: "اللفة الجاية", english: "the next turn" },
            { hebrew: "אחרי המסגד", taatik: "בַּעְד אִל-גַ'אמֵע", arabic: "بعد الجامع", english: "after the mosque" },
            { hebrew: "ליד בית הספר", taatik: "גַ'נְבּ אִל-מַדְרַסֶה", arabic: "جنب المدرسة", english: "next to the school" },
            { hebrew: "בכניסה לכפר", taatik: "עִנְד מַדְח'ַל אִל-בַּלַד", arabic: "عند مدخل البلد", english: "at the village entrance" },
            { hebrew: "כיכר", taatik: "דַּוַּאר", arabic: "دوّار", english: "roundabout" },
            { hebrew: "צומת", taatik: "מַפְרַק", arabic: "مفرق", english: "junction" },
            { hebrew: "רמזור", taatik: "אִשַארַה", arabic: "إشارة", english: "traffic light" },
            { hebrew: "גשר", taatik: "גִ'סְר", arabic: "جسر", english: "bridge" },
            { hebrew: "עלייה", taatik: "טַלְעַה", arabic: "طلعة", english: "uphill" },
            { hebrew: "ירידה", taatik: "נַזְלֶה", arabic: "نزلة", english: "downhill" },
            { hebrew: "כביש ראשי", taatik: "שַארֵע רַאִיסִי", arabic: "شارع رئيسي", english: "main road" },
            { hebrew: "דרך עפר", taatik: "טַרִיק תֻרַאבִּיֶּה", arabic: "طريق ترابية", english: "dirt road" },
            { hebrew: "רחוק", taatik: "בְּעִיד", arabic: "بعيد", english: "far" },
            { hebrew: "קרוב", taatik: "קַרִיבּ", arabic: "قريب", english: "near" }
        ]
    },

    {category: "מזג אוויר",
        words: [
            { hebrew: "שמש", taatik: "שַמְס", arabic: "شمس", english: "sun" },
            { hebrew: "גשם", taatik: "מַטַר", arabic: "مطر", english: "rain" },
            { hebrew: "חם", taatik: "שׁוּב", arabic: "شوب", english: "hot (weather)" },
            { hebrew: "קר", taatik: "בַּרְד", arabic: "برد", english: "cold (weather)" },
            { hebrew: "רוח", taatik: "רִיַאח", arabic: "رياح", english: "wind" }
        ]
    },

    {category: "מקומות",
        words: [
            { hebrew: "בית חולים", taatik: "מֻסְתַשְפַא", arabic: "مستشفى", english: "hospital" },
            { hebrew: "בית ספר", taatik: "מַדְרַסֶה", arabic: "مدرسة", english: "school" },
            { hebrew: "חנות", taatik: "דֻכַּאן", arabic: "دكّان", english: "shop" },
            { hebrew: "כביש", taatik: "טַרִיק", arabic: "طريق", english: "road" },
            { hebrew: "כניסה", taatik: "דַחְלֶה", arabic: "دخلة", english: "entrance" },
            { hebrew: "יציאה", taatik: "חֻרוּג'", arabic: "خروج", english: "exit" }
        ]
    },

    {category: "כלי תחבורה",
        words: [
            { hebrew: "מכונית", taatik: "סַיַּארַה", arabic: "سيارة", english: "car" },
            { hebrew: "אוטובוס", taatik: "בַּּאס", arabic: "باص", english: "bus" },
            { hebrew: "מונית", taatik: "תַכְּסִי", arabic: "تكسي", english: "taxi" },
            { hebrew: "רכב צבאי", taatik: "סַיַּארַה עַסְכַּרִיֶּה", arabic: "سيارة عسكرية", english: "military vehicle" },
            { hebrew: "אופנוע", taatik: "מֻטוֹר", arabic: "موتور", english: "motorcycle" },
            { hebrew: "אופניים", taatik: "בִּסְכְלֵיט", arabic: "بسكليت", english: "bicycle" },
            { hebrew: "משאית", taatik: "שַאחְנֶה", arabic: "شاحنة", english: "truck" },
            { hebrew: "אמבולנס", taatik: "אַמְבּוּלַנְס", arabic: "أمبولانس", english: "ambulance" },
            { hebrew: "רכב פרטי", taatik: "סַיַּארַה שַחְסִיֶּה", arabic: "سيارة شخصية", english: "private vehicle" },
            { hebrew: "רכבת", taatik: "קִטַאר", arabic: "قطار", english: "train" },
            { hebrew: "מטוס", taatik: "טַיַּארַה", arabic: "طيارة", english: "airplane" },
            { hebrew: "סירה", taatik: "זַוְרַאק", arabic: "زورق", english: "boat" },
            { hebrew: "מסוק", taatik: "טַיַּארַה הֵלִיקוֹפְּטֶר", arabic: "طيارة هليكوبتر", english: "helicopter" },
            { hebrew: "טנק", taatik: "דַּבַּאבֶּה", arabic: "دبابة", english: "tank" },
            { hebrew: "טרקטור", taatik: "טְרַאכְּטוֹר", arabic: "تراكتور", english: "tractor" }
        ]
    },

    {
        category: "חלקי גוף",
        words: [
            { hebrew: "ראש", taatik: "רַאס", arabic: "راس", english: "head" },
            { hebrew: "פנים", taatik: "וַג'ְה", arabic: "وجه", english: "face" },
            { hebrew: "עין", taatik: "עֵין", arabic: "عين", english: "eye" },
            { hebrew: "אף", taatik: "אֻנְפ", arabic: "أنف", english: "nose" },
            { hebrew: "פה", taatik: "פִּיּ", arabic: "فم", english: "mouth" },
            { hebrew: "אוזן", taatik: "דֵינֶה", arabic: "دينة", english: "ear" },
            { hebrew: "שן", taatik: "סִן", arabic: "سنّ", english: "tooth" },
            { hebrew: "צוואר", taatik: "רַקַבֶּה", arabic: "رقبة", english: "neck" },
            { hebrew: "כתף", taatik: "כַּתֵּף", arabic: "كتف", english: "shoulder" },
            { hebrew: "יד", taatik: "יַדּ", arabic: "يدّ", english: "hand / arm" },
            { hebrew: "אצבע", taatik: "אִסְבַּעַה", arabic: "إصبع", english: "finger" },
            { hebrew: "לב", taatik: "קַלְבּ / לִבּ", arabic: "قلب / لبّ", english: "heart" },
            { hebrew: "בטן", taatik: "בַּטֶן / מַעִידֶה", arabic: "بطن / معدة", english: "stomach" },
            { hebrew: "רגל", taatik: "רִגְל / סַאק", arabic: "رجل / ساق", english: "leg" }
        ]
    },

    {category: "רגשות ומצבים",
        words: [
            { hebrew: "רעב", taatik: "גַ'וְעַאן", arabic: "جوعان", english: "hungry" },
            { hebrew: "צמא", taatik: "עַטְשַאן", arabic: "عطشان", english: "thirsty" },
            { hebrew: "עייף", taatik: "תַעְבַּאן", arabic: "تعبان", english: "tired" },
            { hebrew: "חולה", taatik: "מַרִיד", arabic: "مريض", english: "sick" },
            { hebrew: "מפחד", taatik: "חַ'איֵף", arabic: "خايف", english: "afraid" },
            { hebrew: "עצוב", taatik: "זַעְלַאן", arabic: "زعلان", english: "sad" },
            { hebrew: "כואב לי", taatik: "בִּיִוְגַ'עְנִי", arabic: "بيوجعني", english: "it hurts" },
            { hebrew: "עצבים", taatik: "עַסַבִּי", arabic: "عصبي", english: "nervous / angry" },
            { hebrew: "שקט", taatik: "הֻדוּא", arabic: "هدوء", english: "silence" },
            { hebrew: "רעש", taatik: "סַוְתַה", arabic: "صوت", english: "noise" }
        ]
    },

    {category: "בריאות ומצב רפואי",
        words: [
            { hebrew: "פציעה", taatik: "גַ'רֶח", arabic: "جرح", english: "wound" },
            { hebrew: "דם", taatik: "דַם", arabic: "دم", english: "blood" },
            { hebrew: "כאב", taatik: "וַגַ'ע", arabic: "وجع", english: "pain" },
            { hebrew: "חום", taatik: "חַרָארַה", arabic: "حرارة", english: "fever" },
            { hebrew: "תרופה", taatik: "דַוַא", arabic: "دواء", english: "medicine" },
            { hebrew: "כדורים", taatik: "חַבּוּבּ", arabic: "حبوب", english: "pills" },
            { hebrew: "אמבולנס", taatik: "אַמְבּוּלַנְס", arabic: "إسعاف / أمبولانس", english: "ambulance" },
            { hebrew: "חובש", taatik: "מֻסְעֵף", arabic: "مسعف", english: "medic" },
            { hebrew: "אני צריך רופא", taatik: "בִּדִי טַבִּיב", arabic: "بدي طبيب", english: "I need a doctor" }
        ]
    },

    {
        category: "מצרכים",
        words: [
            { hebrew: "חלב", taatik: "חַלִיב", arabic: "حليب", english: "milk" },
            { hebrew: "לבן (יוגורט)", taatik: "לַבַּן", arabic: "لبن", english: "yogurt" },
            { hebrew: "לבנה", taatik: "לַבְּנֶה", arabic: "لبنة", english: "labneh" },

            { hebrew: "לחם", taatik: "חֻ'בֵּז", arabic: "خبز", english: "bread" },
            { hebrew: "פיתות", taatik: "חֻ'בֵּז עַרַבִּי", arabic: "خبز عربي", english: "pita breads" },
            { hebrew: "לחמניות", taatik: "חֻ'בְּזַאת סְעַ׳אר", arabic: "خبزات صغار", english: "bread rolls" },

            { hebrew: "מלפפון", taatik: "חִ׳יַאר", arabic: "خيار", english: "cucumber" },
            { hebrew: "עגבנייה", taatik: "בַּנְדוֹרַה", arabic: "بندورة", english: "tomato" },
            { hebrew: "חציל", taatik: "בַּאדִנְגַ׳אן", arabic: "باذنجان", english: "eggplant" },
            { hebrew: "בצל", taatik: "בַּצַל", arabic: "بصل", english: "onion" },
            { hebrew: "שום", taatik: "תּוּם", arabic: "ثوم", english: "garlic" },
            { hebrew: "פלפל ירוק", taatik: "פִלְפֵל אַח׳דַר", arabic: "فلفل أخضر", english: "green pepper" },
            { hebrew: "עגבניות שרי", taatik: "בַּנְדוֹרַה צְ׳רִי", arabic: "بندورة تشيري", english: "cherry tomatoes" },
            { hebrew: "חמוצים", taatik: "מֻחַלַּלַּאת", arabic: "مخللات", english: "pickles" },
            { hebrew: "תירס", taatik: "ד׳ֻרַה", arabic: "ذرة", english: "corn" },

            { hebrew: "ממרח שוקולד", taatik: "שוֹקוֹלַאטַה לִלְדַּהְן", arabic: "شوكولاتة للدهن", english: "chocolate spread" },
            { hebrew: "גבינה לבנה", taatik: "גִ׳בְּנֶה בַּיְדַ׳ה", arabic: "جبنة بيضا", english: "white cheese" },
            { hebrew: "גבינה צהובה", taatik: "גִ׳בְּנֶה סַפְרַא", arabic: "جبنة صفرا", english: "yellow cheese" },
            { hebrew: "חמאה", taatik: "זִבְּדַה", arabic: "زبدة", english: "butter" },
            { hebrew: "ביצים", taatik: "בֵּיד׳", arabic: "بيض", english: "eggs" },

            { hebrew: "עוף", taatik: "גַ׳אג׳ / דַגַ׳אג׳", arabic: "جاج / دجاج", english: "chicken" },
            { hebrew: "בשר", taatik: "לַחְם", arabic: "لحم", english: "meat" },
            { hebrew: "דג", taatik: "סַמַכּ", arabic: "سمك", english: "fish" },

            { hebrew: "אורז", taatik: "רוּז", arabic: "رز", english: "rice" },
            { hebrew: "פסטה", taatik: "מַעְכַּרוֹנֶה", arabic: "معكرونة", english: "pasta" },

            { hebrew: "מלח", taatik: "מֶלֶח", arabic: "ملح", english: "salt" },
            { hebrew: "סוכר", taatik: "סֻכַּר", arabic: "سكر", english: "sugar" },
            { hebrew: "קפה", taatik: "קַהְוַה", arabic: "قهوة", english: "coffee" },
            { hebrew: "תה", taatik: "שַאי", arabic: "شاي", english: "tea" },
            { hebrew: "שמן (בישול)", taatik: "זֵית", arabic: "زيت", english: "oil" },
            { hebrew: "שמן זית", taatik: "זֵית זֵיתוּן", arabic: "زيت زيتون", english: "olive oil" },
            { hebrew: "מים", taatik: "מַי", arabic: "ميّ", english: "water" },
            { hebrew: "מיץ", taatik: "עַצִיר", arabic: "عصير", english: "juice" },
            { hebrew: "בירה", taatik: "בִּירַה", arabic: "بيرة", english: "beer" },
            { hebrew: "יין", taatik: "נַבִּיד׳", arabic: "نبيذ", english: "wine" }
        ]
    },

    {category: "צבעים בזכר ובנקבה",
        words: [
            { hebrew: "לבן", taatik: "אַבּיַד", arabic: "أبيض", english: "white (m)" },
            { hebrew: "לבנה", taatik: "בֵּיְדַה", arabic: "بيضا", english: "white (f)" },

            { hebrew: "שחור", taatik: "אַסְוַד", arabic: "أسود", english: "black (m)" },
            { hebrew: "שחורה", taatik: "סוּדַה", arabic: "سودا", english: "black (f)" },

            { hebrew: "אדום", taatik: "אַחְמַר", arabic: "أحمر", english: "red (m)" },
            { hebrew: "אדומה", taatik: "חַמְרַה", arabic: "حمرا", english: "red (f)" },

            { hebrew: "כחול", taatik: "אַזְרַק", arabic: "أزرق", english: "blue (m)" },
            { hebrew: "כחולה", taatik: "זַרְקַה", arabic: "زرقا", english: "blue (f)" },

            { hebrew: "ירוק", taatik: "אַח׳ְדַר", arabic: "أخضر", english: "green (m)" },
            { hebrew: "ירוקה", taatik: "ח׳ַדְרַה", arabic: "خضرا", english: "green (f)" },

            { hebrew: "צהוב", taatik: "אַסְפַר", arabic: "أصفر", english: "yellow (m)" },
            { hebrew: "צהובה", taatik: "סַ׳פְרַה", arabic: "صفرا", english: "yellow (f)" },

            { hebrew: "כתום", taatik: "בּוּרְתֻקַאלִי", arabic: "برتقالي", english: "orange (m)" },
            { hebrew: "כתומה", taatik: "בּוּרְתֻקַאלִיֶּה", arabic: "برتقالية", english: "orange (f)" },

            { hebrew: "ורוד", taatik: "זַהְרִי", arabic: "زهري", english: "pink (m)" },
            { hebrew: "ורודה", taatik: "זַהְרִיֶּה", arabic: "زهرية", english: "pink (f)" },

            { hebrew: "אפור", taatik: "רַמַאדִי", arabic: "رمادي", english: "gray (m)" },
            { hebrew: "אפורה", taatik: "רַמַאדִיֶּה", arabic: "رمادية", english: "gray (f)" },

            { hebrew: "חום", taatik: "בֻּנִי", arabic: "بني", english: "brown (m)" },
            { hebrew: "חומה", taatik: "בֻּנִיֶּה", arabic: "بنية", english: "brown (f)" },

            { hebrew: "זהב", taatik: "דַ'הַבִּי", arabic: "ذهبي", english: "gold (m)" },
            { hebrew: "זהובה", taatik: "דַ'הַבִּיֶּה", arabic: "ذهبية", english: "gold (f)" },

            { hebrew: "כסף", taatik: "פִד׳ִי", arabic: "فضي", english: "silver (m)" },
            { hebrew: "כסופה", taatik: "פִד׳ִיֶּה", arabic: "فضية", english: "silver (f)" }
        ]
    }
    
];