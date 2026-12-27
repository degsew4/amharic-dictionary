// מאגר המילים. שורה שמתחילה ב-# פותחת קטגוריה; כל שורה אחרת: אמהרית|עברית|אנגלית
// הוספת מילה: שורה חדשה תחת הקטגוריה המתאימה. התעתיק נוצר אוטומטית.
const WORDS_TEXT = `
# ברכות ונימוס
ሰላም|שלום|hello, peace
ጤና ይስጥልኝ|שלום (ברכה רשמית)|hello (formal greeting)
እንደምን አደርክ|בוקר טוב (לגבר)|good morning (to a man)
እንደምን አደርሽ|בוקר טוב (לאישה)|good morning (to a woman)
እንደምን ዋልክ|צהריים טובים (לגבר)|good afternoon (to a man)
እንደምን ዋልሽ|צהריים טובים (לאישה)|good afternoon (to a woman)
እንደምን አመሸህ|ערב טוב (לגבר)|good evening (to a man)
እንደምን አመሸሽ|ערב טוב (לאישה)|good evening (to a woman)
ደህና እደር|לילה טוב (לגבר)|good night (to a man)
ደህና እደሪ|לילה טוב (לאישה)|good night (to a woman)
እንዴት ነህ|מה שלומך? (לגבר)|how are you? (to a man)
እንዴት ነሽ|מה שלומך? (לאישה)|how are you? (to a woman)
ደህና ነኝ|שלומי טוב|I'm fine
አመሰግናለሁ|תודה|thank you
እባክህ|בבקשה (לגבר)|please (to a man)
እባክሽ|בבקשה (לאישה)|please (to a woman)
ይቅርታ|סליחה|sorry, excuse me
ምንም አይደለም|אין בעד מה, לא נורא|you're welcome, never mind
እንኳን ደህና መጣህ|ברוך הבא|welcome (to a man)
እንኳን ደህና መጣሽ|ברוכה הבאה|welcome (to a woman)
ደህና ሁን|להתראות (לגבר)|goodbye (to a man)
ደህና ሁኚ|להתראות (לאישה)|goodbye (to a woman)
መልካም ቀን|יום טוב|have a good day
መልካም ጉዞ|נסיעה טובה|have a good trip
እንኳን ደስ አለህ|מזל טוב (לגבר)|congratulations (to a man)
እንኳን ደስ አለሽ|מזל טוב (לאישה)|congratulations (to a woman)
አዎ|כן|yes
አይ|לא|no
እሺ|בסדר|okay
ታዲያስ|אהלן, מה נשמע|hey, what's up
ምን አዲስ ነገር አለ?|מה חדש?|what's new?
በጣም አመሰግናለሁ|תודה רבה|thank you very much
እግዚአብሔር ይመስገን|תודה לאל|thank God
እግዚአብሔር ይስጥልኝ|תודה (מילולית: שאלוהים ייתן לך)|thank you (literally: may God give you)
በሰላም ግባ|לך לשלום (לגבר)|get home safely (to a man)
በሰላም ግቢ|לכי לשלום (לאישה)|get home safely (to a woman)
መልካም ዕድል|בהצלחה|good luck
መልካም ልደት|יום הולדת שמח|happy birthday
መልካም በዓል|חג שמח|happy holiday
እንኳን አደረሰህ|חג שמח (ברכת חג לגבר)|happy holiday (to a man)
እንኳን አደረሰሽ|חג שמח (ברכת חג לאישה)|happy holiday (to a woman)
መልካም ምግብ|בתיאבון|enjoy your meal
ስለተዋወቅን ደስ ብሎኛል|נעים להכיר|nice to meet you
ነፍስ ይማር|יהי זכרו ברוך (תנחומים)|may the soul rest (condolences)
እግዚአብሔር ያጽናህ|אלוהים יחזק אותך (תנחומים לגבר)|may God strengthen you (condolences to a man)
ይማርህ|לבריאות (לגבר שהתעטש)|bless you (to a man)
አቶ|מר, אדון|Mr.
ወይዘሮ|גברת (נשואה)|Mrs.
ወይዘሪት|גברת (לא נשואה)|Miss
ይቻላል|אפשר|it is possible
አይቻልም|אי אפשר, אסור|not possible, not allowed
ችግር የለም|אין בעיה|no problem
# משפחה
ቤተሰብ|משפחה|family
እናት|אמא|mother
አባት|אבא|father
ወንድም|אח|brother
እህት|אחות|sister
ልጅ|ילד, ילדה|child
ወንድ ልጅ|בן|son
ሴት ልጅ|בת|daughter
ሕፃን|תינוק|baby
አያት|סבא, סבתא|grandfather, grandmother
የልጅ ልጅ|נכד, נכדה|grandchild
አጎት|דוד|uncle
አክስት|דודה|aunt
ባል|בעל|husband
ሚስት|אישה, רעיה|wife
ሙሽራ|חתן, כלה|groom, bride
ሠርግ|חתונה|wedding
ዘመድ|קרוב משפחה|relative
አማት|חם, חמות|father-in-law, mother-in-law
መንታ|תאומים|twins
ወላጅ|הורה|parent
ወላጆች|הורים|parents
ታላቅ ወንድም|אח גדול|older brother
ታናሽ ወንድም|אח קטן|younger brother
ታላቅ እህት|אחות גדולה|older sister
ታናሽ እህት|אחות קטנה|younger sister
ወንድ አያት|סבא|grandfather
ሴት አያት|סבתא|grandmother
እማዬ|אמא (פנייה)|mom
አባዬ|אבא (פנייה)|dad
የወንድም ልጅ|אחיין, בן או בת של אח|niece or nephew (brother's child)
የእህት ልጅ|אחיין, בן או בת של אחות|niece or nephew (sister's child)
የአጎት ልጅ|בן דוד, בת דוד|cousin (uncle's child)
እንጀራ እናት|אם חורגת|stepmother
እንጀራ አባት|אב חורג|stepfather
ምራት|כלה (אשת הבן)|daughter-in-law
አማች|חתן (קרוב מנישואין)|son-in-law, in-law
ዋርሳ|גיס, גיסה|brother-in-law, sister-in-law
እጮኛ|ארוס, ארוסה|fiancé, fiancée
ጋብቻ|נישואין|marriage
ፍቺ|גירושין, משמעות|divorce, meaning
ወላጅ አልባ|יתום|orphan
ትውልድ|דור|generation
ዘር ማንዘር|שושלת, אבות אבותיו|ancestry
# אנשים
ሰው|אדם, איש|person, human
ወንድ|גבר, זכר|man, male
ሴት|אישה, נקבה|woman, female
ጓደኛ|חבר, חברה|friend
ጎረቤት|שכן|neighbor
እንግዳ|אורח, זר|guest, stranger
ሽማግሌ|זקן, מכובד הקהילה|old man, elder
አሮጊት|זקנה|old woman
ወጣት|צעיר|young person
ሕዝብ|עם|people, nation
ስም|שם|name
ጠላት|אויב|enemy
ንጉሥ|מלך|king
ንግሥት|מלכה|queen
ልጃገረድ|נערה|girl, young woman
ጎረምሳ|נער|teenage boy
ጎልማሳ|מבוגר|adult
ዜጋ|אזרח|citizen
ስደተኛ|פליט, מהגר|refugee, migrant
ቤተ እስራኤል|ביתא ישראל (יהודי אתיופיה)|Beta Israel (Ethiopian Jews)
አይሁዳዊ|יהודי|Jew, Jewish
ኢትዮጵያዊ|אתיופי|Ethiopian (man)
ኢትዮጵያዊት|אתיופית|Ethiopian (woman)
እስራኤላዊ|ישראלי|Israeli (man)
ሀበሻ|חבשי, אתיופי או אריתראי|Habesha
ልዑል|נסיך|prince
ልዕልት|נסיכה|princess
ጀግና|גיבור|hero
ሌባ|גנב|thief
መሪ|מנהיג|leader
አለቃ|בוס, ממונה|boss
ፕሬዝዳንት|נשיא|president
ጠቅላይ ሚኒስትር|ראש ממשלה|prime minister
የአያት ስም|שם משפחה (מילולית: שם הסבא)|surname (literally: grandfather's name)
# גוף האדם
አካል|גוף|body
ራስ|ראש|head
ፀጉር|שיער|hair
ፊት|פנים|face
ዓይን|עין|eye
ጆሮ|אוזן|ear
አፍንጫ|אף|nose
አፍ|פה|mouth
ከንፈር|שפתיים|lip
ጥርስ|שן|tooth
ምላስ|לשון|tongue
አንገት|צוואר|neck
ትከሻ|כתף|shoulder
ደረት|חזה|chest
ጀርባ|גב|back
ሆድ|בטן|belly, stomach
እጅ|יד|hand
ክንድ|זרוע|arm
ጣት|אצבע|finger
ጥፍር|ציפורן|nail (finger)
እግር|רגל|leg, foot
ጉልበት|ברך, כוח|knee, strength
ቆዳ|עור|skin
አጥንት|עצם|bone
ደም|דם|blood
ልብ|לב|heart
ሳንባ|ריאה|lung
ኩላሊት|כליה|kidney
ጉበት|כבד|liver
አንጎል|מוח|brain
ግንባር|מצח|forehead
ቅንድብ|גבה|eyebrow
ጉንጭ|לחי|cheek
አገጭ|סנטר|chin
ጢም|זקן (שיער פנים)|beard
ጉሮሮ|גרון|throat
ክርን|מרפק|elbow
መዳፍ|כף יד|palm (hand)
አውራ ጣት|אגודל|thumb
ወገብ|מותניים, גב תחתון|waist, lower back
ዳሌ|ירך, אגן|hip
ጭን|ירך|thigh
ተረከዝ|עקב|heel
ቁርጭምጭሚት|קרסול|ankle
ጡት|שד|breast
እምብርት|טבור|navel
ጨጓራ|קיבה|stomach (organ)
አንጀት|מעי|intestine
ጡንቻ|שריר|muscle
እንባ|דמעה|tear
ላብ|זיעה|sweat
አእምሮ|מוח, תודעה|mind, brain
ነፍስ|נפש, נשמה|soul
ድምፅ|קול|voice, sound
# בריאות
ጤና|בריאות|health
ሐኪም|רופא|doctor
ነርስ|אחות (מקצוע)|nurse
ሆስፒታል|בית חולים|hospital
መድኃኒት|תרופה|medicine
በሽታ|מחלה|disease, illness
በሽተኛ|חולה|patient, sick person
ሕመም|כאב|pain
ትኩሳት|חום (מחלה)|fever
ሳል|שיעול|cough
ጉንፋን|הצטננות|a cold
ቁስል|פצע|wound
ክትባት|חיסון|vaccine, vaccination
እርጉዝ|בהיריון|pregnant
ፋርማሲ|בית מרקחת|pharmacy
ክሊኒክ|מרפאה|clinic
አምቡላንስ|אמבולנס|ambulance
ራስ ምታት|כאב ראש|headache
የሆድ ሕመም|כאב בטן|stomach ache
የጥርስ ሕመም|כאב שיניים|toothache
ተቅማጥ|שלשול|diarrhea
ትውከት|הקאה|vomiting
ማስታወክ|להקיא|to vomit
ደም ግፊት|לחץ דם|blood pressure
የስኳር በሽታ|סוכרת|diabetes
ካንሰር|סרטן (מחלה)|cancer
ወባ|מלריה|malaria
አስም|אסתמה|asthma
አለርጂ|אלרגיה|allergy
ኢንፌክሽን|זיהום|infection
ስብራት|שבר|fracture
ቃጠሎ|כווייה|burn
መርፌ|זריקה, מחט|injection, needle
ክኒን|כדור, גלולה|pill
ሽሮፕ|סירופ|syrup
ቀዶ ሕክምና|ניתוח|surgery
ሕክምና|טיפול רפואי, רפואה|medical treatment
ምርመራ|בדיקה|examination, test
የደም ምርመራ|בדיקת דם|blood test
የጥርስ ሐኪም|רופא שיניים|dentist
አዋላጅ|מיילדת|midwife
ወሊድ|לידה|childbirth
እርግዝና|היריון|pregnancy
የወር አበባ|מחזור (וסת)|menstruation
ቀጠሮ|תור, פגישה|appointment
የሐኪም ማዘዣ|מרשם רופא|prescription
አካል ጉዳተኛ|אדם עם מוגבלות|person with a disability
ጭንቀት|חרדה, לחץ|anxiety, stress
ድካም|עייפות|tiredness
# מזון ושתייה
ምግብ|אוכל|food
እንጀራ|אינג'רה|injera (flatbread)
ዳቦ|לחם|bread
ወጥ|תבשיל, רוטב|stew, sauce
ሽሮ|שירו (תבשיל קמח חומוס)|shiro (chickpea flour stew)
በርበሬ|פלפל חריף, תבלין ברברה|hot pepper, berbere spice
ሥጋ|בשר|meat
ዶሮ|תרנגולת, עוף|chicken
ዓሣ|דג|fish
እንቁላል|ביצה|egg
ወተት|חלב|milk
አይብ|גבינה|cheese
ቅቤ|חמאה|butter
ዘይት|שמן|oil
ጨው|מלח|salt
ስኳር|סוכר|sugar
ማር|דבש|honey
ሩዝ|אורז|rice
ጤፍ|טף|teff
ስንዴ|חיטה|wheat
ገብስ|שעורה|barley
በቆሎ|תירס|corn
ዱቄት|קמח|flour
ምስር|עדשים|lentils
ሽምብራ|חומוס (גרגירים)|chickpeas
ባቄላ|פול|fava beans
ውሃ|מים|water
ቡና|קפה|coffee
ሻይ|תה|tea
ጭማቂ|מיץ|juice
ጠላ|טלה (בירה ביתית)|tella (home-brewed beer)
ጠጅ|טג' (יין דבש)|tej (honey wine)
ቁርስ|ארוחת בוקר|breakfast
ምሳ|ארוחת צהריים|lunch
እራት|ארוחת ערב|dinner
ዶሮ ወጥ|דורו ווט (תבשיל עוף חריף)|doro wat (spicy chicken stew)
ጥብስ|טיבס (בשר מוקפץ), צלי|tibs, fried or roasted meat
ክትፎ|קיטפו (בשר קצוץ מתובל)|kitfo (seasoned minced beef)
ምስር ወጥ|תבשיל עדשים|lentil stew
በየዓይነቱ|מגש אינג'רה עם תבשילים שונים|assorted dishes on injera
ፍርፍር|פירפיר (אינג'רה קרועה ברוטב)|firfir (torn injera in sauce)
ጎመን ወጥ|תבשיל כרוב או עלים ירוקים|collard greens stew
ሚጥሚጣ|מיטמיטה (תערובת פלפל חריף מאוד)|mitmita (very hot spice mix)
ቆሎ|קולו (גרעיני שעורה קלויים)|kolo (roasted barley snack)
ዳቦ ቆሎ|דבו קולו (כדורי בצק פריכים)|dabo kolo (crunchy dough bites)
ንጥር ቅቤ|חמאה מזוקקת מתובלת|spiced clarified butter
እርጎ|יוגורט, לבן|yogurt
የበሬ ሥጋ|בשר בקר|beef
የበግ ሥጋ|בשר כבש|lamb, mutton
ጥሬ ሥጋ|בשר נא|raw meat
ቋንጣ|בשר מיובש|dried meat
ሾርባ|מרק|soup
ፓስታ|פסטה|pasta
ስፓጌቲ|ספגטי|spaghetti
ፒዛ|פיצה|pizza
ሳንድዊች|כריך|sandwich
ኬክ|עוגה|cake
ብስኩት|ביסקוויט, עוגייה|biscuit
ከረሜላ|סוכרייה|candy
ቸኮላታ|שוקולד|chocolate
አይስክሬም|גלידה|ice cream
ማሽላ|דורה (סורגום)|sorghum
ዳጉሳ|דוחן אצבעות|finger millet
አተር|אפונה|peas
ኦቾሎኒ|בוטנים|peanuts
ሰሊጥ|שומשום|sesame
ተልባ|פשתן|flaxseed
ቅመም|תבלין|spice
ቁንዶ በርበሬ|פלפל שחור|black pepper
ኮረሪማ|הל אתיופי|Ethiopian cardamom
እርድ|כורכום|turmeric
ቀረፋ|קינמון|cinnamon
ቅርንፉድ|ציפורן (תבלין)|clove
ጥቁር አዝሙድ|קצח|nigella, black cumin
ሆምጣጤ|חומץ|vinegar
እርሾ|שמרים, מחמצת|yeast, sourdough starter
ሊጥ|בצק|dough
ቢራ|בירה|beer
አረቄ|ערק, משקה חריף|araki, liquor
ለስላሳ|משקה קל|soft drink
ርሃብ|רעב|hunger
ጥማት|צימאון|thirst
ጣዕም|טעם|taste
# פירות וירקות
ፍራፍሬ|פירות|fruit
አትክልት|ירקות|vegetables
ሙዝ|בננה|banana
ብርቱካን|תפוז|orange (fruit)
ሎሚ|לימון|lemon
ፖም|תפוח עץ|apple
ማንጎ|מנגו|mango
አቮካዶ|אבוקדו|avocado
ወይን|ענבים, יין|grapes, wine
ቲማቲም|עגבנייה|tomato
ሽንኩርት|בצל|onion
ነጭ ሽንኩርት|שום|garlic
ድንች|תפוח אדמה|potato
ካሮት|גזר|carrot
ጎመን|כרוב|cabbage
ዱባ|דלעת|pumpkin
ሰላጣ|סלט, חסה|salad, lettuce
ዝንጅብል|ג'ינג'ר|ginger
ሐብሐብ|אבטיח|watermelon
አናናስ|אננס|pineapple
ፓፓያ|פפאיה|papaya
ዘይቱን|גויאבה|guava
ኮክ|אפרסק|peach
እንጆሪ|תות|strawberry
በለስ|תאנה, צבר|fig, prickly pear
መንደሪን|קלמנטינה|tangerine
ሮማን|רימון|pomegranate
ተምር|תמר|date (fruit)
የወይራ ፍሬ|זית|olive
ኮኮናት|קוקוס|coconut
ቃሪያ|פלפל ירוק חריף|green chili pepper
ስኳር ድንች|בטטה|sweet potato
ቀይ ሥር|סלק|beetroot
ቆስጣ|מנגולד, תרד|chard, spinach
እንጉዳይ|פטרייה|mushroom
ጥቅል ጎመን|כרוב לבן|cabbage (head)
ፍሬ|פרי|fruit (single)
# בית וחפצים
ቤት|בית|house, home
በር|דלת|door
መስኮት|חלון|window
ክፍል|חדר, כיתה|room, class
ወጥ ቤት|מטבח|kitchen
መኝታ ቤት|חדר שינה|bedroom
መታጠቢያ ቤት|חדר רחצה|bathroom
ሽንት ቤት|שירותים|toilet
ጣሪያ|גג, תקרה|roof, ceiling
ግድግዳ|קיר|wall
ወለል|רצפה|floor
ቁልፍ|מפתח, כפתור|key, button
ጠረጴዛ|שולחן|table
ወንበር|כיסא|chair
አልጋ|מיטה|bed
ትራስ|כרית|pillow
ብርድ ልብስ|שמיכה|blanket
መብራት|אור, מנורה|light, lamp
ሻማ|נר|candle
ሳህን|צלחת|plate
ብርጭቆ|כוס זכוכית|glass (for drinking)
ማንኪያ|כף|spoon
ሹካ|מזלג|fork
ቢላ|סכין|knife
ድስት|סיר|pot
ጀበና|ג'בנה (קנקן קפה)|jebena (coffee pot)
ምጣድ|מחבת לאפיית אינג'רה|injera griddle
ሳሙና|סבון|soap
መስታወት|מראה, זכוכית|mirror, glass
ስልክ|טלפון|telephone
ሰዓት|שעון, שעה|clock, hour
ሣጥን|קופסה, ארגז|box, chest
ሳሎን|סלון|living room
ሶፋ|ספה|sofa
ምንጣፍ|שטיח|carpet
መጋረጃ|וילון|curtain
ቁም ሣጥን|ארון|wardrobe
መደርደሪያ|מדף|shelf
ፍራሽ|מזרן|mattress
አንሶላ|סדין|bed sheet
ፎጣ|מגבת|towel
መጥረጊያ|מטאטא|broom
ባልዲ|דלי|bucket
ምድጃ|תנור, כיריים|stove
ማቀዝቀዣ|מקרר|refrigerator
ቴሌቪዥን|טלוויזיה|television
ሬዲዮ|רדיו|radio
ኮምፒውተር|מחשב|computer
ተንቀሳቃሽ ስልክ|טלפון נייד|mobile phone
ባትሪ|סוללה|battery
አምፖል|נורה|light bulb
ኤሌክትሪክ|חשמל|electricity
መቀስ|מספריים|scissors
መዶሻ|פטיש|hammer
ምስማር|מסמר|nail (metal)
መጋዝ|מסור|saw
መጥረቢያ|גרזן|axe
ክር|חוט|thread
ገመድ|חבל|rope
መሰላል|סולם|ladder
ሲኒ|ספל קטן לקפה|small coffee cup
ረከቦት|רקבוט (שולחן כוסות הקפה)|rekebot (coffee cup tray)
ሙቀጫ|מכתש|mortar
ዘነዘና|עלי (של מכתש)|pestle
መሶብ|מסוב (סל קלוע לאינג'רה)|mesob (woven injera basket)
ቅርጫት|סל|basket
ጠርሙስ|בקבוק|bottle
ቆርቆሮ|פח, פחית|tin, can
የጥርስ ብሩሽ|מברשת שיניים|toothbrush
የጥርስ ሳሙና|משחת שיניים|toothpaste
ማበጠሪያ|מסרק|comb
ቆሻሻ መጣያ|פח אשפה|trash can
ግቢ|חצר|yard, compound
አጥር|גדר|fence
ደረጃ|מדרגה, דרגה|stairs, level
ሕንፃ|בניין|building
ጎጆ|בקתה, צריף|hut
ኪራይ|שכירות|rent
አድራሻ|כתובת|address
ስጦታ|מתנה|gift
ብሩሽ|מברשת|brush
ቀዳዳ|חור|hole (small)
ማዕዘን|פינה, זווית|corner
ገላ መታጠብ|מקלחת, רחצה|bath, shower
ጣውላ|קרש, לוח עץ|plank, board
# בגדים
ልብስ|בגד|clothes, garment
ሸሚዝ|חולצה מכופתרת|shirt
ሱሪ|מכנסיים|trousers, pants
ቀሚስ|שמלה|dress
ጫማ|נעל|shoe
ካልሲ|גרב|sock
ኮፍያ|כובע|hat
ካፖርት|מעיל|coat
ቀበቶ|חגורה|belt
ነጠላ|נטלה (צעיף כותנה מסורתי)|netela (traditional cotton shawl)
ጥበብ|רקמת טיבב, חוכמה|tibeb embroidery, wisdom
ቀለበት|טבעת|ring
የአንገት ሐብል|שרשרת|necklace
መነጽር|משקפיים|glasses
ጃንጥላ|מטרייה|umbrella
ሹራብ|סוודר|sweater
ጃኬት|ז'קט|jacket
ከነቴራ|חולצת טי|T-shirt
ጉርድ ቀሚስ|חצאית|skirt
የውስጥ ሱሪ|תחתונים|underwear
ጓንት|כפפה|glove
ክራባት|עניבה|tie
ጋቢ|גאבי (שמיכת כותנה עבה)|gabi (thick cotton wrap)
ሻሽ|מטפחת ראש|headscarf
ቦርሳ|תיק, ארנק|bag, purse
ኪስ|כיס|pocket
የጆሮ ጌጥ|עגיל|earring
አምባር|צמיד|bracelet
ጌጣጌጥ|תכשיטים|jewelry
ጨርቅ|בד|cloth
ጥጥ|כותנה|cotton
ሱፍ|צמר|wool
ቆዳ ጫማ|נעל עור|leather shoe
ነጠላ ጫማ|סנדל, כפכף|sandal, flip-flop
# טבע ומזג אוויר
ፀሐይ|שמש|sun
ጨረቃ|ירח|moon
ኮከብ|כוכב|star
ሰማይ|שמיים|sky
ምድር|ארץ, אדמה|earth, land
ደመና|ענן|cloud
ዝናብ|גשם|rain
ነፋስ|רוח|wind
በረዶ|קרח, שלג, ברד|ice, snow, hail
ሙቀት|חום|heat, warmth
ብርድ|קור|cold (weather)
አየር|אוויר|air
እሳት|אש|fire
ተራራ|הר|mountain
ወንዝ|נהר|river
ባሕር|ים|sea
ሐይቅ|אגם|lake
ደን|יער|forest
በረሃ|מדבר|desert
ዛፍ|עץ|tree
አበባ|פרח|flower
ቅጠል|עלה|leaf
ሣር|דשא, עשב|grass
ሥር|שורש|root
ዘር|זרע|seed
ድንጋይ|אבן|stone
አሸዋ|חול|sand
አፈር|עפר, אדמה|soil
ቀስተ ደመና|קשת בענן|rainbow
መብረቅ|ברק|lightning
ዓለም|עולם|world
አየር ሁኔታ|מזג אוויר|weather
ክረምት|עונת הגשמים|rainy season
በጋ|העונה היבשה|dry season
ጸደይ|אביב|spring (season)
ነጎድጓድ|רעם|thunder
አውሎ ነፋስ|סופה|storm
ጎርፍ|שיטפון|flood
ድርቅ|בצורת|drought
ጭጋግ|ערפל|fog
ጥላ|צל|shade, shadow
ብርሃን|אור|light
ጨለማ|חושך|darkness
ጭስ|עשן|smoke
አመድ|אפר|ash
አቧራ|אבק|dust
ጭቃ|בוץ|mud
ምንጭ|מעיין, מקור|spring (water), source
ፏፏቴ|מפל|waterfall
ደሴት|אי|island
ሸለቆ|עמק|valley
ሜዳ|מישור, שדה|plain, field
ገደል|צוק, תהום|cliff
ዋሻ|מערה|cave
ኮረብታ|גבעה|hill
እሳተ ገሞራ|הר געש|volcano
የመሬት መንቀጥቀጥ|רעידת אדמה|earthquake
መሬት|אדמה, קרקע|ground, land
ቅርንጫፍ|ענף, סניף|branch
እሾህ|קוץ|thorn
ጽጌረዳ|ורד|rose
አደይ አበባ|אדיי אבבה (פרח צהוב של ראש השנה האתיופי)|adey abeba (yellow New Year daisy)
ዋርካ|פיקוס, שקמה|sycamore fig tree
ባሕር ዛፍ|אקליפטוס|eucalyptus
ማሳ|שדה מעובד|farm field
መከር|קציר|harvest
ዓባይ|הנילוס הכחול|the Blue Nile
ውቅያኖስ|אוקיינוס|ocean
አለት|סלע|rock
እንጨት|עץ (חומר)|wood
የአትክልት ቦታ|גינה|garden
ተክል|צמח|plant
ጉድጓድ|בור, באר|pit, hole
የባሕር ዳርቻ|חוף הים|beach
ሽታ|ריח|smell
ጩኸት|צעקה, רעש|shout, noise
# בעלי חיים
እንስሳ|בעל חיים|animal
ውሻ|כלב|dog
ድመት|חתול|cat
ላም|פרה|cow
በሬ|שור|ox
በግ|כבשה|sheep
ፍየል|עז|goat
ፈረስ|סוס|horse
አህያ|חמור|donkey
ግመል|גמל|camel
አንበሳ|אריה|lion
ነብር|נמר|leopard, tiger
ዝሆን|פיל|elephant
ቀጭኔ|ג'ירפה|giraffe
ጅብ|צבוע|hyena
ዝንጀሮ|קוף, בבון|monkey, baboon
ጥንቸል|ארנב|rabbit
አይጥ|עכבר|mouse, rat
እባብ|נחש|snake
ወፍ|ציפור|bird
ንስር|נשר, עיט|eagle
እርግብ|יונה|dove, pigeon
ንብ|דבורה|bee
ዝንብ|זבוב|fly (insect)
ቢራቢሮ|פרפר|butterfly
ጉንዳን|נמלה|ant
ሸረሪት|עכביש|spider
ዓሣማ|חזיר|pig
በቅሎ|פרד, פרדה|mule
ጥጃ|עגל|calf
ጊደር|עגלה (פרה צעירה)|heifer
ግልገል|גדי, טלה|kid, lamb
ቀበሮ|שועל|fox
ተኩላ|זאב|wolf
ድብ|דוב|bear
ጦጣ|קוף|monkey
ጭላዳ|ג'לדה (קוף אתיופי)|gelada
ዋልያ|יעל חבשי (ואליה)|walia ibex
ጉማሬ|היפופוטם|hippopotamus
አውራሪስ|קרנף|rhinoceros
አዞ|תנין|crocodile
ኤሊ|צב|turtle
እንሽላሊት|לטאה|lizard
እንቁራሪት|צפרדע|frog
የሜዳ አህያ|זברה|zebra
አጋዘን|אייל, אנטילופה|deer, antelope
አቦ ሸማኔ|ברדלס|cheetah
አነር|נמר, חתול בר|leopard, wildcat
ጃርት|דורבן, קיפוד|porcupine
አይጠሞጎጥ|חולדה|rat
የሌሊት ወፍ|עטלף|bat
አውራ ዶሮ|תרנגול|rooster
ጫጩት|אפרוח|chick
ዳክዬ|ברווז|duck
ጉጉት|ינשוף|owl
ቁራ|עורב|crow, raven
በቀቀን|תוכי|parrot
ሰጎን|יען|ostrich
ጆፌ አሞራ|נשר (אוכל נבלות)|vulture
ጊንጥ|עקרב|scorpion
ትንኝ|יתוש קטן, ברחש|gnat, mosquito
አንበጣ|ארבה, חגב|locust, grasshopper
ምስጥ|טרמיט|termite
ትል|תולעת|worm
ቅማል|כינה|louse
ቁንጫ|פרעוש|flea
በረሮ|תיקן, ג'וק|cockroach
ዓሣ ነባሪ|לווייתן|whale
ክንፍ|כנף|wing
ጅራት|זנב|tail
ቀንድ|קרן|horn
ላባ|נוצה|feather
ከብት|בקר, מקנה|cattle
# צבעים
ቀለም|צבע, דיו|color, ink
ነጭ|לבן|white
ጥቁር|שחור|black
ቀይ|אדום|red
ሰማያዊ|כחול|blue
አረንጓዴ|ירוק|green
ቢጫ|צהוב|yellow
ብርቱካናማ|כתום|orange (color)
ሐምራዊ|סגול|purple
ቡናማ|חום (צבע)|brown
ግራጫ|אפור|gray
ሮዝ|ורוד|pink
ወርቃማ|זהוב|golden
ብርማ|כסוף|silvery
ደማቅ|בהיר, עז|bright, vivid
ጠይም|שחום|brown-skinned, tan
# מספרים
ዜሮ|אפס|zero
አንድ|אחת, אחד|one
ሁለት|שתיים, שניים|two
ሦስት|שלוש, שלושה|three
አራት|ארבע, ארבעה|four
አምስት|חמש, חמישה|five
ስድስት|שש, שישה|six
ሰባት|שבע, שבעה|seven
ስምንት|שמונה|eight
ዘጠኝ|תשע, תשעה|nine
አሥር|עשר, עשרה|ten
አሥራ አንድ|אחת עשרה|eleven
አሥራ ሁለት|שתים עשרה|twelve
ሃያ|עשרים|twenty
ሠላሳ|שלושים|thirty
አርባ|ארבעים|forty
ሃምሳ|חמישים|fifty
ስልሳ|שישים|sixty
ሰባ|שבעים|seventy
ሰማንያ|שמונים|eighty
ዘጠና|תשעים|ninety
መቶ|מאה|hundred
ሺህ|אלף|thousand
ሚሊዮን|מיליון|million
ግማሽ|חצי|half
መጀመሪያ|ראשון, התחלה|first, beginning
አሥራ ሦስት|שלוש עשרה|thirteen
አሥራ አራት|ארבע עשרה|fourteen
አሥራ አምስት|חמש עשרה|fifteen
አሥራ ስድስት|שש עשרה|sixteen
አሥራ ሰባት|שבע עשרה|seventeen
አሥራ ስምንት|שמונה עשרה|eighteen
አሥራ ዘጠኝ|תשע עשרה|nineteen
ሃያ አንድ|עשרים ואחת|twenty-one
ሁለት መቶ|מאתיים|two hundred
ሁለት ሺህ|אלפיים|two thousand
አንደኛ|ראשון (במקום ראשון)|first (rank)
ሁለተኛ|שני|second
ሦስተኛ|שלישי|third
አራተኛ|רביעי|fourth
አምስተኛ|חמישי|fifth
ስድስተኛ|שישי|sixth
ሰባተኛ|שביעי|seventh
ስምንተኛ|שמיני|eighth
ዘጠነኛ|תשיעי|ninth
አሥረኛ|עשירי|tenth
የመጨረሻ|אחרון|last
ሩብ|רבע|quarter
ሲሶ|שליש|a third
ቁጥር|מספר|number
እጥፍ|כפול|double
# זמן
ጊዜ|זמן|time
ደቂቃ|דקה|minute
ቀን|יום|day
ሳምንት|שבוע|week
ወር|חודש|month
ዓመት|שנה|year
ዛሬ|היום|today
ትናንት|אתמול|yesterday
ነገ|מחר|tomorrow
አሁን|עכשיו|now
በኋላ|אחר כך|later, afterwards
ጠዋት|בוקר|morning
ከሰዓት በኋላ|אחר הצהריים|afternoon
ማታ|ערב|evening
ሌሊት|לילה|night
ሁልጊዜ|תמיד|always
አንዳንድ ጊዜ|לפעמים|sometimes
እሑድ|יום ראשון|Sunday
ሰኞ|יום שני|Monday
ማክሰኞ|יום שלישי|Tuesday
ረቡዕ|יום רביעי|Wednesday
ሐሙስ|יום חמישי|Thursday
ዓርብ|יום שישי|Friday
ቅዳሜ|שבת, יום שבת|Saturday
ሰከንድ|שנייה|second (time)
ዘመን|תקופה, עידן|era
ዕድሜ|גיל|age
ቀን መቁጠሪያ|לוח שנה|calendar
ከትናንት ወዲያ|שלשום|the day before yesterday
ከነገ ወዲያ|מחרתיים|the day after tomorrow
ዛሬ ማታ|הערב|tonight
ባለፈው ሳምንት|בשבוע שעבר|last week
የሚቀጥለው ሳምንት|השבוע הבא|next week
አምና|אשתקד, השנה שעברה|last year
ዘንድሮ|השנה|this year
ወዲያውኑ|מייד|immediately
ገና|עדיין, עוד לא|still, not yet
ቀድሞ|פעם, מקודם|formerly, earlier
በቅርቡ|בקרוב, לאחרונה|soon, recently
ቶሎ|מהר|quickly
ዘወትር|תמיד, בקביעות|always, regularly
በየቀኑ|כל יום|every day
ንጋት|שחר|dawn
እኩለ ቀን|חצות היום|noon
እኩለ ሌሊት|חצות הלילה|midnight
መስከረም|מסקרם (חודש 1, מ־11 בספטמבר בערך)|Meskerem (month 1, from about 11 September)
ጥቅምት|טיקימט (חודש 2)|Tikimt (month 2)
ኅዳር|הידר (חודש 3)|Hidar (month 3)
ታኅሣሥ|טהסס (חודש 4)|Tahsas (month 4)
ጥር|טיר (חודש 5)|Tir (month 5)
የካቲት|יקטיט (חודש 6)|Yekatit (month 6)
መጋቢት|מגביט (חודש 7)|Megabit (month 7)
ሚያዝያ|מיאזיה (חודש 8)|Miyazya (month 8)
ግንቦት|גינבוט (חודש 9)|Ginbot (month 9)
ሰኔ|סנה (חודש 10)|Sene (month 10)
ሐምሌ|המלה (חודש 11)|Hamle (month 11)
ነሐሴ|נהסה (חודש 12)|Nehase (month 12)
ጳጉሜን|פגומן (חודש 13, 5 או 6 ימים)|Pagumen (month 13, 5 or 6 days)
ማለዳ|בוקר מוקדם|early morning
መጨረሻ|סוף|end
የበጋ ወቅት|עונת הקיץ|summer season
ወቅት|עונה, תקופה|season
# לימודים
ትምህርት|לימוד, שיעור|education, lesson
ትምህርት ቤት|בית ספר|school
ዩኒቨርሲቲ|אוניברסיטה|university
መምህር|מורה|teacher
ተማሪ|תלמיד|student
መጽሐፍ|ספר|book
ደብተር|מחברת|notebook
እርሳስ|עיפרון|pencil
እስክሪብቶ|עט|pen
ወረቀት|נייר|paper
ፊደል|אות, אלפבית|letter, alphabet
ቃል|מילה|word
ቋንቋ|שפה|language
አማርኛ|אמהרית|Amharic
ዕብራይስጥ|עברית|Hebrew
እንግሊዝኛ|אנגלית|English
ጥያቄ|שאלה|question
መልስ|תשובה|answer
ፈተና|מבחן|exam, test
ታሪክ|סיפור, היסטוריה|story, history
ሒሳብ|מתמטיקה, חשבון|mathematics, arithmetic
ሳይንስ|מדע|science
መዝገበ ቃላት|מילון|dictionary
ሙአለ ሕፃናት|גן ילדים|kindergarten
ኮሌጅ|מכללה|college
ሰሌዳ|לוח (כיתה)|blackboard
ጠመኔ|גיר|chalk
ላጲስ|מחק|eraser
ማስመሪያ|סרגל|ruler
ገጽ|עמוד, דף|page
ዓረፍተ ነገር|משפט (בדקדוק)|sentence
ሰዋስው|דקדוק|grammar
ትርጉም|תרגום, משמעות|translation, meaning
ተርጓሚ|מתרגם|translator
ግጥም|שיר, שירה|poem
ተረት|אגדה, מעשייה|fable, folktale
ምሳሌ|דוגמה, משל|example, parable
ልምምድ|תרגול|practice
የቤት ሥራ|שיעורי בית|homework
ውጤት|תוצאה, ציון|result, grade
እውቀት|ידע|knowledge
ጥናት|מחקר, לימוד|study, research
ጋዜጣ|עיתון|newspaper
ዜና|חדשות|news
ጂኦግራፊ|גאוגרפיה|geography
ሥነ ጽሑፍ|ספרות|literature
ዲግሪ|תואר אקדמי, מעלה|degree
# עבודה ומקצועות
ሥራ|עבודה|work, job
ሠራተኛ|עובד|worker, employee
ገበሬ|חקלאי|farmer
ነጋዴ|סוחר|merchant
ሾፌር|נהג|driver
ፖሊስ|שוטר, משטרה|police officer, police
ወታደር|חייל|soldier
ጠበቃ|עורך דין|lawyer
ዳኛ|שופט|judge
መሐንዲስ|מהנדס|engineer
ጸሐፊ|סופר, מזכיר|writer, secretary
ዘፋኝ|זמר|singer
ጋዜጠኛ|עיתונאי|journalist
አናጢ|נגר|carpenter
ልብስ ሰፊ|חייט|tailor
ደመወዝ|משכורת|salary
ስብሰባ|ישיבה, אסיפה|meeting
ሥራ አስኪያጅ|מנהל|manager
ሥራ አጥ|מובטל|unemployed
ሥራ ፈላጊ|מחפש עבודה|job seeker
ቢሮ|משרד|office
ፋብሪካ|מפעל|factory
ኩባንያ|חברה (עסק)|company
ቀጣሪ|מעסיק|employer
ውል|חוזה|contract
ምግብ አብሳይ|טבח|cook
አስተናጋጅ|מלצר|waiter
ጽዳት ሠራተኛ|עובד ניקיון|cleaner
ጥበቃ|שמירה, מאבטח|security guard
እረኛ|רועה|shepherd
ግንበኛ|בנאי|builder, mason
ሸማኔ|אורג|weaver
አንጥረኛ|צורף, נפח|smith
ሸክላ ሠሪ|קדר|potter
ኤሌክትሪሲያን|חשמלאי|electrician
ሜካኒክ|מכונאי|mechanic
አብራሪ|טייס|pilot
ሠዓሊ|צייר|painter (artist)
ተዋናይ|שחקן (תאטרון)|actor
ሳይንቲስት|מדען|scientist
ፖለቲከኛ|פוליטיקאי|politician
ዓሣ አጥማጅ|דייג|fisherman
አዳኝ|צייד, מושיע|hunter, savior
ፀጉር አስተካካይ|ספר|barber
ሙያ|מקצוע|profession
እረፍት|מנוחה, חופשה|rest, break
# קניות וכסף
ገንዘብ|כסף|money
ገበያ|שוק|market
ሱቅ|חנות|shop, store
ዋጋ|מחיר|price
ርካሽ|זול|cheap
ውድ|יקר|expensive
ባንክ|בנק|bank
ደረሰኝ|קבלה|receipt
ብር|ביר (מטבע אתיופי), כסף (מתכת)|birr (Ethiopian currency), silver
ወርቅ|זהב|gold
ዕቃ|חפץ, סחורה|object, goods
ሳንቲም|מטבע|coin
ክፍያ|תשלום|payment
ዕዳ|חוב|debt
ብድር|הלוואה|loan
ግብር|מס|tax
ቅናሽ|הנחה|discount
ሂሳብ|חשבון|bill, account
ቼክ|צ'ק|check (bank)
ጥሬ ገንዘብ|מזומן|cash
ዝርዝር|כסף קטן, רשימה, פירוט|change (coins), list, detail
ትርፍ|רווח|profit
ኪሳራ|הפסד|loss
ንግድ|מסחר|trade
ደንበኛ|לקוח|customer
ሻጭ|מוכר|seller
ገዢ|קונה|buyer
ሀብት|עושר|wealth
ድህነት|עוני|poverty
ኪሎ|קילו|kilo
ሊትር|ליטר|liter
ሜትር|מטר|meter
ክብደት|משקל|weight
መጠን|כמות, גודל|amount, size
ቁመት|גובה (של אדם)|height
ርዝመት|אורך|length
# תחבורה ונסיעות
መኪና|מכונית|car
አውቶቡስ|אוטובוס|bus
ባቡር|רכבת|train
አውሮፕላን|מטוס|airplane
ብስክሌት|אופניים|bicycle
መርከብ|אונייה|ship
መንገድ|דרך, כביש|road, way
ጉዞ|מסע, נסיעה|journey, trip
ቲኬት|כרטיס|ticket
ፓስፖርት|דרכון|passport
ሻንጣ|מזוודה|suitcase
ካርታ|מפה|map
ድልድይ|גשר|bridge
ቀኝ|ימין|right (side)
ግራ|שמאל|left (side)
ቀጥታ|ישר|straight, direct
ታክሲ|מונית|taxi
ሚኒባስ|מיניבוס|minibus
የጭነት መኪና|משאית|truck
ሞተር ሳይክል|אופנוע|motorcycle
ጀልባ|סירה|boat
ጋሪ|עגלה|cart
አውሮፕላን ማረፊያ|שדה תעופה|airport
አውቶቡስ ማቆሚያ|תחנת אוטובוס|bus stop
ጣቢያ|תחנה|station
ነዳጅ|דלק|fuel
ጎማ|גלגל, צמיג|tire, wheel
አደጋ|תאונה, סכנה|accident, danger
መንጃ ፈቃድ|רישיון נהיגה|driver's license
ቪዛ|אשרה, ויזה|visa
ድንበር|גבול|border
ተጓዥ|נוסע|traveler
ጎብኚ|מבקר, תייר|visitor, tourist
ርቀት|מרחק|distance
# מקומות ועיר
ከተማ|עיר|city
መንደር|כפר|village
አገር|מדינה, ארץ|country
ኢትዮጵያ|אתיופיה|Ethiopia
እስራኤል|ישראל|Israel
ኢየሩሳሌም|ירושלים|Jerusalem
አዲስ አበባ|אדיס אבבה (פרח חדש)|Addis Ababa (new flower)
ምግብ ቤት|מסעדה|restaurant
ሆቴል|מלון|hotel
ቤተ መጻሕፍት|ספרייה|library
አደባባይ|כיכר|public square
ሙዚየም|מוזאון|museum
ሰሜን|צפון|north
ደቡብ|דרום|south
ምሥራቅ|מזרח|east
ምዕራብ|מערב|west
ፖስታ ቤት|דואר|post office
ፖሊስ ጣቢያ|תחנת משטרה|police station
ኤምባሲ|שגרירות|embassy
ፍርድ ቤት|בית משפט|court
እስር ቤት|בית סוהר|prison
ቤተ መንግሥት|ארמון|palace
ቤተ ክርስቲያን|כנסייה|church
መስጊድ|מסגד|mosque
ምኵራብ|בית כנסת|synagogue
መቅደስ|מקדש|temple, sanctuary
መናፈሻ|פארק|park
ሲኒማ|קולנוע|cinema
ስታዲየም|אצטדיון|stadium
ቡና ቤት|בר, בית קפה|bar, café
ዳቦ ቤት|מאפייה|bakery
ልብስ መደብር|חנות בגדים|clothing store
መቃብር|קבר, בית קברות|grave, cemetery
ሐውልት|פסל, אנדרטה|statue, monument
ገጠር|אזור כפרי|countryside
ሰፈር|שכונה|neighborhood
ዋና ከተማ|עיר בירה|capital city
ክልል|מחוז, אזור|region
ወረዳ|נפה, רובע|district
ጎንደር|גונדר|Gondar
አክሱም|אקסום|Axum
ላሊበላ|לליבלה|Lalibela
ባሕር ዳር|בהיר דאר, חוף ים|Bahir Dar, seashore
ትግራይ|תיגראי|Tigray
ጣና ሐይቅ|אגם טאנה|Lake Tana
አፍሪካ|אפריקה|Africa
አውሮፓ|אירופה|Europe
እስያ|אסיה|Asia
አሜሪካ|אמריקה|America
ቦታ|מקום|place
ጎዳና|רחוב, שדרה|street, avenue
አነስተኛ ከተማ|עיירה|town
# אמונה ומסורת
እግዚአብሔር|אלוהים|God
ጸሎት|תפילה|prayer
ሰንበት|שבת, יום מנוחה|Sabbath, day of rest
በዓል|חג|holiday, festival
ጾም|צום|fast (from food)
ካህን|כוהן דת|priest
መጽሐፍ ቅዱስ|כתבי הקודש|Bible, holy scripture
ነቢይ|נביא|prophet
በረከት|ברכה|blessing
ሕግ|חוק|law
ባህል|תרבות, מסורת|culture, tradition
ሰላምታ|דרישת שלום, ברכה|greeting
አምላክ|אל|God, deity
ኦሪት|תורה, חמשת חומשי תורה|Torah, Pentateuch
ሙሴ|משה|Moses
አብርሃም|אברהם|Abraham
ይስሐቅ|יצחק|Isaac
ያዕቆብ|יעקב|Jacob
ዳዊት|דוד, ספר תהילים|David, Psalms
ሰሎሞን|שלמה|Solomon
ንግሥተ ሳባ|מלכת שבא|Queen of Sheba
ቄስ|קייס, כומר|kes, priest
መነኩሴ|נזיר|monk
ስግድ|סיגד (חג ביתא ישראל)|Sigd (Beta Israel holiday)
ፋሲካ|פסח, פסחא|Passover, Easter
እንቁጣጣሽ|אנקוטטש (ראש השנה האתיופי)|Enkutatash (Ethiopian New Year)
መስቀል|צלב, חג המסקל|cross, Meskel festival
ጥምቀት|טימקט (חג ההתגלות), טבילה|Timkat (Epiphany), baptism
የገና በዓል|חג המולד|Christmas
ዒድ|עיד (חג מוסלמי)|Eid
ይሁዲነት|יהדות|Judaism
ክርስትና|נצרות|Christianity
እስልምና|אסלאם|Islam
ሃይማኖት|דת|religion
መልአክ|מלאך|angel
ሰይጣን|שטן|Satan, devil
ገነት|גן עדן|paradise
ሲኦል|גיהינום|hell
ኃጢአት|חטא|sin
ይቅር ባይነት|סלחנות|forgiveness
ተአምር|נס|miracle
ቃል ኪዳን|ברית|covenant
ግርዛት|מילה (ברית מילה)|circumcision
ቀብር|קבורה, לוויה|burial, funeral
ለቅሶ|אבל, בכי|mourning, crying
የቡና ሥነ ሥርዓት|טקס הקפה|coffee ceremony
እስክስታ|אסקסטה (ריקוד כתפיים)|eskista (shoulder dance)
ክራር|קראר (נבל קטן)|krar (lyre)
ማሲንቆ|מסינקו (כינור חד־מיתרי)|masinko (one-stringed fiddle)
ከበሮ|תוף|drum
ዋሽንት|חליל|washint (flute)
ግዕዝ|געז|Ge'ez
# רגשות ותכונות
ፍቅር|אהבה|love
ደስታ|שמחה|happiness, joy
ሐዘን|צער, אבל|sorrow, mourning
ፍርሃት|פחד|fear
ቁጣ|כעס|anger
ተስፋ|תקווה|hope
እምነት|אמונה, אמון|faith, trust
ናፍቆት|געגוע|longing
ሰላማዊ|שליו|peaceful
ጎበዝ|חכם, מוכשר|clever, talented
ሰነፍ|עצלן|lazy
ደግ|טוב לב|kind
ክፉ|רע|evil, bad
ደፋር|אמיץ|brave
ሐቀኛ|ישר, הגון|honest
እውነት|אמת|truth
ውሸት|שקר|lie
ሕልም|חלום|dream
ጥላቻ|שנאה|hatred
ቅናት|קנאה|jealousy
ሀፍረት|בושה|shame
ኩራት|גאווה|pride
ትዕግሥት|סבלנות|patience
ትሑት|עניו|humble
ታጋሽ|סבלן|patient
ታታሪ|חרוץ|hardworking
ብልህ|נבון|wise
ሞኝ|טיפש|foolish
ውሸታም|שקרן|liar
ፈሪ|פחדן|coward
ስስታም|קמצן, חמדן|stingy, greedy
ለጋስ|נדיב|generous
ኩሩ|גאה|proud
ዝምተኛ|שתקן|quiet, silent (person)
ወሬኛ|רכלן, פטפטן|gossip, chatterbox
እብድ|משוגע|crazy
ደስተኛ|שמח|happy
ብቸኛ|בודד, יחיד|lonely, only
ምስጋና|תודה, הודיה|thanks, gratitude
ምኞት|משאלה|wish
ፍላጎት|רצון, צורך|desire, need
ሐሳብ|רעיון, מחשבה|idea, thought
ትዝታ|זיכרון, נוסטלגיה|memory, nostalgia
ድፍረት|אומץ|courage
አክብሮት|כבוד|respect
ነፃነት|חופש|freedom
ፍትሕ|צדק|justice
ዕድል|מזל, הזדמנות|luck, chance
ችግር|בעיה|problem
ሕይወት|חיים|life
ሞት|מוות|death
ጦርነት|מלחמה|war
ድል|ניצחון|victory
አንድነት|אחדות|unity
ምሥጢር|סוד|secret
# תארים
ትልቅ|גדול|big
ትንሽ|קטן, מעט|small, a little
ረጅም|ארוך, גבוה|long, tall
አጭር|קצר, נמוך|short
አዲስ|חדש|new
አሮጌ|ישן|old (thing)
ጥሩ|טוב|good
መጥፎ|רע, גרוע|bad
ቆንጆ|יפה|beautiful
ሙቅ|חם|hot, warm
ቀዝቃዛ|קר|cold
ከባድ|כבד, קשה|heavy, difficult
ቀላል|קל|light, easy
ፈጣን|מהיר|fast
ቀርፋፋ|איטי|slow
ንጹሕ|נקי|clean
ቆሻሻ|מלוכלך, אשפה|dirty, garbage
ጣፋጭ|טעים, מתוק|tasty, sweet
መራራ|מר|bitter
ጠንካራ|חזק|strong
ደካማ|חלש|weak
ሀብታም|עשיר|rich
ድሃ|עני|poor
ክፍት|פתוח|open
ዝግ|סגור|closed
ሙሉ|מלא|full
ባዶ|ריק|empty
ወፍራም|שמן, עבה|fat, thick
ቀጭን|רזה, דק|thin
ትክክል|נכון|correct
ስህተት|טעות|mistake
ሰፊ|רחב|wide
ጠባብ|צר|narrow
ጥልቅ|עמוק|deep
ከፍተኛ|גבוה, עליון|high
ዝቅተኛ|נמוך|low
እርጥብ|רטוב|wet
ደረቅ|יבש|dry
ሻካራ|מחוספס|rough
ስለታም|חד|sharp
ክብ|עגול|round
ቅርብ|קרוב|near
ሩቅ|רחוק|far
ቀደምት|קדום|ancient
ልዩ|מיוחד, שונה|special, different
ተመሳሳይ|דומה, זהה|similar, same
ዋና|ראשי, שחייה|main, swimming
አስፈላጊ|חשוב, נחוץ|important, necessary
ጠቃሚ|מועיל|useful
አደገኛ|מסוכן|dangerous
አስቸጋሪ|קשה, בעייתי|difficult
ውብ|יפהפה|gorgeous
አስቀያሚ|מכוער|ugly
ትኩስ|חם, טרי|hot, fresh
ጥሬ|נא, לא מבושל|raw
የበሰለ|מבושל, בשל|cooked, ripe
ጨዋማ|מלוח|salty
ጎምዛዛ|חמוץ|sour
የሚያቃጥል|חריף, צורב|spicy, burning
ነፃ|חופשי, חינם|free
ታዋቂ|מפורסם|famous
አስቂኝ|מצחיק|funny
ጤናማ|בריא|healthy
የታመመ|חולה|ill
ሕያው|חי|alive
ሙት|מת|dead
ዕውር|עיוור|blind
ደንቆሮ|חירש|deaf
ብርቱ|חזק, נמרץ|strong, vigorous
ጸጥተኛ|שקט|calm, quiet
እውነተኛ|אמיתי|true, real
የተሳሳተ|שגוי|wrong
አሳዛኝ|עצוב|sad
ያዘነ|עצוב (אדם)|sad (person)
አስተማማኝ|אמין, בטוח|safe, reliable
ቀዳማዊ|ראשון (בשושלת)|the first (of rulers)
ከንቱ|לשווא, חסר ערך|vain, worthless
# פעלים (עבר, הוא)
በላ|אכל|ate (to eat)
ጠጣ|שתה|drank (to drink)
ተኛ|ישן|slept (to sleep)
ነቃ|התעורר|woke up (to wake up)
ሄደ|הלך|went (to go)
መጣ|בא|came (to come)
ሮጠ|רץ|ran (to run)
ቆመ|עמד|stood (to stand)
ተቀመጠ|ישב|sat (to sit)
አየ|ראה|saw (to see)
ሰማ|שמע|heard (to hear)
ተናገረ|דיבר|spoke (to speak)
አለ|אמר|said (to say)
ጠየቀ|שאל, ביקש|asked (to ask)
መለሰ|ענה, החזיר|answered, returned (to answer, to return)
አነበበ|קרא|read (to read)
ጻፈ|כתב|wrote (to write)
ተማረ|למד|learned (to learn)
አስተማረ|לימד|taught (to teach)
አወቀ|ידע|knew (to know)
አሰበ|חשב|thought (to think)
ረሳ|שכח|forgot (to forget)
አስታወሰ|נזכר, הזכיר|remembered, reminded (to remember, to remind)
ወደደ|אהב, חיבב|liked, loved (to like, to love)
አፈቀረ|אהב, התאהב|loved, fell in love (to love)
ጠላ|שנא|hated (to hate)
ፈለገ|רצה, חיפש|wanted, looked for (to want, to look for)
አገኘ|מצא, השיג|found, got (to find, to get)
ሰጠ|נתן|gave (to give)
ወሰደ|לקח|took (to take)
ገዛ|קנה|bought (to buy)
ሸጠ|מכר|sold (to sell)
ከፈተ|פתח|opened (to open)
ዘጋ|סגר|closed (to close)
ገባ|נכנס|entered (to enter)
ወጣ|יצא, עלה|went out, went up (to go out, to go up)
ወረደ|ירד|went down (to go down)
ሠራ|עבד, עשה|worked, made (to work, to make)
ረዳ|עזר|helped (to help)
ተጫወተ|שיחק, שוחח|played, chatted (to play, to chat)
ዘፈነ|שר|sang (to sing)
ጨፈረ|רקד|danced (to dance)
ሳቀ|צחק|laughed (to laugh)
አለቀሰ|בכה|cried (to cry)
ታጠበ|התרחץ|washed oneself (to wash oneself)
አጠበ|שטף, כיבס|washed (to wash)
ለበሰ|לבש|wore (to wear)
ቆረጠ|חתך|cut (to cut)
ጀመረ|התחיל|started (to start)
ጨረሰ|סיים|finished (to finish)
ጠበቀ|חיכה, שמר|waited, kept (to wait, to keep)
ላከ|שלח|sent (to send)
ተወለደ|נולד|was born (to be born)
ሞተ|מת|died (to die)
ኖረ|חי, גר|lived (to live)
አገባ|התחתן|got married (to get married)
ተነሣ|קם|got up (to get up)
ሆነ|היה, נעשה|became (to become)
ነበረ|היה|was, existed
ቻለ|יכול היה, הצליח|was able (can)
ሞከረ|ניסה|tried (to try)
ተጠቀመ|השתמש|used (to use)
አመጣ|הביא|brought (to bring)
አሳየ|הראה|showed (to show)
ነገረ|סיפר, אמר ל־|told (to tell)
ጠራ|קרא ל־, הזמין|called (to call)
ደወለ|צלצל, טלפן|phoned (to phone)
ተረጎመ|תרגם|translated (to translate)
ገባው|הבין (מילולית: נכנס לו)|understood (to understand)
አመነ|האמין|believed (to believe)
ፈራ|פחד|feared (to be afraid)
ተቆጣ|כעס|got angry (to get angry)
ናፈቀ|התגעגע|missed, longed (to miss)
ሳመ|נישק|kissed (to kiss)
አቀፈ|חיבק|hugged (to hug)
መታ|היכה|hit (to hit)
ሰረቀ|גנב|stole (to steal)
ዋሸ|שיקר|lied (to lie)
ይቅር አለ|סלח|forgave (to forgive)
አመሰገነ|הודה, שיבח|thanked (to thank)
ጸለየ|התפלל|prayed (to pray)
ጾመ|צם|fasted (to fast)
አበሰለ|בישל|cooked (to cook)
ጋገረ|אפה|baked (to bake)
ጠበሰ|טיגן, צלה|fried, roasted (to fry)
ቀቀለ|הרתיח, בישל במים|boiled (to boil)
አፈሰሰ|שפך|poured, spilled (to pour)
ሞላ|מילא, התמלא|filled (to fill)
ሰበረ|שבר|broke (to break)
ጠገነ|תיקן|repaired (to repair)
ገነባ|בנה|built (to build)
ሰፋ|תפר|sewed (to sew)
ጠረገ|טאטא, ניגב|swept, wiped (to sweep)
አጸዳ|ניקה|cleaned (to clean)
ነዳ|נהג|drove (to drive)
በረረ|עף, טס|flew (to fly)
ዋኘ|שחה|swam (to swim)
ዘለለ|קפץ|jumped (to jump)
ወደቀ|נפל|fell (to fall)
ጣለ|הפיל, זרק|dropped, threw away (to drop)
ወረወረ|השליך|threw (to throw)
ያዘ|החזיק, תפס|held, caught (to hold)
ለቀቀ|שחרר, עזב|released, left (to release)
ጎተተ|משך|pulled (to pull)
ገፋ|דחף|pushed (to push)
ተሸከመ|נשא, סחב|carried (to carry)
አስቀመጠ|הניח|put (to put)
ደበቀ|הסתיר|hid (to hide)
ጠፋ|אבד, נעלם|got lost, vanished (to get lost)
አጠፋ|כיבה, הרס|turned off, destroyed (to turn off)
አበራ|הדליק, האיר|turned on (to turn on)
አቃጠለ|שרף|burned (to burn)
ቆፈረ|חפר|dug (to dig)
ዘራ|זרע|sowed (to sow)
አጨደ|קצר|harvested (to harvest)
አደገ|גדל|grew (to grow)
አሳደገ|גידל, חינך|raised (to raise)
ወለደ|הוליד, ילד|gave birth, fathered (to give birth)
ታመመ|חלה|got sick (to get sick)
ዳነ|החלים, ניצל|recovered, was saved (to recover)
አከመ|טיפל (רפואית)|treated (to treat medically)
ገደለ|הרג|killed (to kill)
ተዋጋ|נלחם|fought (to fight)
አሸነፈ|ניצח|won (to win)
ተሸነፈ|הפסיד|lost, was defeated (to lose)
ከፈለ|שילם, חילק|paid, divided (to pay)
ተበደረ|לווה|borrowed (to borrow)
አበደረ|הלווה|lent (to lend)
ቆጠረ|ספר|counted (to count)
መዘነ|שקל|weighed (to weigh)
ለካ|מדד|measured (to measure)
ጨመረ|הוסיף|added (to add)
ቀነሰ|הפחית|reduced (to reduce)
መረጠ|בחר|chose, elected (to choose)
ወሰነ|החליט|decided (to decide)
ተስማማ|הסכים|agreed (to agree)
እምቢ አለ|סירב|refused (to refuse)
ከለከለ|אסר, מנע|forbade (to forbid)
ፈቀደ|הרשה|allowed (to allow)
ጋበዘ|הזמין (לאירוע)|invited (to invite)
ተገናኘ|נפגש|met (to meet)
ተለያየ|נפרד|parted (to separate)
ደረሰ|הגיע|arrived (to arrive)
ተመለሰ|חזר|returned (to come back)
ቆየ|נשאר, התעכב|stayed (to stay)
አቆመ|עצר, הפסיק|stopped (to stop)
ቀጠለ|המשיך|continued (to continue)
ተለወጠ|השתנה|changed (to change)
አረፈ|נח|rested (to rest)
ደከመ|התעייף|got tired (to get tired)
አለመ|חלם|dreamed (to dream)
አዳመጠ|הקשיב|listened (to listen)
ተመለከተ|הביט, צפה|looked, watched (to watch)
ሳለ|צייר, השתעל|drew, coughed (to draw)
ተከተለ|עקב אחרי|followed (to follow)
መራ|הוביל|led (to lead)
አገለገለ|שירת|served (to serve)
ተዋወቀ|הכיר (מישהו)|got acquainted (to get to know)
ተላጨ|התגלח|shaved (to shave)
አለበሰ|הלביש|dressed someone (to dress someone)
አወለቀ|פשט (בגד)|took off (to take off clothes)
ሰከረ|השתכר|got drunk (to get drunk)
አጨሰ|עישן|smoked (to smoke)
ነከሰ|נשך|bit (to bite)
ጮኸ|צעק, נבח|shouted, barked (to shout)
ፈገግ አለ|חייך|smiled (to smile)
ሸተተ|הריח (הפיץ ריח)|smelled (to smell)
ነካ|נגע|touched (to touch)
ቀባ|צבע, מרח|painted, smeared (to paint)
ተከለ|שתל|planted (to plant)
ተጓዘ|נסע|traveled (to travel)
ጎበኘ|ביקר|visited (to visit)
ተንቀሳቀሰ|זז|moved (to move)
አዘገየ|עיכב|delayed (to delay)
ዘገየ|איחר|was late (to be late)
አቀረበ|הגיש, הציע|presented, offered (to present, to offer)
ተንከባከበ|טיפל ב־, דאג ל־|took care of (to care for)
ታገሠ|התאזר בסבלנות|was patient (to be patient)
ተራመደ|צעד|walked, stepped (to walk)
# מילות שאלה וקישור
ማን|מי|who
ምን|מה|what
የት|איפה|where
መቼ|מתי|when
ለምን|למה|why
እንዴት|איך|how
ስንት|כמה|how much, how many
የትኛው|איזה|which
እና|ו־, וגם|and
ወይም|או|or
ግን|אבל|but
ምክንያቱም|כי, מפני ש|because
ከ|מ־, מן|from
ወደ|אל, לכיוון|to, towards
ላይ|על|on
ውስጥ|בתוך|inside, in
ጋር|עם, ביחד עם|with
በፊት|לפני|before
እዚህ|כאן|here
እዚያ|שם|there
ሁሉ|כל, הכול|all, every
ብዙ|הרבה|many, much
በጣም|מאוד|very
ብቻ|רק|only
እኔ|אני|I
አንተ|אתה|you (to a man)
አንቺ|את|you (to a woman)
እሱ|הוא|he
እሷ|היא|she
እኛ|אנחנו|we
እናንተ|אתם|you (plural)
እነሱ|הם, הן|they
የማን|של מי|whose
ከየት|מאיפה|from where
ወዴት|לאן|to where
ስለዚህ|לכן|therefore
ስለ|על אודות, בגלל|about, because of
እንደ|כמו|like, as
ያለ|בלי|without
እስከ|עד|until, up to
ለ|ל־, בשביל|for, to
በ|ב־, באמצעות|in, by, with
የ|של|of
መካከል|בין|between
አጠገብ|ליד|next to
ኋላ|מאחור|behind
ታች|למטה|down, below
ከላይ|מלמעלה|from above, above
ውጭ|בחוץ|outside
ዙሪያ|מסביב|around
ይህ|זה, הזה|this (masculine)
ይህች|זאת, הזאת|this (feminine)
ያ|ההוא|that (masculine)
ያች|ההיא|that (feminine)
እነዚህ|אלה|these
እነዚያ|ההם|those
እርስዎ|אתה, את (לשון כבוד)|you (polite)
እሳቸው|הוא, היא (לשון כבוד)|he, she (polite)
አንድ ሰው|מישהו|someone
ማንም|אף אחד, כל אחד|nobody, anyone
ምንም|כלום, שום דבר|nothing, anything
የሆነ ነገር|משהו|something
ነገር|דבר|thing
ሌላ|אחר|other
ጥቂት|מעט, כמה|a few
በቂ|מספיק|enough
እንዲሁ|ככה, גם כן|likewise, just so
እንደዚህ|כך, כזה|like this
ምናልባት|אולי|maybe
በእርግጥ|בטח, באמת|certainly, indeed
እንኳ|אפילו|even
ደግሞ|גם, שוב|also, again
እንደገና|שוב, מחדש|again
አብሮ|יחד|together
ከሆነ|אם, אם כן|if so
ከስር|מתחת|under
በታች|מתחת ל־, פחות מ־|under, less than
ከፊት|מלפנים|in front
# דקדוק: אני, אתה, הוא
ነኝ|הנני (אני, בסוף משפט)|am
ነህ|הנך (אתה, בסוף משפט)|are (you, man)
ነሽ|הנך (את, בסוף משפט)|are (you, woman)
ነው|הוא, זה (בסוף משפט)|is (he, it)
ናት|היא (בסוף משפט)|is (she)
ነን|אנחנו (בסוף משפט)|are (we)
ናችሁ|אתם (בסוף משפט)|are (you, plural)
ናቸው|הם (בסוף משפט)|are (they)
አይደለም|לא, איננו|is not
አለኝ|יש לי|I have
አለህ|יש לך (לגבר)|you have (man)
አለሽ|יש לך (לאישה)|you have (woman)
አለው|יש לו|he has
አላት|יש לה|she has
አለን|יש לנו|we have
አላችሁ|יש לכם|you have (plural)
አላቸው|יש להם|they have
የለኝም|אין לי|I don't have
የለም|אין|there isn't
# דקדוק: שייכות
የእኔ|שלי|mine, my
የአንተ|שלך (לגבר)|yours (man)
የአንቺ|שלך (לאישה)|yours (woman)
የእሱ|שלו|his
የእሷ|שלה|hers
የእኛ|שלנו|ours
የእናንተ|שלכם|yours (plural)
የእነሱ|שלהם|theirs
ቤቴ|הבית שלי|my house
ቤትህ|הבית שלך (לגבר)|your house (man)
ቤትሽ|הבית שלך (לאישה)|your house (woman)
ቤቱ|הבית שלו, הבית|his house, the house
ቤቷ|הבית שלה|her house
ቤታችን|הבית שלנו|our house
ቤታችሁ|הבית שלכם|your house (plural)
ቤታቸው|הבית שלהם|their house
ቤቶች|בתים|houses
# דקדוק: נטיית הפועל לרצות
ፈለግኩ|רציתי|I wanted
ፈለግክ|רצית (אתה)|you wanted (man)
ፈለግሽ|רצית (את)|you wanted (woman)
ፈለገች|היא רצתה|she wanted
ፈለግን|רצינו|we wanted
ፈለጋችሁ|רציתם|you wanted (plural)
ፈለጉ|הם רצו|they wanted
እፈልጋለሁ|אני רוצה|I want
ትፈልጋለህ|אתה רוצה|you want (man)
ትፈልጊያለሽ|את רוצה|you want (woman)
ይፈልጋል|הוא רוצה|he wants
ትፈልጋለች|היא רוצה|she wants
እንፈልጋለን|אנחנו רוצים|we want
ትፈልጋላችሁ|אתם רוצים|you want (plural)
ይፈልጋሉ|הם רוצים|they want
አልፈልግም|אני לא רוצה|I don't want
አትፈልግም|אתה לא רוצה, היא לא רוצה|you don't want (man), she doesn't want
አትፈልጊም|את לא רוצה|you don't want (woman)
አይፈልግም|הוא לא רוצה|he doesn't want
አንፈልግም|אנחנו לא רוצים|we don't want
አትፈልጉም|אתם לא רוצים|you don't want (plural)
አይፈልጉም|הם לא רוצים|they don't want
# צבא, שלטון וחברה
መንግሥት|ממשלה|government
ምርጫ|בחירות, בחירה|election, choice
ፓርላማ|פרלמנט|parliament
ሚኒስትር|שר|minister
ሠራዊት|צבא|army
መሣሪያ|נשק, כלי|weapon, tool
ጠመንጃ|רובה|rifle
ሰይፍ|חרב|sword
ጋሻ|מגן|shield
ጦር|חנית, צבא|spear, army
ሰንደቅ ዓላማ|דגל|flag
መብት|זכות|right (entitlement)
ግዴታ|חובה|duty
ዜግነት|אזרחות|citizenship
መታወቂያ|תעודת זהות|ID card
ፈቃድ|רשות, אישור|permission, permit
ሰነድ|מסמך|document
ፊርማ|חתימה|signature
ወንጀል|פשע|crime
ምስክር|עד (במשפט)|witness
ማኅበረሰብ|קהילה, חברה|community, society
ድርጅት|ארגון|organization
እርዳታ|עזרה|help, aid
ስደት|הגירה, גלות|migration, exile
ኢኮኖሚ|כלכלה|economy
# תקשורת וטכנולוגיה
ኢንተርኔት|אינטרנט|internet
መልእክት|הודעה|message
ደብዳቤ|מכתב|letter (mail)
ኢሜይል|דואר אלקטרוני|email
የይለፍ ቃል|סיסמה|password
ድረ ገጽ|אתר אינטרנט|website
ፎቶ|תמונה, צילום|photo
ካሜራ|מצלמה|camera
ቪዲዮ|וידאו|video
ፊልም|סרט|film
ማሽን|מכונה|machine
ቻርጀር|מטען|charger
መተግበሪያ|אפליקציה|app
ዝማኔ|עדכון|update
ማውረድ|להוריד|to download, to take down
መጫን|להתקין, להעמיס, ללחוץ|to install, to load, to press
መላክ|לשלוח|to send
መደወል|להתקשר|to call (by phone)
ማጥፋት|לכבות, למחוק|to turn off, to delete
ማብራት|להדליק|to turn on
ስክሪን|מסך|screen
ማስታወቂያ|הודעה, פרסומת|notice, advertisement
ቁጥጥር|בקרה, פיקוח|control
# פנאי וספורט
ሙዚቃ|מוזיקה|music
ዘፈን|שיר (מושר)|song
ጭፈራ|ריקוד|dance
ጨዋታ|משחק, שיחה|game, chat
እግር ኳስ|כדורגל|football (soccer)
ኳስ|כדור|ball
ቅርጫት ኳስ|כדורסל|basketball
ሩጫ|ריצה|running
ሯጭ|רץ|runner
ስፖርት|ספורט|sport
ቡድን|קבוצה|team, group
ውድድር|תחרות|competition
ሽልማት|פרס|prize
አሻንጉሊት|בובה, צעצוע|doll, toy
ገበጣ|גבטה (משחק מנקלה)|gebeta (mancala game)
ሥዕል|ציור|painting, picture
ትርኢት|מופע|show
ድግስ|מסיבה, סעודה|party, feast
ልደት|יום הולדת, לידה|birthday, birth
ጥበባት|אמנויות|arts
ሥነ ጥበብ|אמנות|art
ፈገግታ|חיוך|smile
ሳቅ|צחוק|laughter
ጉብኝት|ביקור, סיור|visit, tour
ነጥብ|נקודה, ציון|point, dot
# מדינות
ዩጋንዳ|אוגנדה|Uganda
ኡዝቤኪስታን|אוזבקיסטן|Uzbekistan
ኦስትሪያ|אוסטריה|Austria
አውስትራልያ|אוסטרליה|Australia
ዩክሬን|אוקראינה|Ukraine
ኡራጓይ|אורוגוואי|Uruguay
አዘርባጃን|אזרבייג׳ן|Azerbaijan
የተባበሩት ዓረብ ኤምሬትስ|איחוד האמירויות הערביות|United Arab Emirates
ጣሊያን|איטליה|Italy
ባሃማስ|איי בהאמה|Bahamas
ማርሻል አይላንድ|איי מרשל|Marshall Islands
ሲሼልስ|איי סיישל|Seychelles
ሰሎሞን ደሴት|איי שלמה|Solomon Islands
ኢንዶኔዢያ|אינדונזיה|Indonesia
አይስላንድ|איסלנד|Iceland
ኢራን|איראן|Iran
አየርላንድ|אירלנד|Ireland
ኤል ሳልቫዶር|אל סלבדור|El Salvador
አልባኒያ|אלבניה|Albania
አልጄሪያ|אלג׳יריה|Algeria
አንጐላ|אנגולה|Angola
አንዶራ|אנדורה|Andorra
አንቲጓ እና ባሩዳ|אנטיגואה וברבודה|Antigua & Barbuda
ሱዋዚላንድ|אסוואטיני|Eswatini
ኤስቶኒያ|אסטוניה|Estonia
አፍጋኒስታን|אפגניסטן|Afghanistan
ኢኳዶር|אקוודור|Ecuador
አርጀንቲና|ארגנטינה|Argentina
ኤርትራ|אריתריאה|Eritrea
አርሜኒያ|ארמניה|Armenia
ዩናይትድ ስቴትስ|ארצות הברית|United States
ቡህታን|בהוטן|Bhutan
ቦትስዋና|בוטסואנה|Botswana
ቡልጌሪያ|בולגריה|Bulgaria
ቦሊቪያ|בוליביה|Bolivia
ቦስኒያ እና ሄርዞጎቪኒያ|בוסניה והרצגובינה|Bosnia & Herzegovina
ብሩንዲ|בורונדי|Burundi
ቡርኪና ፋሶ|בורקינה פאסו|Burkina Faso
ባህሬን|בחריין|Bahrain
ቤላሩስ|בלארוס|Belarus
ቤልጄም|בלגיה|Belgium
በሊዝ|בליז|Belize
ባንግላዲሽ|בנגלדש|Bangladesh
ቤኒን|בנין|Benin
ባርቤዶስ|ברבדוס|Barbados
ብሩኒ|ברוניי|Brunei
ብራዚል|ברזיל|Brazil
ዩናይትድ ኪንግደም|בריטניה|United Kingdom
ጆርጂያ|גאורגיה|Georgia
ጋና|גאנה|Ghana
ጋቦን|גבון|Gabon
ጉዋቲማላ|גואטמלה|Guatemala
ጉያና|גיאנה|Guyana
ጊኒ|גינאה|Guinea
ኢኳቶሪያል ጊኒ|גינאה המשוונית|Equatorial Guinea
ጊኒ-ቢሳው|גינאה-ביסאו|Guinea-Bissau
ጋምቢያ|גמביה|Gambia
ጀርመን|גרמניה|Germany
ግሬናዳ|גרנדה|Grenada
ጂቡቲ|ג׳יבוטי|Djibouti
ጃማይካ|ג׳מייקה|Jamaica
ዶሚኒካ|דומיניקה|Dominica
ዴንማርክ|דנמרק|Denmark
ደቡብ አፍሪካ|דרום אפריקה|South Africa
ደቡብ ሱዳን|דרום סודן|South Sudan
ሀይቲ|האיטי|Haiti
ማልዲቭስ|האיים המלדיביים|Maldives
ህንድ|הודו|India
ቫቲካን ከተማ|הוותיקן|Vatican City
ኔዘርላንድ|הולנד|Netherlands
ሀንጋሪ|הונגריה|Hungary
ሆንዱራስ|הונדורס|Honduras
ፊሊፒንስ|הפיליפינים|Philippines
ዶመኒካን ሪፑብሊክ|הרפובליקה הדומיניקנית|Dominican Republic
ማዕከላዊ አፍሪካ ሪፑብሊክ|הרפובליקה המרכז-אפריקאית|Central African Republic
የፍልስጤም ግዛት|השטחים הפלסטיניים|Palestinian Territories
ቬትናም|וייטנאם|Vietnam
ቫኑአቱ|ונואטו|Vanuatu
ቬንዙዌላ|ונצואלה|Venezuela
ዚምቧቤ|זימבבואה|Zimbabwe
ዛምቢያ|זמביה|Zambia
ኮትዲቯር|חוף השנהב|Côte d'Ivoire
ታጃኪስታን|טג׳יקיסטן|Tajikistan
ቱቫሉ|טובאלו|Tuvalu
ቶጐ|טוגו|Togo
ቶንጋ|טונגה|Tonga
ቱርክ|טורקיה|Türkiye
ቱርክሜኒስታን|טורקמניסטן|Turkmenistan
ታይዋን|טייוואן|Taiwan
ቲሞር ሌስቴ|טימור-לסטה|Timor-Leste
ታንዛኒያ|טנזניה|Tanzania
ትሪናዳድ እና ቶቤጎ|טרינידד וטובגו|Trinidad & Tobago
ግሪክ|יוון|Greece
ጃፓን|יפן|Japan
ጆርዳን|ירדן|Jordan
ክዌት|כווית|Kuwait
ኬፕቨርዴ|כף ורדה|Cape Verde
ላኦስ|לאוס|Laos
ሊባኖስ|לבנון|Lebanon
ሊቢያ|לוב|Libya
ሉክሰምበርግ|לוקסמבורג|Luxembourg
ላትቪያ|לטביה|Latvia
ላይቤሪያ|ליבריה|Liberia
ሊቱዌኒያ|ליטא|Lithuania
ሊችተንስታይን|ליכטנשטיין|Liechtenstein
ሌሶቶ|לסוטו|Lesotho
ሞሪቴኒያ|מאוריטניה|Mauritania
ሞሪሸስ|מאוריציוס|Mauritius
ማሊ|מאלי|Mali
ማዳጋስካር|מדגסקר|Madagascar
ሞዛምቢክ|מוזמביק|Mozambique
ሞልዶቫ|מולדובה|Moldova
ሞንጎሊያ|מונגוליה|Mongolia
ሞንተኔግሮ|מונטנגרו|Montenegro
ሞናኮ|מונקו|Monaco
ማይናማር (በርማ)|מיאנמר (בורמה)|Myanmar (Burma)
ሚክሮኔዢያ|מיקרונזיה|Micronesia
ማላዊ|מלאווי|Malawi
ማሌዢያ|מלזיה|Malaysia
ማልታ|מלטה|Malta
ግብጽ|מצרים|Egypt
ሰሜን መቄዶንያ|מקדוניה הצפונית|North Macedonia
ሜክሲኮ|מקסיקו|Mexico
ሞሮኮ|מרוקו|Morocco
ናኡሩ|נאורו|Nauru
ኖርዌይ|נורווגיה|Norway
ናይጄሪያ|ניגריה|Nigeria
ኒው ዚላንድ|ניו זילנד|New Zealand
ኒጀር|ניז׳ר|Niger
ኒካራጓ|ניקרגואה|Nicaragua
ናሚቢያ|נמיביה|Namibia
ኔፓል|נפאל|Nepal
ሳኦ ቶሜ እና ፕሪንሲፔ|סאו טומה ופרינסיפה|São Tomé & Príncipe
ሱዳን|סודן|Sudan
ሱማሌ|סומליה|Somalia
ሶሪያ|סוריה|Syria
ሱሪናም|סורינאם|Suriname
ሴራሊዮን|סיירה לאון|Sierra Leone
ቻይና|סין|China
ሲንጋፖር|סינגפור|Singapore
ስሎቬኒያ|סלובניה|Slovenia
ስሎቫኪያ|סלובקיה|Slovakia
ሳሞአ|סמואה|Samoa
ሳን ማሪኖ|סן מרינו|San Marino
ሴኔጋል|סנגל|Senegal
ቅዱስ ቪንሴንት እና ግሬናዲንስ|סנט וינסנט והגרנדינים|St. Vincent & Grenadines
ሴንት ሉቺያ|סנט לוסיה|St. Lucia
ቅዱስ ኪትስ እና ኔቪስ|סנט קיטס ונוויס|St. Kitts & Nevis
ስፔን|ספרד|Spain
ሰርብያ|סרביה|Serbia
ሲሪላንካ|סרי לנקה|Sri Lanka
ኦማን|עומאן|Oman
ኢራቅ|עיראק|Iraq
ሳውድአረቢያ|ערב הסעודית|Saudi Arabia
ፖላንድ|פולין|Poland
ፖርቱጋል|פורטוגל|Portugal
ፊጂ|פיג׳י|Fiji
ፊንላንድ|פינלנד|Finland
ፓላው|פלאו|Palau
ፓናማ|פנמה|Panama
ፓፑዋ ኒው ጊኒ|פפואה גינאה החדשה|Papua New Guinea
ፓኪስታን|פקיסטן|Pakistan
ፓራጓይ|פרגוואי|Paraguay
ፔሩ|פרו|Peru
ፈረንሳይ|צרפת|France
ቻድ|צ׳אד|Chad
ቺሊ|צ׳ילה|Chile
ቼቺያ|צ׳כיה|Czechia
ኩባ|קובה|Cuba
ኮሎምቢያ|קולומביה|Colombia
ኮሞሮስ|קומורו|Comoros
ኮንጎ ብራዛቪል|קונגו - ברזאויל|Congo - Brazzaville
ኮንጎ-ኪንሻሳ|קונגו - קינשאסה|Congo - Kinshasa
ኮሶቮ|קוסובו|Kosovo
ኮስታሪካ|קוסטה ריקה|Costa Rica
ደቡብ ኮሪያ|קוריאה הדרומית|South Korea
ሰሜን ኮሪያ|קוריאה הצפונית|North Korea
ካዛኪስታን|קזחסטן|Kazakhstan
ኳታር|קטאר|Qatar
ኪርጊስታን|קירגיזסטן|Kyrgyzstan
ኪሪባቲ|קיריבאטי|Kiribati
ካምቦዲያ|קמבודיה|Cambodia
ካሜሩን|קמרון|Cameroon
ካናዳ|קנדה|Canada
ኬንያ|קניה|Kenya
ሳይፕረስ|קפריסין|Cyprus
ክሮኤሽያ|קרואטיה|Croatia
ሩዋንዳ|רואנדה|Rwanda
ሮሜኒያ|רומניה|Romania
ሩስያ|רוסיה|Russia
ስዊድን|שוודיה|Sweden
ስዊዘርላንድ|שווייץ|Switzerland
ታይላንድ|תאילנד|Thailand
ቱኒዚያ|תוניסיה|Tunisia
የመን|תימן|Yemen
# שפות
ዓረብኛ|ערבית|Arabic
ትግርኛ|תיגרינית|Tigrinya
ኦሮሚኛ|אורומו|Oromo
ሱማልኛ|סומלית|Somali
ፈረንሳይኛ|צרפתית|French
ስፓኒሽ|ספרדית|Spanish
ፖርቹጋልኛ|פורטוגזית|Portuguese
ጣሊያንኛ|איטלקית|Italian
ጀርመንኛ|גרמנית|German
ራሽያኛ|רוסית|Russian
ዩክሬንኛ|אוקראינית|Ukrainian
ፖሊሽ|פולנית|Polish
ደች|הולנדית|Dutch
ስዊድንኛ|שוודית|Swedish
ግሪክኛ|יוונית|Greek
ቱርክኛ|טורקית|Turkish
ፐርሺያኛ|פרסית|Persian
ሒንዱኛ|הינדי|Hindi
ኡርዱኛ|אורדו|Urdu
ቤንጋሊኛ|בנגלית|Bangla
ቻይንኛ|סינית|Chinese
ጃፓንኛ|יפנית|Japanese
ኮሪያኛ|קוריאנית|Korean
ስዋሂሊኛ|סווהילי|Swahili
ይዲሽኛ|יידיש|Yiddish
ላቲንኛ|לטינית|Latin
አፋርኛ|אפארית|Afar
ግዕዝኛ|געז|Geez
ሀንጋሪኛ|הונגרית|Hungarian
ሮማኒያኛ|רומנית|Romanian
ቼክኛ|צ׳כית|Czech
ዴኒሽ|דנית|Danish
ፊኒሽ|פינית|Finnish
ኖርዌጂያን|נורווגית|Norwegian
ኢንዶኔዥያኛ|אינדונזית|Indonesian
ቪየትናምኛ|וייטנאמית|Vietnamese
ታይ|תאית|Thai
# מילים מהסיפורים
ነበር|היה|was
ነበሩ|היו|were
ከዚያም|ואז, אחר כך|and then
ከዚያ|משם, אחר כך|from there, then
በዚያ|שם, באותו|there, in that
በዚህ|כאן, בזה|here, in this
ያን|את ההוא|that one (object)
እንዲህ|כך|like this
እንግዲህ|ובכן|well then
እንጂ|אלא, ולא|but rather
እኮ|הרי, הלוא|you know, after all
ዘንድ|אצל, כדי ש|at, so that
ድረስ|עד|until, up to
ጋ|אצל, ליד|at, near
በኩል|דרך, מצד|through, by way of
ወዲያው|מייד|right away
በፍጥነት|במהירות|quickly
ቀስ ብሎ|לאט, בעדינות|slowly, gently (he)
በጥንቃቄ|בזהירות|carefully
በደንብ|היטב|well
ይበልጥ|יותר|more
እጅግ|מאוד|extremely
በፍጹም|בהחלט לא, לגמרי|absolutely, never
አንዳንዴ|לפעמים|sometimes
ዳግም|שוב|again
ተጨማሪ|נוסף|additional
በርካታ|רבים|numerous
ያህል|בערך, כמו|about, as much as
በምትኩ|במקומו|instead
አብረው|יחד (הם)|together (they)
አንዲት|אחת|one, a (feminine)
ሴትዮ|אישה, גברת|woman, lady
ሰውዬ|איש, אדון|man, fellow
እትዬ|גברת, אחות גדולה (פנייה)|madam (respectful address)
አዛውንት|קשיש, מבוגר מכובד|elderly person
ባለቤት|בעלים, בן זוג|owner, spouse
አሰልጣኝ|מאמן|coach
ተጫዋች|שחקן|player
አዋቂ|מבוגר, יודע דבר|adult, knowledgeable person
ምትሃተኛ|קוסם|magician
ተማሪ ቤት|בית ספר|schoolhouse
አሉ|אמרו, יש (רבים)|they said, there are
አለች|אמרה, ישנה|she said, she is present
ብሎ|באומרו, אמר ו־|saying (he)
ብላ ጠየቀች|אמרה ושאלה|she asked, saying
ብለው|באומרם|saying (they)
ብዬ|באומרי|saying (I)
ብለን|באומרנו|saying (we)
እያለ|כשהוא אומר, בעודו|while saying, while being
እያሉ|כשהם אומרים, בעודם|while they say, while they are
በማለት|באומרו|by saying
ሲል|כשאמר, כשהוא אומר|when he says
ይላል|הוא אומר|he says
ትላለች|היא אומרת|she says
ማለት|לומר, כלומר|to say, meaning
የሚል|האומר, שכתוב בו|that says
የሚባል|הנקרא|called, named
የተባለ|שנקרא|who was called
ይባላል|נקרא|is called
ጀመር|התחיל|began
ሆኖ|בהיותו|being (he)
ሆና|בהיותה|being (she)
ይሆናል|יהיה, ייתכן|it will be, perhaps
መሆን|להיות|to be
የሚሆን|שיהיה, מתאים ל־|that will be, fit for
ቢሆን|אם יהיה|if it is
ስለነበር|מפני שהיה|because it was
ይችላል|הוא יכול|he can
ትችያለሽ|את יכולה|you can (to a woman)
አልቻለም|לא יכול היה|he could not
አለበት|הוא חייב|he must
ይኖሩ ነበር|הם גרו, הם חיו|they used to live
ይኖራሉ|הם גרים, הם חיים|they live
ይሰማኛል|אני מרגיש, אני שומע|I feel
ተሰማው|הוא הרגיש|he felt
ተሰማት|היא הרגישה|she felt
ሄዳ|היא הלכה ו־|having gone (she)
ሄደሽ|הלכת (את) ו־|having gone (you, woman)
ሄዱ|הלכו|they went
ሄድኩ|הלכתי|I went
መጡ|באו|they came
ሲመጣ|כשהוא בא|when he comes
ሲደርስ|כשהגיע|when he arrives
ይዞ|מחזיק, עם|holding, with (he)
ይዛ|מחזיקה, עם|holding, with (she)
ይዘው|מחזיקים, עם|holding, with (they)
ሮጦ|רץ ו־|running (he)
ወድቆ|נפל ו־|having fallen (he)
አድርጎ|עשה ו־|having done (he)
አደረገ|עשה|did (to do)
አደርጋለሁ|אני עושה, אעשה|I do, I will do
ማድረግ|לעשות|to do
መሄድ|ללכת|to go
ማግኘት|למצוא, להשיג|to find, to get
መጫወት|לשחק|to play
መስራት|לעבוד, לעשות, לבנות|to work, to make
ማየት|לראות|to see
ማንበብ|לקרוא|to read
መብላት|לאכול|to eat
መጠጣት|לשתות|to drink
መተኛት|לישון|to sleep
መመለስ|לחזור, להשיב|to return
መውጣት|לצאת, לעלות|to go out, to climb
መሸጥ|למכור|to sell
መብረር|לעוף|to fly
መግዛት|לקנות|to buy
መናገር|לדבר|to speak
መማር|ללמוד|to learn
መስጠት|לתת|to give
መውሰድ|לקחת|to take
ተደሰተ|שמח|was happy (to be glad)
ተናደደ|התרגז|got angry
አዘነ|התעצב|was sad (to be sad)
ተደበቀ|התחבא|hid oneself (to hide)
ተሰበረ|נשבר|broke, was broken
ተጣራ|קרא בקול|called out
አስማረ|לימד, שלח ללמוד|had someone educated
ለቀመ|ליקט, אסף|picked, gathered
አነከሰ|צלע|limped
ቁጭ አለ|התיישב|sat down
ዝም አለ|שתק|was silent
ደስ አለው|הוא שמח|he was pleased
ቆም አለ|עצר לרגע|paused
ከፍ አለ|התרומם|rose
እንቅልፍ|שינה|sleep
ፍለጋ|חיפוש|search
ሁኔታ|מצב|condition, situation
ጫፍ|קצה|tip, edge
ዳር|שפה, צד|edge, side
ዓይነት|סוג|kind, type
ምክንያት|סיבה|reason
ዜማ|מנגינה|melody
ብስጭት|תסכול, רוגז|irritation
መዓዛ|ניחוח|aroma
ቅጠላቅጠል|עלים, עשבי תיבול|leaves, greens
እህል|תבואה, דגן|grain
ገንፎ|דייסה|porridge
ጎል|שער (בכדורגל)|goal
ምርኩዝ|מקל הליכה|walking stick
ጣራ|גג|roof
ብርድልብስ|שמיכה|blanket
ምሽት|ערב|evening
አካባቢ|סביבה, אזור|area, surroundings
ታላቅ|גדול, דגול|great, elder
የተሻለ|טוב יותר|better
ግሩም|נפלא|wonderful
ትንንሽ|קטנים|small (plural)
ትላልቅ|גדולים|big (plural)
የተለያዩ|שונים, מגוונים|various
ሌሎች|אחרים|others
አንዳንድ|כמה, אחדים|some
ቀናት|ימים|days
ከዕለታት አንድ ቀን|יום אחד, פעם אחת|once upon a time
በድሮ ጊዜ|בימים עברו|in the old days
በሚቀጥለው ቀን|ביום שלמחרת|the next day
ሁላችንም|כולנו|all of us
ወሰኑ|החליטו|they decided
ነገሯት|סיפרו לה|they told her
እቅፍ|חיבוק, מלוא הזרועות|embrace, armful
ሸማ|בד כותנה מסורתי|traditional cotton cloth
የለውም|אין לו|he does not have
የላትም|אין לה|she does not have
በማግስቱ|למחרת|the next day
ታዲያ|אז, ובכן|so, then
ምንድን|מה|what
ቀስ|לאט, בעדינות|slowly, gently
ዝም|בשתיקה|silently
ፈገግ|בחיוך|with a smile
አገኙ|מצאו|they found
አልመጣም|לא בא|did not come
ይሄዳል|הוא הולך|he goes
ይመጣል|הוא בא|he comes
ይደርሳል|הוא מגיע|he arrives
ይወጣል|הוא יוצא|he goes out
ይጠፋል|הוא נעלם|he disappears
ይበላል|הוא אוכל|he eats
ይጠጣል|הוא שותה|he drinks
ያውቃል|הוא יודע|he knows
ያነባል|הוא קורא|he reads
ይተኛል|הוא ישן|he sleeps
ይገኛል|הוא נמצא|it is found
ይሰማል|נשמע, הוא שומע|is heard, he hears
ያስፈልጋል|צריך, נחוץ|is needed
ፖስተኛ|דוור|postman
ድንኳን|אוהל|tent
ንግግር|נאום, דיבור|speech
ምልክት|סימן, שלט|sign
ደወል|פעמון|bell
ከሰል|פחם|charcoal
ዘውድ|כתר|crown
ፍሬን|בלם|brake
ባለጌ|חצוף, גס רוח|rude person
ዝንጉ|שכחן|forgetful
ጥርጣሬ|חשד, ספק|suspicion, doubt
አገልጋይ|משרת|servant
አስተዳዳሪ|מנהל|administrator, principal
ጎን ለጎን|זה לצד זה|side by side
ልጅነት|ילדות|childhood
ወይስ|או (בשאלה)|or (in a question)
ገና አሁን|רק עכשיו|just now
ተከራየ|שכר|rented (to rent)
አፈላ|הרתיח, הכין קפה|boiled, made coffee
አፈረ|התבייש|was ashamed (to be ashamed)
አንኳኳ|דפק (בדלת)|knocked (to knock)
ቀላ|האדים|turned red
አወራ|שוחח|chatted (to talk)
አናገረ|דיבר עם|spoke to
ረፈደ|התאחר (הבוקר)|got late
ተጋበዘ|הוזמן|was invited
ደነገጠ|נבהל|was startled
ተገረመ|התפלא|was amazed
አጨበጨበ|מחא כפיים|clapped (to clap)
ቀደደ|קרע|tore (to tear)
ነጋ|עלה הבוקר|dawned
ጠገበ|שבע|was full (to be sated)
ሞቀ|התחמם|got warm
ተወዳደረ|התחרה|competed (to compete)
ቀረበ|התקרב|came near (to approach)
ለመደ|התרגל|got used to
አሰረ|קשר|tied (to tie)
አወጣ|הוציא|took out (to take out)
አነደደ|הדליק אש|lit a fire
አዋሰ|השאיל|lent (an object)
# ספרים, בדיחות וחידות
ተረት ተረት|טרת טרת (פתיחה של סיפור עם)|teret teret (opening of a folktale)
የላም በረት|ילאם ברת (המענה ל"טרת טרת")|yelam beret (the reply to "teret teret")
እንቆቅልሽ|אנקוקליש, חידה|riddle
ቀልድ|בדיחה|joke
ቀልደኛ|בדחן|joker
አስቂኝ ታሪክ|סיפור מצחיק|funny story
የፍቅር ታሪክ|סיפור אהבה|love story
ደራሲ|סופר, מחבר|author
አንባቢ|קורא|reader
ሥዕላዊ|מאויר|illustrated
በረት|רפת, מכלאה|cattle pen, barn
ሽልጦ|שילטו (לחם שטוח)|flatbread
# סלנג ודיבור יומיומי
አራዳ|ממולח, מגניב, ״ילד של העיר״|street-smart, cool, city-wise
ፋራ|תמים, מיושן, ״לא מהעניינים״|naive, unhip
አሪፍ|מגניב, אחלה|cool, great
በጣም አሪፍ ነው|זה ממש מגניב|that's really cool
ምርጥ|הכי טוב, מעולה|the best, top-notch
ቀሽም|גרוע, חלש, ״על הפנים״|lame, poor quality
ነቄ|מבין עניין, ער למה שקורה|in the know, alert
ነቄ ነኝ|אני בעניינים, עליתי על זה|I'm onto it, I get it
ጀለስ|חבר, אחי|buddy, pal
ብሮ|אחי (מאנגלית)|bro
አቦ|אחי, נו (מילת קריאה)|man!, dude (exclamation)
ወዳጄ|ידידי|my friend
ቺክ|בחורה, ״חתיכה״|girl, chick
ጠበሰ ቺክ|התחיל עם בחורה (מילולית: טיגן)|picked up a girl (literally: fried)
ጨላ|כסף, ״מזומנים״|money, cash
ሽቀላ|עבודה להשגת כסף, פרנסה|hustle, making money
ሸቀለ|הרוויח כסף, ״עשה קופה״|made some money
ሸገር|אדיס אבבה (כינוי חיבה)|Addis Ababa (nickname)
ቀፎ|מכשיר טלפון (מילולית: כוורת)|phone handset (literally: beehive)
ሙድ|מצב רוח, אווירה|mood, vibe
ሙድ ያዘ|צחק על מישהו, לעג|made fun of someone
ፎገራ|מתיחה, צחוק על חשבון מישהו|kidding, pulling someone's leg
ፎጋሪ|מותח אנשים, לץ|teaser, joker
ሸወደ|עבד על מישהו, סידר אותו|tricked, fooled
ጉራ|השווצה, רברבנות|bragging
ጉረኛ|שוויצר|show-off
አካበደ|הגזים, עשה מזה סיפור|exaggerated, made a big deal
አታካብድ|אל תגזים, אל תעשה מזה סיפור (לגבר)|don't exaggerate (to a man)
አታካብጂ|אל תגזימי, אל תעשי מזה סיפור (לאישה)|don't exaggerate (to a woman)
ፈታ በል|תשתחרר, תירגע (לגבר)|loosen up, relax (to a man)
ፈታ በይ|תשתחררי, תירגעי (לאישה)|loosen up, relax (to a woman)
ደበረኝ|משעמם לי, נמאס לי|I'm bored, I'm fed up
ደባሪ|מבאס, משעמם|boring, a downer
ላሽ በል|עוף מפה, תסתלק|get lost, scram
ችክ አለ|נדבק ולא מרפה, חפר|wouldn't let go, nagged
ወፍ የለም|אין כלום, ״לא הולך״ (מילולית: אין ציפור)|nothing doing (literally: no bird)
ይመችህ|סחתיין, שיהיה לך טוב (לגבר)|good on you, enjoy (to a man)
ይመችሽ|סחתיין, שיהיה לך טוב (לאישה)|good on you, enjoy (to a woman)
ተመችቶኛል|נוח לי, אהבתי את זה|I like it, it suits me
ወይ ጉድ|איזה סיפור!, לא ייאמן|oh my!, unbelievable
ኧረ ተው|די נו, עזוב אותך|come on, stop it
ኧረ ባክህ|נו באמת (לגבר)|oh please, really? (to a man)
በቃ|זהו, מספיק|enough, that's it
ዝም ብሎ|סתם, בלי סיבה|just because, for no reason
እንዴት ነው ነገሩ|מה העניינים?|how's it going?
ሰላም ነው|הכול טוב? הכול טוב|all good? all good
ምን ይሻላል|אז מה עושים?|so what should we do?
ጣጣ የለም|אין בעיה, אין סיבוכים|no hassle
ቀበጥ|מפונק, מפונקת|spoiled, pampered
ማሬ|מותק (מילולית: הדבש שלי)|honey (literally: my honey)
ውዴ|אהובי, אהובתי|my dear, darling
ሆዴ|יקירי, יקירתי (מילולית: הבטן שלי)|my dear (literally: my belly)
ዓለሜ|עולמי, נשמה שלי|my world, sweetheart
የኔ ቆንጆ|יפה שלי|my beautiful
# אמירות
የአፍ ወለምታ በቅቤ አይታሽም|פליטת פה לא מרפאים בעיסוי של חמאה|A slip of the tongue cannot be healed by rubbing butter
ሥራ ከመፍታት ልጄን ላፋታት|מרוב שאין מה לעשות, אגרום לבתי להתגרש (על מי שמשתעמם ועושה צרות)|Rather than sit idle, let me break up my daughter's marriage
ወዳጅህ ማር ቢሆን ጨርሰህ አትላሰው|גם אם חברך הוא דבש, אל תלקק את כולו|Even if your friend is honey, don't lick him all up
እግርህን በፍራሽህ ልክ ዘርጋ|מתח את רגליך לפי אורך המזרן שלך|Stretch your legs to the length of your mattress
አልሸሽም ዞር አሉ|אני לא בורח, אמרו, והסתובבו ללכת|"I'm not fleeing," they said, and turned away
ትከሻው ካበጠ ዝንጀሮም አንበሳ ይሆናል|כשהכתפיים מתנפחות, גם קוף נעשה אריה|When its shoulders swell, even a baboon becomes a lion
ገበታ ለአዋቂ ወሬ ለጠያቂ|השולחן למי שיודע, והסיפור למי ששואל|The table for the wise, the news for the one who asks
ስም ከመቃብር በላይ ይውላል|השם נשאר מעל הקבר|A name lives on above the grave
የዘሩት ሁሉ አይበቅልም፣ የወለዱት ሁሉ አያድግም|לא כל מה שנזרע נובט, ולא כל מי שנולד גדל|Not all that is sown sprouts, not all who are born grow up
ሆድ ያባውን ብቅል ያወጣዋል|מה שהבטן מסתירה, הלתת מוציא (נכנס יין יצא סוד)|What the belly hides, the malt brings out
የእብድ ገላጋይ ድንጋይ ያቀብላል|מי שמפריד בין משוגעים מגיש להם אבנים|He who parts madmen hands them stones
ሞኝና ወረቀት የያዙትን አይለቁም|טיפש ונייר לא מרפים ממה שתפסו|A fool and paper do not let go of what they hold
ሞኝ ይስቃል፣ ብልህ ያለቅሳል|הטיפש צוחק, החכם בוכה|The fool laughs, the wise one weeps
ማርና ወዳጅ በልኩ ነው|דבש וחבר, במידה|Honey and a friend, in moderation
እሳት ቢዳፈን የጠፋ ይመስላል|אש מכוסה נראית כאילו כבתה|A covered fire seems to have gone out
ያየ ቢሄድ የሰማ ይመጣል|מי שראה הולך, מי ששמע בא|When the one who saw leaves, the one who heard comes
ብዙ ትዕግስት የጊደር ወተት ያስጠጣል|סבלנות רבה תשקה אותך גם בחלב של עגלה|Much patience lets you drink even a heifer's milk
ዕቃ እንደባለቤቱ ነው|החפץ הוא כמו בעליו|A thing is like its owner
ዋሾና ስንቅ እያደር ይቀላል|שקרן וצידה לדרך נעשים קלים יותר מיום ליום|A liar and provisions grow lighter by the day
ሆድን በጎመን ቢደልሉት ጉልበት በዳገት ይለግማል|אם מרמים את הבטן בכרוב, הברכיים מתעצלות בעלייה|Fool the belly with cabbage, and the knees go lazy uphill
ክረምትና ጊዜ የማያወጡት ምስጢር የለም|אין סוד שהגשם והזמן לא מגלים|There is no secret that rain and time do not reveal
ሕመሙን የሸሸገ መድኃኒት የለውም|למי שמסתיר את מחלתו אין תרופה|He who hides his illness has no cure
ለላም ቀንዷ አይከብዳትም|לפרה לא כבדות קרניה|A cow's horns are not heavy to her
ለጋስ ቢለግስ አበደረ እንጂ አይሰጥም|הנדיב שנותן אינו נותן, הוא מלווה (וזה יחזור אליו)|When the generous give, they are lending, not giving
ሌባውን ሌባ ሲሰርቀው እንዴት ይደንቀው|כמה מופתע הגנב כשגנב גונב ממנו|How amazed the thief is when a thief robs him
ነብር ሳይገድል ቆዳውን ይስማማል|עוד לא הרג את הנמר, וכבר סוגר עסקה על העור|He bargains over the hide before killing the leopard
አንድ ሲናገር ሁሉ ይሰማል፣ ሁሉ ቢናገር ማን ይሰማል|כשאחד מדבר כולם שומעים; אם כולם ידברו, מי ישמע?|When one speaks all hear; if all speak, who will hear?
አህያውን ቢፈሩ ዳውላውን መቱ|פחדו מהחמור, אז היכו את השק|Afraid of the donkey, they beat its load
አፍ ሲያመልጥ ራስ ሲመለጥ አይታወቅም|לא מרגישים מתי הפה נפלט ומתי הראש מקריח|One never notices when the tongue slips or the head goes bald
አፍንጫን ቢመቱት ዓይን ያለቅሳል|כשמכים את האף, העין בוכה|Hit the nose, and the eye weeps
አልጠግብ ባይ ሲተፋ ያድራል|מי שאומר ״לא שבעתי״ יקיא כל הלילה|He who says "I'm not full" spends the night vomiting
እንደ አገሩ ይኖሩ እንደ ወንዙ ይሻገሩ|חיים לפי מנהג המקום, וחוצים לפי הנהר|Live by the custom of the land, cross by the way of the river
እንግዳ ደራሽ ውሀ ፈሳሽ|אורח פתאומי הוא כמו מים שוטפים|An unexpected guest is like a sudden flood
እናቷን አይተህ ልጅዋን አግባ|ראה את האם, והתחתן עם הבת|Look at the mother, then marry the daughter
እውነትና ንጋት እያደር ይገለፃል|האמת והשחר מתגלים לאט לאט|Truth and dawn reveal themselves little by little
እሾህ በእሾህ ይነቀላል፣ ገንዘብ በገንዘብ ይመለሳል|קוץ מוציאים בקוץ, וכסף מחזירים בכסף|A thorn is drawn with a thorn, money is repaid with money
ከጅብ ጎሬ ሸሽቶ ጅብ ዋሻ|ברח ממאורת צבוע אל מערת צבוע|He fled a hyena's den into a hyena's cave
ከእንጨት አጥር የሰው አጥር|טובה גדר של אנשים מגדר של עצים|Better a fence of people than a fence of wood
ከዓይን ማየት የልብ ዕውቀት|טובה ידיעת הלב מראיית העיניים|Better the heart's knowledge than the eye's sight
ከቤት ዶሮ ሲገኝ ከውጭ ቆቅ ይያዛል|בעזרת תרנגולת מהבית תופסים חוגלה בחוץ|With a hen from home, one catches a partridge outside
ቤት ያለ አጥር ሰው ያለልብስ|בית בלי גדר הוא כמו אדם בלי בגד|A house without a fence is like a person without clothes
ዕንቁራሪት ዝሆን አህል ብላ ተሰንጥቃ ሞተች|הצפרדע רצתה להיות גדולה כפיל, התפוצצה ומתה|The frog wanted to be as big as an elephant, burst and died
ዘመን የሰጠው ቅል ድንጋይ ይሰብራል|דלעת שהזמן עומד לצידה שוברת אבן|A gourd favored by the times breaks a stone
ዞሮ ዞሮ የዶሮ አንገት ከማሰሮ|בסופו של דבר צוואר התרנגולת מגיע לסיר|Sooner or later the chicken's neck ends in the pot
የጉም ሌባ ጉሙ ሲለቅ የት ትገባ|גנב הערפל, לאן תיכנס כשהערפל יתפזר?|Thief of the fog, where will you hide when it lifts?
ሁለት ባላ ትከል አንዱ ሲነቀል ባንዱ ተንጠልጠል|תקע שני עמודים: אם אחד נעקר, היתלה בשני|Plant two posts: if one is uprooted, hang on the other
ሆዳም ቢሸከም የበላ ይመስለዋል|גם כשהגרגרן סוחב, נדמה לו שהוא אוכל|Even when carrying, the glutton thinks he has eaten
ሳይጠሩት አቤት፣ ሳይልኩት ወዴት|״כן?״ בלי שקראו לו, ״לאן?״ בלי ששלחו אותו|"Yes?" without being called, "Where to?" without being sent
በቅሎ ማን አባትህ ቢሉት ፈረስ አጐቴ አለ|שאלו את הפרד מי אביך, ענה: הסוס הוא דודי|Asked who his father was, the mule said: the horse is my uncle
በእጅ የያዙት ወርቅ ስለመዳብ አንድ ነው|זהב שמחזיקים ביד נחשב כמו נחושת|Gold held in the hand is valued like copper
ከሹም አይጣሉም፣ ከግንብ አይታገሉም|לא רבים עם שליט, ולא נאבקים בחומה|One does not quarrel with a chief or wrestle with a wall
# משפטים שימושיים
ስምህ ማን ነው?|מה שמך? (לגבר)|What is your name? (to a man)
ስምሽ ማን ነው?|מה שמך? (לאישה)|What is your name? (to a woman)
ይህ ምንድን ነው?|מה זה?|What is this?
ዋጋው ስንት ነው?|כמה זה עולה?|How much does it cost?
ሽንት ቤት የት ነው?|איפה השירותים?|Where is the toilet?
አልገባኝም|לא הבנתי|I didn't understand
አላውቅም|אני לא יודע, אני לא יודעת|I don't know
እርዳኝ|עזור לי|Help me
አማርኛ እማራለሁ|אני לומד אמהרית, אני לומדת אמהרית|I'm learning Amharic
ትንሽ አማርኛ እችላለሁ|אני יודע קצת אמהרית|I speak a little Amharic
እወድሃለሁ|אני אוהב אותך (אל גבר)|I love you (to a man)
እወድሻለሁ|אני אוהב אותך (אל אישה)|I love you (to a woman)
ርቦኛል|אני רעב, אני רעבה|I'm hungry
ጠምቶኛል|אני צמא, אני צמאה|I'm thirsty
ደክሞኛል|אני עייף, אני עייפה|I'm tired
አሞኛል|אני חולה, לא טוב לי|I'm sick, I don't feel well
ቡና እፈልጋለሁ|אני רוצה קפה|I want coffee
ስንት ሰዓት ነው?|מה השעה?|What time is it?
እንሂድ|בוא נלך|Let's go
ቆይ|חכה רגע|Wait a moment
ና|בוא|Come (to a man)
ነይ|בואי|Come (to a woman)
ስሜ ... ነው|שמי ...|my name is ...
ከየት ነህ?|מאיפה אתה?|Where are you from? (to a man)
ከየት ነሽ?|מאיפה את?|Where are you from? (to a woman)
ከእስራኤል ነኝ|אני מישראל|I'm from Israel
የት ትኖራለህ?|איפה אתה גר?|Where do you live? (to a man)
የት ትኖሪያለሽ?|איפה את גרה?|Where do you live? (to a woman)
ዕድሜህ ስንት ነው?|בן כמה אתה?|How old are you? (to a man)
ዕድሜሽ ስንት ነው?|בת כמה את?|How old are you? (to a woman)
አማርኛ ትናገራለህ?|אתה מדבר אמהרית?|Do you speak Amharic? (to a man)
አማርኛ ትናገሪያለሽ?|את מדברת אמהרית?|Do you speak Amharic? (to a woman)
ገባኝ|הבנתי|I understood
አውቃለሁ|אני יודע, אני יודעת|I know
እባክህ ድገምልኝ|בבקשה תחזור על זה (לגבר)|Please repeat that (to a man)
ቀስ ብለህ ተናገር|דבר לאט (לגבר)|Speak slowly (to a man)
ቀስ ብለሽ ተናገሪ|דברי לאט (לאישה)|Speak slowly (to a woman)
ይህ በአማርኛ ምን ይባላል?|איך אומרים את זה באמהרית?|What is this called in Amharic?
ምን ማለት ነው?|מה זה אומר?|What does it mean?
ምን ትፈልጋለህ?|מה אתה רוצה?|What do you want? (to a man)
ምን ትፈልጊያለሽ?|מה את רוצה?|What do you want? (to a woman)
ምን ሆነህ ነው?|מה קרה לך? (לגבר)|What happened to you? (to a man)
ምን ሆነሽ ነው?|מה קרה לך? (לאישה)|What happened to you? (to a woman)
በጣም ውድ ነው|זה יקר מאוד|It's very expensive
ዋጋ ቀንስልኝ|תוריד לי במחיר|Lower the price for me
ሂሳብ እባክህ|חשבון בבקשה|The bill, please
ውሃ እፈልጋለሁ|אני רוצה מים|I want water
ሥጋ አልበላም|אני לא אוכל בשר|I don't eat meat
ምግቡ ይጣፍጣል|האוכל טעים|The food is delicious
ጠግቤያለሁ|אני שבע, אני שבעה|I'm full
ሆስፒታሉ የት ነው?|איפה בית החולים?|Where is the hospital?
አውቶቡስ ጣቢያው የት ነው?|איפה תחנת האוטובוס?|Where is the bus station?
ወደ ቀኝ ታጠፍ|פנה ימינה|Turn right
ወደ ግራ ታጠፍ|פנה שמאלה|Turn left
ቀጥታ ሂድ|לך ישר|Go straight
እዚህ አቁም|עצור כאן|Stop here
ቅርብ ነው|זה קרוב|It's near
ሩቅ ነው|זה רחוק|It's far
መንገድ ጠፋብኝ|הלכתי לאיבוד|I'm lost
እርዱኝ!|הצילו! עזרו לי!|Help! Help me!
ፖሊስ ጥሩ|תקראו למשטרה|Call the police
አምቡላንስ ጥሩ|תזמינו אמבולנס|Call an ambulance
ሐኪም እፈልጋለሁ|אני צריך רופא|I need a doctor
እዚህ ያመኛል|כואב לי כאן|It hurts here
ራሴን ያመኛል|כואב לי הראש|I have a headache
ሆዴን ያመኛል|כואבת לי הבטן|My stomach hurts
ትኩሳት አለኝ|יש לי חום|I have a fever
አለርጂ አለብኝ|יש לי אלרגיה|I have an allergy
ነፍሰ ጡር ነኝ|אני בהיריון|I'm pregnant
አስተርጓሚ እፈልጋለሁ|אני צריך מתורגמן|I need an interpreter
ደስ ብሎኛል|אני שמח, אני שמחה|I'm happy
አዝናለሁ|אני מצטער, אני מצטערת|I'm sorry
ናፍቀኸኛል|התגעגעתי אליך (לגבר)|I miss you (to a man)
ናፍቀሽኛል|התגעגעתי אלייך (לאישה)|I miss you (to a woman)
አትጨነቅ|אל תדאג|Don't worry (to a man)
አትጨነቂ|אל תדאגי|Don't worry (to a woman)
አይዞህ|תהיה חזק, אל תפחד (לגבר)|Be strong, take heart (to a man)
አይዞሽ|תהיי חזקה, אל תפחדי (לאישה)|Be strong, take heart (to a woman)
ተቀመጥ|שב|Sit down (to a man)
ተቀመጪ|שבי|Sit down (to a woman)
ግባ|היכנס|Come in (to a man)
ሂድ|לך|Go (to a man)
ሂጂ|לכי|Go (to a woman)
ብላ|תאכל|Eat (to a man)
ብዪ|תאכלי|Eat (to a woman)
ተው|די, עזוב|Stop it (to a man)
ዝም በል|שתוק|Be quiet (to a man)
ስማ|שמע, תקשיב|Listen (to a man)
ስሚ|שמעי, תקשיבי|Listen (to a woman)
ፍጠን|מהר, הזדרז|Hurry up (to a man)
ተጠንቀቅ|היזהר|Be careful (to a man)
ተጠንቀቂ|היזהרי|Be careful (to a woman)
ነገ እንገናኝ|ניפגש מחר|See you tomorrow
ስልክ ቁጥርህ ስንት ነው?|מה מספר הטלפון שלך? (לגבר)|What's your phone number? (to a man)
ዛሬ ምን ቀን ነው?|איזה יום היום?|What day is it today?
ዝናብ እየዘነበ ነው|יורד גשם|It's raining
ሥራ እፈልጋለሁ|אני מחפש עבודה|I'm looking for work
አግብተሃል?|אתה נשוי?|Are you married? (to a man)
አግብተሻል?|את נשואה?|Are you married? (to a woman)
ልጆች አሉህ?|יש לך ילדים? (לגבר)|Do you have children? (to a man)
# פתגמים
ድር ቢያብር አንበሳ ያስር|כשקורי עכביש מתאחדים, הם כובלים אריה|When spider webs unite, they can tie up a lion
ቀስ በቀስ እንቁላል በእግሩ ይሄዳል|לאט לאט גם הביצה תלך על רגליה|Slowly, slowly, even an egg will walk on its legs
ዝምታ ወርቅ ነው|שתיקה היא זהב|Silence is gold
ውሃ ቢወቅጡት እንቦጭ|כתוש מים, ויישארו מים (מאמץ לשווא)|Pound water and it is still water (wasted effort)
ሃምሳ ሎሚ ለአንድ ሰው ሸክሙ ለሃምሳ ሰው ጌጡ|חמישים לימונים: לאדם אחד משא, לחמישים איש קישוט|Fifty lemons: a load for one person, an ornament for fifty
ከአንድ ብርቱ ሁለት መድኃኒቱ|טובים השניים מחזק אחד|Two are the cure for one strong man
አንድ እጅ አያጨበጭብም|יד אחת לא מוחאת כפיים|One hand cannot clap
የቸኮለ አፍሶ ለቀመ|מי שמיהר שפך, ואז ליקט (החיפזון מהשטן)|The one who hurried spilled it, then had to pick it up (haste makes waste)
ሲሮጡ የታጠቁት ሲሮጡ ይፈታል|מה שחגרו בריצה ייפתח בריצה|What is fastened while running comes undone while running
አባይን ያላየ ምንጭ ያመሰግናል|מי שלא ראה את הנילוס משבח מעיין|One who has not seen the Nile praises a spring
የዓባይን ልጅ ውሃ ጠማው|בנו של הנילוס צמא למים|The child of the Nile is thirsty for water
ነገር በምሳሌ ጠጅ በብርሌ|דיבור במשל, יין דבש בכד הזכוכית שלו|Speech through proverbs, honey wine in its flask
እባብ ያየ በልጥ በረየ|מי שראה נחש נבהל גם מרצועת קליפה|One who has seen a snake is startled by a strip of bark
ሳይደፈርስ አይጠራም|מה שלא נעכר לא יצטלל|What isn't stirred up never clears
ጅብ ከሄደ ውሻ ጮኸ|אחרי שהצבוע הלך, הכלב נבח|The dog barked after the hyena left
በሬ ሆይ ሣሩን አየህና ገደሉን ሳታይ|הו שור, ראית את הדשא ולא ראית את התהום|O ox, you saw the grass but not the cliff
ለቀባሪው አረዱት|סיפרו לקברן על המוות (לחדש למי שכבר יודע)|They broke the news of the death to the gravedigger
ከእጅ አይሻል ዶማ|מעדר שאינו טוב יותר מהיד|A hoe no better than the hand
ላም አለኝ በሰማይ ወተቷንም አላይ|יש לי פרה בשמיים, ואת חלבה איני רואה|I have a cow in the sky, but I never see her milk
አይጥ በበላ ዳዋ ተመታ|העכבר אכל, והשיח הוכה|The mouse ate, and the bush was beaten
ውሻ በበላበት ይጮኻል|הכלב נובח במקום שבו אכל|A dog barks where it has been fed
ከመጠምጠም መማር ይቅደም|לפני חבישת הטורבן יבוא הלימוד|Learning should come before wearing the turban
የጅብ ችኩል ቀንድ ይነክሳል|צבוע נחפז נושך את הקרן|A hasty hyena bites the horn
ሳይቸግር ጤፍ ብድር|ללוות טף בלי צורך (להביא על עצמך צרה)|Borrowing teff without needing it
እሾህን በእሾህ|מוציאים קוץ בקוץ|A thorn is removed with a thorn
ለወሬ የለው ፍሬ|לרכילות אין פרי|Gossip bears no fruit
ድመት መንኩሳ ዓመሏን አትረሳ|גם חתולה שנעשתה נזירה אינה שוכחת את מנהגה|Even a cat turned nun does not forget her habits
ወርቅ ላበደረ ጠጠር|למי שהלווה זהב החזירו חצץ|Pebbles for the one who lent gold
ዓሣ ጎርጓሪ ዘንዶ ያወጣል|מי שנובר אחרי דגים מעלה פיתון|One who probes for fish pulls out a python
ካፍ ከወጣ አፋፍ|מה שיצא מהפה כבר רחוק|What has left the mouth is already over the ridge
ምከረው ምከረው እምቢ ካለ መከራ ይምከረው|ייעץ לו שוב ושוב, ואם יסרב, הצרה תלמד אותו|Advise him again and again; if he refuses, let hardship teach him
የጨነቀው እርጉዝ ያገባል|מי שנואש מתחתן עם אישה הרה|A desperate man marries a pregnant woman
# ניבים
ሆደ ሰፊ|סבלני (מילולית: רחב בטן)|patient, tolerant (literally: wide-bellied)
ልበ ሙሉ|בטוח בעצמו (מילולית: מלא לב)|confident (literally: full-hearted)
ዓይነ አፋር|ביישן (מילולית: ביישן עין)|shy (literally: shy-eyed)
ልበ ደንዳና|קשה לב|hard-hearted
አንገተ ደንዳና|קשה עורף|stubborn, stiff-necked
ቃል ገባ|הבטיח (מילולית: הכניס מילה)|promised (literally: entered a word)
ልብ በል|שים לב|pay attention, take note
ተስፋ ቆረጠ|התייאש (מילולית: חתך תקווה)|gave up hope (literally: cut hope)
እጅ ሰጠ|נכנע (מילולית: נתן יד)|surrendered (literally: gave a hand)
ዓይን አውጣ|חצוף|shameless
ራስ ወዳድ|אנוכי (מילולית: אוהב עצמו)|selfish (literally: self-lover)
እግረ መንገድ|על הדרך, אגב|on the way, incidentally
ልብ ወለድ|בדיון, רומן (מילולית: יליד הלב)|fiction, novel (literally: born of the heart)
ዓይነ ስውር|עיוור|blind person
ጆሮ ጠቢ|מרגל, מצותת (מילולית: יונק אוזן)|spy, eavesdropper (literally: ear-sucker)
አፈ ቀላጤ|דובר (של ארגון)|spokesperson
ልበ ቅን|ישר לב|good-hearted, sincere
ቤት ያፈራው|מה שיש בבית (הזמנה צנועה לאכול)|whatever the house has (modest invitation to eat)
ሆድ ባሰው|נעלב, התמלא עצב|felt hurt, was near tears
ምላሰ ረጅም|חצוף, ארוך לשון|sharp-tongued (literally: long-tongued)
`;
