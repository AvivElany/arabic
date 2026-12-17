import type { ISentenceData } from '../components/Board/Board'

export interface IFieldRoutine {
    to: string;
    short: string;
    name: string;
    description: string;
    /** shown in the page header */
    summary: string;
    sentences: ISentenceData[];
}

/** Routines added in the "field content" update. Palestinian colloquial Arabic. */
export const mapping: IFieldRoutine = {
    to: '/mapping',
    short: 'מיפוי',
    name: 'מיפוי בית',
    description: 'מי גר בבית, שמות, גילאים, עבודה וטלפון.',
    summary: 'רישום פרטי בני הבית: מי גר, מה הקשר ביניהם ואיך משיגים אותם. לדבר לאט, לשאול שאלה אחת בכל פעם.',
    sentences: [
        { hebrew: 'שלום, אנחנו צריכים לרשום כמה פרטים', taatik: 'מַרְחַבַּא, בִּדְנַא נְסַגֵּ\'ל כַּם מַעְלוּמֶה', arabic: 'مرحبا، بدنا نسجّل كم معلومة', english: 'Marhaba, bidna nsajjel kam ma\'lume' },
        { hebrew: 'מי בעל הבית?', taatik: 'מִין צַאחֵבּ אִל-בֵּית?', arabic: 'مين صاحب البيت؟', english: 'Min saheb il-beit?' },
        { hebrew: 'כמה אנשים גרים בבית?', taatik: 'כַּם וַאחַד סַאכֵּן פִי אִל-בֵּית?', arabic: 'كم واحد ساكن في البيت؟', english: 'Kam wahad saken fil-beit?' },
        { hebrew: 'מי עוד גר כאן?', taatik: 'מִין כַּמַאן סַאכֵּן הוֹן?', arabic: 'مين كمان ساكن هون؟', english: 'Min kaman saken hon?' },
        { hebrew: 'תביא את תעודות הזהות של כולם', taatik: 'גִ\'יבּ הַוִיַּאת אִל-כֻּל', arabic: 'جيب هويات الكل', english: 'Jib hawiyyat il-kul' },
        { hebrew: 'מה השם שלו?', taatik: 'שוּ אִסְמוֹ?', arabic: 'شو اسمه؟', english: 'Shu ismo?' },
        { hebrew: 'בן כמה הוא?', taatik: 'אַדֵּיש עֻמְרוֹ?', arabic: 'قديش عمره؟', english: 'Addeish umro?' },
        { hebrew: 'מה הוא בשבילך? (קרבה משפחתית)', taatik: 'שוּ בְּיִאְרַבְּלַכּ?', arabic: 'شو بيقربلك؟', english: 'Shu bi\'rablak?' },
        { hebrew: 'יש מישהו שלא נמצא בבית עכשיו?', taatik: 'פִי חַדַא מִש מַוְג\'וּד פִי אִל-בֵּית הַלְּא?', arabic: 'في حدا مش موجود في البيت هلأ؟', english: 'Fi hada mish mawjud fil-beit halla?' },
        { hebrew: 'איפה הוא עכשיו?', taatik: 'וֵינוֹ הַלְּא?', arabic: 'وينه هلأ؟', english: 'Weino halla?' },
        { hebrew: 'איפה אתה עובד?', taatik: 'וֵין בְּתִשְתְע\'ֵל?', arabic: 'وين بتشتغل؟', english: 'Wein btishtighel?' },
        { hebrew: 'מה מספר הטלפון שלך?', taatik: 'שוּ רַקַם תַלְפוֹנַכּ?', arabic: 'شو رقم تلفونك؟', english: 'Shu raqam talfonak?' },
        { hebrew: 'כמה חדרים יש בבית?', taatik: 'כַּם עֻ\'רְפֶה פִי אִל-בֵּית?', arabic: 'كم غرفة في البيت؟', english: 'Kam ghurfe fil-beit?' },
        { hebrew: 'מי גר בקומה הזאת?', taatik: 'מִין סַאכֵּן בְּהַאד אִל-טַאבֵּק?', arabic: 'مين ساكن بهاد الطابق؟', english: 'Min saken b-had it-tabeq?' },
        { hebrew: 'של מי הרכב בחוץ?', taatik: 'לְמִין אִל-סַיַּארַה אִלִּי בַּרַּא?', arabic: 'لمين السيارة اللي برا؟', english: 'Lamin is-sayyara illi barra?' },
        { hebrew: 'תודה, סיימנו', taatik: 'שֻכְּרַן, ח\'ַלַּצְנַא', arabic: 'شكرا، خلصنا', english: 'Shukran, khallasna' },
    ],
}

export const traffic: IFieldRoutine = {
    to: '/traffic',
    short: 'ציר',
    name: 'אבטחת ציר וצומת',
    description: 'הכוונת תנועה, עצירה, המתנה ושליחה לדרך אחרת.',
    summary: 'משפטים קצרים להכוונת נהגים בציר, בצומת או בכניסה לכפר. לוודא קשר עין עם הנהג ולהשתמש גם בתנועות ידיים.',
    sentences: [
        { hebrew: 'עצור את הרכב!', taatik: 'וַקֵּף אִל-סַיַּארַה!', arabic: 'وقّف السيارة!', english: 'Waqqef is-sayyara!' },
        { hebrew: 'חכה כאן', taatik: 'אִסְתַנַּא הוֹן', arabic: 'استنى هون', english: 'Istanna hon' },
        { hebrew: 'עוד מעט תמשיך', taatik: 'שְוַי וּבְּתִמְשִי', arabic: 'شوي وبتمشي', english: 'Shway w-btimshi' },
        { hebrew: 'סע!', taatik: 'יַאללַּה, אִמְשִי!', arabic: 'يلا، امشي!', english: 'Yalla, imshi!' },
        { hebrew: 'סע לאט', taatik: 'סוּק עַלַא מַהְלַכּ', arabic: 'سوق على مهلك', english: 'Su\' \'ala mahlak' },
        { hebrew: 'הדרך סגורה', taatik: 'אִל-טַרִיק מְסַכְּרַה', arabic: 'الطريق مسكّرة', english: 'It-tariq msakkara' },
        { hebrew: 'תחזור אחורה', taatik: 'אִרְגַ\'ע לוּרַא', arabic: 'ارجع لورا', english: 'Irja\' lawara' },
        { hebrew: 'תסתובב ותחזור', taatik: 'לִיף וּרְגַ\'ע', arabic: 'لفّ وارجع', english: 'Lif w-irja\'' },
        { hebrew: 'סע מהדרך השנייה', taatik: 'רוּח מִן אִל-טַרִיק אִל-תַּ\'אנְיֶה', arabic: 'روح من الطريق الثانية', english: 'Ruh min it-tariq it-tanye' },
        { hebrew: 'עצור בצד', taatik: 'צַף עַלַא גַ\'נְבּ', arabic: 'صفّ على جنب', english: 'Saff \'ala janb' },
        { hebrew: 'כבה את המנוע', taatik: 'טַפִּי אִל-מַאתוֹר', arabic: 'طفّي الماتور', english: 'Taffi il-mator' },
        { hebrew: 'הדלק את האור בתוך הרכב', taatik: 'דַ\'וִּי אִל-דַ\'וּ גֻּוַּא אִל-סַיַּארַה', arabic: 'ضوّي الضو جوّا السيارة', english: 'Dawwi id-daw juwwa is-sayyara' },
        { hebrew: 'פתח את תא המטען', taatik: 'אִפְתַח אִל-צַנְדוּק', arabic: 'افتح الصندوق', english: 'Iftah is-sanduq' },
        { hebrew: 'כולם להישאר ברכב', taatik: 'אִל-כֻּל יְדַ\'ל בִּאל-סַיַּארַה', arabic: 'الكل يضل بالسيارة', english: 'Il-kul ydall bis-sayyara' },
        { hebrew: 'רק הנהג יוצא', taatik: 'בַּס אִל-סַוַּאק יִנְזַל', arabic: 'بس السواق ينزل', english: 'Bass is-sawwaq yinzal' },
        { hebrew: 'תודה, אפשר לנסוע', taatik: 'שֻכְּרַן, תְפַדַּ\'ל אִמְשִי', arabic: 'شكرا، تفضّل امشي', english: 'Shukran, tfaddal imshi' },
    ],
}

export const curfew: IFieldRoutine = {
    to: '/curfew',
    short: 'עוצר',
    name: 'עוצר וסגר',
    description: 'הודעה על עוצר, כניסה הביתה ומתי מותר לצאת.',
    summary: 'הודעה לאוכלוסייה על עוצר או סגר. לומר בבירור ובטון רגוע, ולהשאיר דרך לבקש עזרה רפואית.',
    sentences: [
        { hebrew: 'יש עוצר!', taatik: 'פִי מַנְע תַגַ\'וֻּל!', arabic: 'في منع تجول!', english: 'Fi man\' tajawwul!' },
        { hebrew: 'כולם להיכנס הביתה!', taatik: 'אִל-כֻּל יְפוּת עַלַא אִל-בֵּית!', arabic: 'الكل يفوت على البيت!', english: 'Il-kul yfut \'ala il-beit!' },
        { hebrew: 'אסור לצאת מהבית', taatik: 'מַמְנוּע תֻטְלַע מִן אִל-בֵּית', arabic: 'ممنوع تطلع من البيت', english: 'Mamnu\' tutla\' min il-beit' },
        { hebrew: 'סגור את החנות', taatik: 'סַכֵּר אִל-מַחַל', arabic: 'سكّر المحل', english: 'Sakker il-mahal' },
        { hebrew: 'אסור לעמוד על הגג', taatik: 'מַמְנוּע תוֹקַף עַלַא אִל-סַטֵח', arabic: 'ممنوع توقف على السطح', english: 'Mamnu\' toqaf \'ala is-sateh' },
        { hebrew: 'התרחק מהחלון', taatik: 'אִבְּעַד עַן אִל-שֻבַּאכּ', arabic: 'ابعد عن الشباك', english: 'Ib\'ad \'an ish-shubbak' },
        { hebrew: 'העוצר עד מחר בבוקר', taatik: 'מַנְע אִל-תַגַ\'וֻּל לַבֻּכְּרַה אִל-צֻּבְּח', arabic: 'منع التجول لبكرة الصبح', english: 'Man\' it-tajawwul la-bukra is-subh' },
        { hebrew: 'מחר מותר לצאת', taatik: 'בֻּכְּרַה מַסְמוּח תֻטְלַע', arabic: 'بكرة مسموح تطلع', english: 'Bukra masmuh tutla\'' },
        { hebrew: 'אני לא יודע עד מתי', taatik: 'מַא בַּעְרַף לַאֵימְתַא', arabic: 'ما بعرف لإيمتى', english: 'Ma ba\'raf la-emta' },
        { hebrew: 'יש פה מישהו חולה?', taatik: 'פִי חַדַא מַרִיד\' הוֹן?', arabic: 'في حدا مريض هون؟', english: 'Fi hada marid hon?' },
        { hebrew: 'אם צריך רופא, תגיד לנו', taatik: 'אִזַא בִּדַּכּ דֻּכְּתוֹר, אִחְכִּילְנַא', arabic: 'إذا بدك دكتور، احكيلنا', english: 'Iza biddak doktor, ihkilna' },
        { hebrew: 'אל תפחדו, תישארו בבית', taatik: 'לַא תְח\'ַאפוּ, דַ\'לּוּ בִּאל-בֵּית', arabic: 'لا تخافوا، ضلّوا بالبيت', english: 'La tkhafu, dallu bil-beit' },
    ],
}

export const medical: IFieldRoutine = {
    to: '/medical',
    short: 'רפואה',
    name: 'עזרה רפואית לאזרח',
    description: 'איפה כואב, הכרה, מחלות ותרופות, והרגעה עד שהעזרה מגיעה.',
    summary: 'משפטים לטיפול באזרח פצוע או חולה. הם לא מחליפים הכשרה רפואית: פעלו לפי מה שלמדתם, והשפה רק עוזרת.',
    sentences: [
        { hebrew: 'אני חובש', taatik: 'אַנַא מֻסְעִף', arabic: 'أنا مسعف', english: 'Ana mus\'if' },
        { hebrew: 'אני רוצה לעזור לך', taatik: 'בִּדִּי אַסַאעְדַכּ', arabic: 'بدي أساعدك', english: 'Biddi asa\'dak' },
        { hebrew: 'אתה שומע אותי?', taatik: 'סַאמְעֵנִי?', arabic: 'سامعني؟', english: 'Sam\'eni?' },
        { hebrew: 'תפתח את העיניים', taatik: 'אִפְתַח עְיוּנַכּ', arabic: 'افتح عيونك', english: 'Iftah \'yunak' },
        { hebrew: 'איפה כואב לך?', taatik: 'וֵין בּוּגַ\'עַכּ?', arabic: 'وين بوجعك؟', english: 'Wein buja\'ak?' },
        { hebrew: 'אל תזוז', taatik: 'לַא תִתְחַרַּכּ', arabic: 'لا تتحرك', english: 'La titharrak' },
        { hebrew: 'אתה יכול לזוז?', taatik: 'בְּתִאְדַר תִתְחַרַּכּ?', arabic: 'بتقدر تتحرك؟', english: 'Bti\'dar titharrak?' },
        { hebrew: 'תנשום לאט', taatik: 'תְנַפַּס עַלַא מַהְלַכּ', arabic: 'تنفّس على مهلك', english: 'Tnaffas \'ala mahlak' },
        { hebrew: 'מאיזה זמן זה ככה?', taatik: 'מִן אֵימְתַא הֵיכּ?', arabic: 'من إيمتى هيك؟', english: 'Min emta heik?' },
        { hebrew: 'יש לך מחלה?', taatik: 'עִנְדַכּ מַרַד\'?', arabic: 'عندك مرض؟', english: '\'Indak marad?' },
        { hebrew: 'אתה לוקח תרופות?', taatik: 'בְּתוֹח\'וֹד אַדְוְיֶה?', arabic: 'بتوخذ أدوية؟', english: 'Btokhod adwye?' },
        { hebrew: 'יש לך אלרגיה?', taatik: 'עִנְדַכּ חַסַּאסִיֶּה?', arabic: 'عندك حساسية؟', english: '\'Indak hassasiyye?' },
        { hebrew: 'את בהיריון? (לאישה)', taatik: 'אִנְתִי חַאמֶל?', arabic: 'إنتِ حامل؟', english: 'Inti hamel?' },
        { hebrew: 'אל תיתן לו לשתות', taatik: 'לַא תַעְטִיה יִשְרַבּ', arabic: 'لا تعطيه يشرب', english: 'La ta\'tih yishrab' },
        { hebrew: 'האמבולנס בדרך', taatik: 'אִל-אִסְעַאף בִּאל-טַרִיק', arabic: 'الإسعاف بالطريق', english: 'Il-is\'af bit-tariq' },
        { hebrew: 'הכל יהיה בסדר', taatik: 'כֻּל אִשִי רַח יְכּוּן מְנִיח', arabic: 'كل إشي رح يكون منيح', english: 'Kul ishi rah ykun mnih' },
    ],
}

export const fieldRoutines = { mapping, traffic, curfew, medical }
export type FieldRoutineId = keyof typeof fieldRoutines
