/*! © Ahmed Qais Hamza. All rights reserved. */ST.lecture({id:"lec03",num:3,title:"تخطيط القلب: كهربائية الخلية والمتجه",titleEn:"ECG (2): Myocardial electrophysiology",date:"2020-12-26",slides:0,media:[],prereq:["lec02:resting","lec02:pump","lec02:conduction"],summary:"إزالة الاستقطاب وإعادته، جهد الفعل ومراحله، خلايا الناظمة والتيار الغريب، هرم الناظمات، انتشار الإشارة، التسجيل بإلكترودات خارجية، والمتجه المحصّل للقلب.",goals:["تشرح خطوة بخطوة شلون الخلية يزول استقطابها ثم يرجع (Na، Ca، K، والمضخة).","ترسم جهد الفعل لخلية العضلة بمراحله 0–4 والأيونات بكل مرحلة، وتقارنه بخلية الناظمة.","تشرح التيار الغريب {Funny current} وشلون ميل المرحلة 4 يغيّر سرعة القلب.","تحفظ هرم الناظمات وسرعة كل مستوى، وتستنتج شنو يصير إذا تعطّل مستوى.","تطبّق قواعد التسجيل بإلكترودين: متى الانحراف موجب أو سالب أو صفر، وليش مقاومة الفولتميتر عالية.","تشرح المتجه المحصّل، الـ VCG، و [[VI]] و [[VM]] و [[VT]] وعلاقتهم بـ QRS."],sections:[{id:"depolarization",title:"إزالة الاستقطاب: شلون تتفعّل الخلية",en:"About cardiac cells (2): depolarization",slides:[],body:`
بالمحاضرة الثانية تركنا الخلية **بالراحة**: برّاها موجب وداخلها سالب ([[–90 mV]]). هسه نشوف شنو يصير لما **تتفعّل**.

:::steps
1. **محفّز كهربائي سالب من برّه** {External negative electric impulse} يحوّل **خارج** الخلية من موجب لسالب، فيخلّي الغشاء **نافذ للصوديوم** {Permeable to Na+}.
2. **دخول** [[Na+]] {Influx of Na+} يخلّي **داخل الخلية أقل سالبية**.
3. لما جهد الغشاء يوصل قيمة معيّنة اسمها **العتبة** {Threshold}، **قنوات صوديوم سريعة** {Fast sodium channels} تنفتح **للحظة** ← **دخول كبير ومفاجئ** لـ [[Na+]].
4. النتيجة: جزء من الخلية **يزول استقطابه** {Depolarizes}: **خارجه يصير سالب** بالنسبة لداخله اللي **يصير موجب**.
5. بسبب فرق تركيز [[Na+]] بين الجزء المزال الاستقطاب والجزء اللي بعده بالراحة، يتولّد **تيار أيوني موضعي** {Local ionic current}.
6. هذه التيارات تكوّن **جبهة إزالة استقطاب** {Depolarization front} **تتحرك** لحد ما **الخلية كلها** يزول استقطابها.
:::


:::analogy
مثل صف أحجار الدومينو: الحجر الأول يحتاج دفعة (المحفّز). إذا الدفعة كافية (وصلت العتبة)، يوگع ويدفع اللي وراه، والموجة تمشي لحالها لآخر الصف (الجبهة).
:::

:::warn لا تخربط الإشارات
- **بالراحة:** برّه **موجب**، جوّه **سالب**.
- **مزال الاستقطاب:** برّه **سالب**، جوّه **موجب**.
يعني إزالة الاستقطاب **تقلب** الإشارات، مو بس «تصفّرها».
:::

:::extra
العتبة تشتغل مثل «الكل أو لا شيء» {All-or-none}: محفّز أضعف من العتبة ما يطلّع جهد فعل، وأي محفّز يتجاوزها يطلّع نفس جهد الفعل الكامل.
:::

:::link
نقطة البداية [[–90 mV]] وتراكيز الأيونات من @lec02:resting. وتذكّر جدول التراكيز: [[Na+]] برّه 145 وجوّه 10، لهذا لما تنفتح قنواته **يدخل**.
:::

:::exam
An external negative electric impulse that converts the outside of a myocardial cell from positive to negative makes the membrane permeable to Na+. The influx of Na+ makes the inside less negative. When the membrane voltage reaches the **threshold**, fast sodium channels open momentarily, giving a sudden larger influx of Na+, so part of the cell depolarizes (exterior negative, interior positive). The difference in Na+ concentration creates a local ionic current between the depolarized and resting parts, producing a **depolarization front** that moves on until the whole cell is depolarized.
:::
`},{id:"repolarization",title:"إعادة الاستقطاب والهضبة",en:"About cardiac cells (2): repolarization",slides:[],body:`
:::steps
1. **أول ما تبدأ** إزالة الاستقطاب، [[K+]] **يطلع** من الخلية {K+ ions flow out} محاولاً يرجّع جهد الراحة.
2. **بنفس الوقت** [[Ca++]] **يدخل** عبر **قنوات الكالسيوم البطيئة** {Slow calcium channels}.
3. بالبداية حركات الأيونات هذه، مع **دخول Na⁺ اللي يتناقص**، **تقريباً تتعادل** ← **جهد الغشاء يتغيّر ببطء** {Slowly varying membrane potential}. هذه هي **الهضبة** {Plateau}.
4. بعدين **قنوات الكالسيوم تنغلق** {Inhibited} ومثلها قنوات الصوديوم، بينما **قنوات** [[K+]] **المفتوحة** ومعها **مضخة** [[Na+/K+]] **يعيدون استقطاب** الخلية {Repolarize}.
5. مرة ثانية تتولّد تيارات موضعية، و**جبهة إعادة استقطاب** {Repolarization front} تمشي لحد ما **الخلية كلها** ترجع للراحة.
:::


:::tip الثلاثي اللي يكفيك
**Na يبدأ** (صعود سريع)، **Ca يطوّل** (الهضبة)، **K يرجّع** (إعادة الاستقطاب)، والمضخة تكمّل الترتيب.
:::

:::why ليش الهضبة مهمة؟
لأنها تخلّي الخلية مزالة الاستقطاب **فترة طويلة**، فالانقباض يكون كافي حتى يطلع الدم. وخلال هذه الفترة الخلية ما تتفعّل مرة ثانية، فالقلب ما «يتشنّج». (الجزء الأخير زيادة للفهم.)
:::

:::link
المضخة اللي بالمحاضرة الثانية (تدخّل K وتطلّع Na وتستهلك ATP) هي اللي تكمّل الترتيب هنا. @lec02:pump
:::

:::exam
As soon as depolarization starts, K+ ions flow out of the cell trying to restore the resting potential, while some Ca++ ions flow inwards through slow calcium channels. At first these movements and the decreasing Na+ influx nearly balance each other, giving a slowly varying membrane potential (plateau). Next the Ca++ and Na+ channels are inhibited, while the open K+ channels together with the Na+/K+ pump repolarize the cell. Local currents again generate a **repolarization front** that propagates until the whole cell is repolarized.
:::
`},{id:"action-potential",title:"جهد الفعل ومراحله الخمسة",en:"The action potential: phases 0–4",slides:[],body:`
## التعريف (الشريحة 4)
**جهد الفعل** {Action potential} يصوّر **تغيّرات جهد الغشاء** أثناء **إزالة الاستقطاب** وبعدها **إعادة الاستقطاب**.
- **بالراحة:** داخل الخلية **سالب** (جهد الراحة {Resting potential}).
- **لما تتفعّل:** الداخل يصير **موجب** بالنسبة للخارج.

## المراحل الخمسة لخلية عضلة البطين (الشريحة 6)
| المرحلة | الاسم | التيار / القناة الرئيسية | شنو يصير |
|---|---|---|---|
| 0 | {Rapid upstroke} صعود سريع | تيار الصوديوم: قنوات [[Nav]] | [[Na+]] يدخل بقوة |
| 1 | {Overshoot} تجاوز | قنوات K طالعة مؤقتة {Transient out K-channels} | نزول بسيط من القمة |
| 2 | {Plateau} هضبة | توازن [[Cav]] و [[Kv]] | الجهد شبه ثابت |
| 3 | {Repolarization} إعادة استقطاب | تيار K أكبر من تيار Ca | يرجع للسالب |
| 4 | {Diastole} راحة | تيار K: قنوات [[Kir]] | ثابت حوالي [[–90 mV]] |


:::tip طريقة حفظ
**0 = Na داخل · 1 = K طالع شوية · 2 = Ca داخل يوازن K طالع · 3 = K طالع · 4 = راحة.**
وكل الأرقام بالشكل: القمة حوالي [[+30 mV]] والراحة حوالي [[–90 mV]].
:::

!sim action-potential

## العقدة الجيبية والـ AV junction مختلفة (ملاحظة الشريحة 4)
خلايا **العقدة الجيبية** و**الـ AV junction** **ما عدها قنوات صوديوم سريعة**. بدالها **قنوات كالسيوم بطيئة** و**قنوات بوتاسيوم** تنفتح لما الجهد يزول استقطابه لحوالي [[–50 mV]].

:::why هذا يفسّر شي من المحاضرة الثانية
ليش النبضة **تتباطأ بالـ AV node**؟ لأن خلاياه تصعد بالكالسيوم **البطيء** مو بالصوديوم السريع. @lec02:conduction
:::

:::warn فخ بالرسم
جهد فعل **خلية الناظمة** ما بيه **مرحلة 1 ولا مرحلة 2**؛ عنده **4 ثم 0 ثم 3** بس، ومرحلته 4 **مو مستوية** (تصعد لحالها).
:::

:::exam
The action potential depicts the changes of the membrane potential during depolarization and the subsequent repolarization. The intracellular environment is negative at rest (resting potential) and becomes positive with respect to the outside when the cell is activated.
Phases of the working myocyte AP: **0** rapid upstroke (Na current, Nav channels); **1** overshoot (transient outward K channels); **2** plateau (balance of Ca and K channels); **3** repolarization (K current > Ca current); **4** diastole (K current, Kir channels).
The cells of the sinus node and AV junction have no fast sodium channels; they have slow calcium channels and potassium channels that open when the membrane is depolarized to about −50 mV.
:::
`},{id:"pacemaker",title:"خلايا الناظمة والتيار الغريب",en:"About cardiac cells (3): the funny current",slides:[],body:`
## خلايا عادية وخلايا ناظمة
- خلايا العضلة العادية **ما يزول استقطابها إلا إذا حفّزها حدث خارجي أو الخلايا المجاورة**.
- خلايا **العقدة الجيبية** {Sinoatrial node} سلوكها **مختلف تماماً**: بالمرحلة **الانبساطية** (المرحلة 4 من جهد الفعل) يصير **إزالة استقطاب تلقائية** {Spontaneous depolarization}، يعني تتفعّل **لحالها**.

## التيار الغريب [[If]]
- هو **المحدد الرئيسي** {Major determinant} لإزالة الاستقطاب الانبساطية.
- تيار **غير عادي**: **دخول خليط من الصوديوم والبوتاسيوم** {Influx of a mix of sodium and potassium ions} يخلّي داخل الخلية **أكثر إيجابية**.
- موجود **أكثر شي بالعقدة الجيبية** {Most prominently expressed in the SAN}، وهذا اللي يخلّيها **الناظمة الطبيعية** {Natural pacemaker} اللي تحدد إيقاع القلب. لهذا يسمونه أحياناً **تيار الناظمة** {Pacemaker current}.

## الدورة كاملة (الشريحة 8)
:::steps
1. [[If]] يرفع الجهد **ببطء** (المرحلة 4).
2. يوصل **العتبة** حوالي [[−50/−40 mV]] ← **إزالة استقطاب أسرع بأيونات** [[Ca++]] تبدأ **المرحلة الانقباضية** {Systolic phase} (المرحلة 0).
3. أول ما الجهد يصير موجب، **قنوات** [[K+]] تنفتح و**خروج** [[K+]] يعيد الاستقطاب (المرحلة 3).
4. لما يوصل **أقل قيمة** [[−60/−70 mV]]، الـ [[If]] يبدأ من جديد والدورة تتكرر.
:::


## شلون تتغيّر سرعة القلب؟ (الشريحة 9)
- إزالة الاستقطاب التلقائية **تتعدّل بتغيير ميل المرحلة 4** {Slope of the spontaneous depolarization}، غالباً بالتأثير على قنوات [[If]].
- **الميل يتحكم بيه الجهاز العصبي اللاإرادي** {Autonomic nervous system}.
- **ميل أشد** {Steeper slope} ← توصل العتبة أسرع ← **الدورة تقصر** {Cycle shortening} ← قلب **أسرع**.
- **ميل أقل** {Less steep slope} ← **الدورة تطول** {Cycle lengthening} ← قلب **أبطأ**.

:::analogy
مثل سطل يمتلي من حنفية ولما يوصل خط معيّن (العتبة) ينگلب ويرجع فارغ: **الحنفية = I_f**. إذا فتحت الحنفية أكثر (ميل أشد) السطل ينگلب أسرع، وإذا سدّيتها شوية (ميل أقل) ينگلب أبطأ. والجهاز العصبي هو اللي يلعب بالحنفية.
:::

:::extra
الجهاز **السمبثاوي** (مثل الأدرينالين وقت الخوف أو الرياضة) يزيد الميل، و**الباراسمبثاوي** (العصب الحائر) يقلله. الأسماء مو مذكورة بالمحاضرة.
:::

:::link
هذا التعديل المستمر من الجهاز العصبي هو سبب إن الـ [[ECG]] **فوضوي** مو حتمي: @lec01:types
:::

:::exam
Common myocardial cells only depolarize when triggered by an external event or by adjacent cells, whereas cells of the sinoatrial node show a spontaneous depolarization during the diastolic phase (phase 4). Its major determinant is the **funny current (If)**, an influx of a mix of Na+ and K+ ions that makes the inside more positive. When the threshold (about −50/−40 mV) is reached, a faster depolarization by Ca++ ions starts the systolic phase; when the potential becomes positive, K+ channels open and the K+ outflux repolarizes the cell; at the most negative potential (−60/−70 mV) the funny current starts again. If is most prominent in the SAN, making it the natural pacemaker ("pacemaker current"). The slope of phase 4 is controlled by the autonomic nervous system: a steeper slope shortens the cycle, a less steep slope lengthens it.
:::
`},{id:"hierarchy",title:"هرم الناظمات: منو يقود القلب؟",en:"Dominant and escape pacemakers",slides:[],body:`
كل محطة بنظام التوصيل عدها **سرعة ذاتية**، وكلما نزلنا للأسفل السرعة تقل:

| المستوى | الدور | السرعة الذاتية |
|---|---|---|
| العقدة الجيبية {Sinus node} | **الناظمة المسيطرة** {Dominant pacemaker} | **60–80 /min** |
| الـ {AV junction} مع حزمة هس | ناظمة كامنة/احتياطية | **40–60 /min** |
| الفرعين الأيمن والأيسر | ناظمة كامنة/احتياطية | **30–40 /min** |
| ألياف بركنجي | ناظمة كامنة/احتياطية | **20–40 /min** |

الثلاثة الأخيرة اسمها **ناظمات كامنة أو احتياطية** {Latent or escape pacemakers}.


## ليش العقدة الجيبية هي اللي تسيطر؟ (استنتاج)
لأنها **الأسرع**: توصل العتبة **قبل الكل**، وتبعث نبضة تفعّل باقي الخلايا **قبل لا** توصل عتبتها بنفسها. فالناظمات الأبطأ «تنتظر» ويتصفّر عدّادها كل نبضة، وما تشتغل إلا إذا العقدة الجيبية سكتت أو النبضة ما وصلتها.

!sim pacemaker

:::tip حفظ الأرقام
**80 ← 60 ← 40 ← 20**: كل مستوى ينزل تقريباً 20. (SA [[60–80]]، AV [[40–60]]، الفروع [[30–40]]، بركنجي [[20–40]].)
:::

:::link
نفس أجزاء نظام التوصيل بالمحاضرة الثانية، بس هنا عرفنا سرعة كل وحدة لو اشتغلت لحالها. ومعدل 70–75 بالدقيقة بالراحة يطيح ضمن مدى العقدة الجيبية. @lec02:conduction
:::

اختبر نفسك على الشكل:


:::exam
Dominant pacemaker: sinus node (SAN), 60–80/min. Latent or escape pacemakers: AV junction including the His bundle, 40–60/min; right and left bundle branches, 30–40/min; Purkinje fibers, 20–40/min.
:::
`},{id:"propagation",title:"انتشار الإشارة بالألياف و gap junctions",en:"Depolarization of a myocardial fiber",slides:[],body:`
- **جبهة إزالة الاستقطاب** تنتشر بألياف عضلة القلب **بنفس الطريقة** اللي تتحرك بيها بخلية أسطوانية وحدة.
- **التيارات الأيونية الموضعية** بين **الخلايا النشطة** {Active cells} و**الخلايا الساكنة** {Resting cells} تزيل استقطاب الساكنة وتفعّلها.
- بسبب **الأقراص البينية** و{Gap junctions}، النبضة **تنتشر بسرعة بكل الاتجاهات**.
- **لكن** الـ gap junctions **موجودة بس بالنهايات القصيرة** للخلايا ← الانتشار **سريع جداً بالاتجاه الطولي** {Longitudinal} و**أبطأ بالاتجاه العرضي** {Transversal}.


:::analogy
تخيّل ممر طويل من غرف، والأبواب **بس بنهايات الغرف**: تمشي على طول الممر بسرعة (من باب لباب)، بس إذا تريد تعبر للممر اللي جنبك لازم تدوّر على باب. هذا الطولي مقابل العرضي.
:::

## خلاصة الشريحة 12
- **التوصيل السريع جداً** بين الخلايا سببه **gap junctions** مقاومتها الكهربائية واطئة.
- الخلايا تتفرّع بنهاياتها وتكوّن **سنسيتيوم** {Syncytium} ← **إزالة استقطاب سريعة لكل العضلة**.

:::extra
الخلية اللي توها زال استقطابها بالشكل اسمها **depolarized refractory cell**: «حرونة» يعني ما تتفعّل مرة ثانية فوراً، وهذا يخلي الموجة تمشي **لقدّام بس** وما ترجع لورا.
:::

:::link
الـ syncytium والأقراص البينية بالمحاضرة الثانية: @lec02:cells
:::


:::exam
A depolarization front propagates through the fibers of the heart muscle in the same way as through a single cylindrical cell: local ionic currents between active and resting cells depolarize the resting cells. Due to the intercalated disks with their gap junctions, the impulse spreads rapidly in all directions; however, gap junctions are only present at the short ends of the cells, so depolarization propagates very fast in the longitudinal direction and less fast in the transversal direction. Cardiac cells form a syncytium, causing fast depolarization of the whole myocardium.
:::
`},{id:"recording",title:"تسجيل الجهد بإلكترودات خارجية",en:"Recording a voltage by external electrodes",slides:[],body:`
## القواعد الذهبية (الشريحة 14)
1. **الجهد دائماً ينقاس بين إلكترودين** {Always measured between TWO electrodes}.
2. **فرق الجهد يتولّد فقط من جبهة متحركة**: جبهة إزالة استقطاب أو إعادة استقطاب.
3. **خلية ساكنة** أو **خلية مزالة الاستقطاب بالكامل** **ما تحرّك مؤشر الفولتميتر**.

## متى الانحراف موجب؟ (الشريحة 15)
- الفولتميتر يعطي **انحراف موجب** {Positive deflection} إذا **متجه الجهد** {Voltage vector} **يأشّر نحو قطبه الموجب**.
- يمر **تيار صغير جداً** خلال الفولتميتر من قطبه الموجب لقطبه السالب.
- لهذا **المقاومة الداخلية للفولتميتر لازم تكون عالية جداً** {Extremely high internal resistance}: حتى هذا التيار الصغير **ما يأثر على حالة المصدر**، يعني **ما يغيّر توزيع الأيونات حول الخلية**.


!sim electrodes

## من خلية وحدة للقلب كله
- لأن الخلايا المتفرعة مترابطة كهربائياً بقوة، **خلايا كثيرة يزول استقطابها بنفس الوقت** بمناطق مختلفة من البطينين.
- متجهات هذه الخلايا **تنجمع بمتجه محصّل واحد** {Resultant vector}.
- لما جبهة تمشي بسرعة بمنطقة من القلب، تولّد متجه جهد، و**تيار كهربائي صغير يمر بالجسم** لأن **الجسم موصل جيد** {Good conductor}.
- **جهاز الـ ECG يتصرف مثل الفولتميتر**: إذا المتجه يأشّر نحو **الموصل الموجب** {Positive connector} ← **انحراف موجب**.

| بالشكل | معناه |
|---|---|
| noninverting input (positive connector) | المدخل الموجب لجهاز الـ ECG |
| inverting input (negative connector) | المدخل السالب |
| voltage vector | يأشّر من الجزء المزال الاستقطاب (−) للجزء الساكن (+) |

:::tip القاعدة اللي تحل أغلب الأسئلة
**إزالة استقطاب جاية نحو القطب الموجب = انحراف لفوق.** إذا بعيدة عنه = لجوة. وإذا عمودية على الخط بين الإلكترودين ≈ صفر. (وإعادة الاستقطاب بنفس الاتجاه تعطي العكس.)
:::

:::why ليش المقاومة الداخلية لازم عالية؟
مثل مقياس ضغط إطار السيارة: إذا المقياس يطلّع هوا كثير وهو يقيس، يغيّر الضغط اللي يحاول يقيسه. الفولتميتر بمقاومة واطئة يسحب تيار كبير ويغيّر توزيع الأيونات حول الخلية، فالقراءة تصير غلط.
:::

:::link
هذا بالضبط مبدأ «أقل فقدان للمعلومات» بمرحلة اكتساب البيانات بالمحاضرة الأولى، والمدخل الموجب والسالب هم مداخل المكبّر الفرقي بالـ Analog signal conditioning. @lec01:acquisition
:::

:::extra
موجة T موجبة (لفوق) رغم إنها إعادة استقطاب. ليش؟ لأن إعادة استقطاب البطينين تمشي **بالاتجاه المعاكس** لإزالة الاستقطاب، فالإشارتين المعكوستين تعطي نفس الاتجاه.
:::


:::exam
A voltage is always measured between two electrodes. A potential difference is only caused by a propagating front (depolarization or repolarization); a resting or fully depolarized cell gives no deflection. The voltmeter shows a positive deflection if the voltage vector points towards its positive pole. A very small current flows through the voltmeter from its positive to its negative pole, so its internal resistance must be extremely high, so that the current does not affect the source (the ion distribution around the cell). Many cells depolarize simultaneously; their voltage vectors combine into one resultant vector, and a tiny current flows through the body (a good conductor). The ECG recorder acts as a voltmeter: when the vector points to its positive connector (noninverting input), it registers a positive deflection.
:::
`},{id:"heart-vector",title:"المتجه المحصّل للقلب",en:"The resultant heart vector during ventricular depolarization",slides:[],body:`
- **تفعيل البطينين** يتكوّن من **سلسلة جبهات تفعيل متتابعة** {Series of sequential activation fronts}.
- **بكل لحظة**، متجهات هذه الجبهات **تنجمع بمتجه محصّل واحد** {One resultant vector}.
- المتجه المحصّل **يتغيّر باستمرار** والبطينين يتفعّلون تدريجياً.

:::tip المتجه المحصّل مو ثابت
- **اتجاهه بالفضاء يتغيّر باستمرار** {Its direction changes continuously}.
- **مقداره يتغيّر طول الوقت** {Its magnitude changes all the time}.
:::

## الشريحة 18
- يسار: انتشار إزالة الاستقطاب من **10 لـ 90 ms**، وبكل رسمة بس **المتجه المحصّل** بذيك اللحظة.
- عند **50 ms**: متجه البطين الأيمن (2) ومتجه الأيسر (1) **يصيرون بنفس الوقت** {RV and LV vectors occurring simultaneously}، ومجموعهم = **المتجه المحصّل** (البرتقالي).


:::analogy
لعبة شد الحبل: البطين الأيسر يسحب لجهة والأيمن لجهة، والحبل يتحرك باتجاه **المحصّلة**. ولأن الأيسر **أقوى** (كتلته أكبر)، المحصّلة تميل لجهته.
:::

!sim heart-vector

:::exam
Ventricular activation consists of a series of sequential activation fronts. At each moment, the vectors of these fronts may be combined into one resultant vector. The resultant heart vector is not constant: its direction in space changes continuously and its magnitude changes all the time. At 50 ms, for example, the RV and LV vectors occur simultaneously and add into the resultant vector.
:::
`},{id:"vcg",title:"الـ VCG والمتجهات VI و VM و VT",en:"Vectorcardiogram · initial, main and terminal vectors",slides:[],body:`
- **رأس** المتجه المحصّل يرسم **حلقة مغلقة** {Closed loop} بالفضاء.
- **إسقاط** {Projection} هذا المسار هو **مخطط المتجه القلبي** {Vectorcardiogram} أو [[VCG]].

## المتجهات الثلاثة (الشريحة 19)
تصير **بالتتابع** {Sequentially}:

| المتجه | الاسم | يقابل بالـ ECG |
|---|---|---|
| [[VI]] | {Initial vector} المتجه الابتدائي | **بداية** مركّب QRS |
| [[VM]] | {Main vector} المتجه الرئيسي | **قمة موجة R** |
| [[VT]] | {Terminal vector} المتجه النهائي | **نهاية** مركّب QRS |


:::tip حفظ
**I**nitial = بداية، **M**ain = القمة، **T**erminal = النهاية. والـ VM هو الأطول لأنه وقت تفعيل كتلة البطين الأيسر الكبيرة.
:::

:::link
الـ VCG والـ ECG نفس المعلومة بشكلين: الـ VCG **تمثيل بديل** للإشارة، بالضبط مثل ما گالت المحاضرة الأولى عن أهداف المعالجة. وكل QRS بالـ ECG هو **إسقاط** هذه الحلقة على خط إلكترودين. @lec01:why-process
:::

:::link
بالمحاضرة الثانية QRS = «النشاط الكهربائي للبطينين». هسه تعرف تفصيله: بداية = VI، القمة = VM، النهاية = VT. @lec02:waves
:::


:::exam
The point of the resultant heart vector traces a closed loop in space; the projection of this path is the **vectorcardiogram (VCG)**. The initial vector (VI) occurs at the start of the QRS complex, the main vector (VM) at the peak of the R wave, and the terminal vector (VT) at the end of the QRS complex; VI, VM and VT occur sequentially.
:::
`}],slideNotes:{},keyPoints:["إزالة الاستقطاب: محفّز ← Na يدخل ← **العتبة** ← قنوات Na **السريعة** ← برّه سالب وجوّه موجب ← تيار موضعي ← **جبهة** تمشي.","إعادة الاستقطاب: K يطلع + Ca يدخل (بطيئة) = **هضبة**، بعدين Ca و Na تنغلق و K والمضخة يرجّعون الخلية.","جهد الفعل: 0 Na داخل · 1 K طالع مؤقت · 2 هضبة Ca/K · 3 K طالع · 4 راحة (Kir). من −90 لحوالي +30 mV.","خلايا SA و AV junction **ما عدها قنوات Na سريعة**: صعودها بالـ Ca البطيء، وقنوات K تنفتح عند حوالي −50 mV.","خلايا الناظمة: **إزالة استقطاب تلقائية بالمرحلة 4** بسبب **If** (خليط Na و K يدخل).","العتبة −50/−40 mV ← صعود بالـ Ca ← K يطلع ← أقل قيمة −60/−70 mV ← If من جديد.","ميل المرحلة 4 يتحكم بيه **الجهاز العصبي اللاإرادي**: أشد = دورة أقصر = أسرع، أقل = دورة أطول = أبطأ.","الهرم: SAN **60–80** (مسيطرة)، AV junction **40–60**، الفروع **30–40**، بركنجي **20–40** (احتياطية).","gap junctions بنهايات الخلايا ← الانتشار **الطولي أسرع** من العرضي. والـ syncytium يخلي العضلة كلها تتفعّل بسرعة.","الجهد ينقاس **بين إلكترودين**، و**الجبهة المتحركة فقط** تعطي قراءة؛ الخلية الساكنة أو المزالة بالكامل = صفر.","انحراف **موجب** إذا المتجه يأشّر نحو القطب **الموجب**. مقاومة الفولتميتر **عالية جداً** حتى ما يغيّر الأيونات.","جهاز الـ ECG = فولتميتر: noninverting = موجب، inverting = سالب. والجسم موصل جيد.","المتجه المحصّل **يتغيّر اتجاهه ومقداره** باستمرار، ورأسه يرسم حلقة؛ إسقاطها = **VCG**.","**VI** بداية QRS، **VM** قمة R، **VT** نهاية QRS، بالتتابع."],numbers:[{label:"جهد الراحة لخلية العضلة",value:"≈ −90 mV",ref:"action-potential"},{label:"قمة جهد الفعل بالشكل (الشريحة 5)",value:"≈ +30 mV",ref:"action-potential"},{label:"عتبة خلية العقدة الجيبية",value:"−50 / −40 mV",ref:"pacemaker"},{label:"أقل جهد بخلية الناظمة (بداية If)",value:"−60 / −70 mV",ref:"pacemaker"},{label:"جهد انفتاح قنوات Ca البطيئة و K بخلايا SA و AV",value:"≈ −50 mV",ref:"action-potential"},{label:"سرعة العقدة الجيبية (الناظمة المسيطرة)",value:"60–80 /min",ref:"hierarchy"},{label:"سرعة الـ AV junction مع حزمة هس",value:"40–60 /min",ref:"hierarchy"},{label:"سرعة الفرعين الأيمن والأيسر",value:"30–40 /min",ref:"hierarchy"},{label:"سرعة ألياف بركنجي",value:"20–40 /min",ref:"hierarchy"},{label:"مدة انتشار إزالة استقطاب البطينين بالشريحة 18",value:"10 → 90 ms",ref:"heart-vector"},{label:"اللحظة اللي يصير بيها متجه RV و LV سوا بالشكل",value:"50 ms",ref:"heart-vector"},{label:"قراءة الفولتميتر عند الجبهة بالشريحة 16",value:"90 mV",ref:"recording"},{label:"عدد مراحل جهد الفعل لخلية العضلة",value:"5 (0–4)",ref:"action-potential"}],glossary:[{en:"Threshold",ar:"العتبة",def:"قيمة الجهد اللي إذا وصلها الغشاء تنفتح القنوات السريعة ويبدأ جهد الفعل. بخلايا الناظمة حوالي −50/−40 mV.",aliases:["Threshold potential"]},{en:"Fast sodium channels",ar:"قنوات الصوديوم السريعة",def:"تنفتح للحظة عند العتبة وتدخّل Na⁺ بقوة (المرحلة 0). غير موجودة بخلايا SA و AV.",aliases:["Fast sodium channel","Nav"]},{en:"Local ionic current",ar:"تيار أيوني موضعي",def:"تيار بين الجزء المزال الاستقطاب والجزء الساكن، يكوّن الجبهة.",aliases:["Local ionic currents","Local currents"]},{en:"Depolarization front",ar:"جبهة إزالة الاستقطاب",def:"الحد المتحرك بين الجزء المزال الاستقطاب والساكن.",aliases:["Depolarization front","Front"]},{en:"Repolarization",ar:"إعادة الاستقطاب",def:"رجوع الخلية للراحة: K⁺ يطلع ومعه المضخة.",aliases:["Repolarize","Repolarized"]},{en:"Repolarization front",ar:"جبهة إعادة الاستقطاب",def:"الحد المتحرك بين الجزء اللي رجع للراحة والجزء اللي بعده مزال الاستقطاب."},{en:"Slow calcium channels",ar:"قنوات الكالسيوم البطيئة",def:"تدخّل Ca⁺⁺ وتسوي الهضبة بخلية العضلة، والصعود بخلايا الناظمة.",aliases:["Slow calcium channel","Cav"]},{en:"Plateau",ar:"الهضبة",def:"المرحلة 2: توازن Ca⁺⁺ الداخل و K⁺ الطالع فالجهد شبه ثابت."},{en:"Action potential",ar:"جهد الفعل",def:"منحنى تغيّرات جهد الغشاء أثناء إزالة الاستقطاب ثم إعادته.",aliases:["AP"]},{en:"Rapid upstroke",ar:"الصعود السريع",def:"المرحلة 0 بخلية العضلة: Na⁺ يدخل عبر قنوات Nav.",aliases:["Phase 0"]},{en:"Overshoot",ar:"التجاوز",def:"المرحلة 1: قنوات K طالعة مؤقتة تنزّل الجهد شوية من القمة.",aliases:["Phase 1"]},{en:"Diastole",ar:"الانبساط (المرحلة 4)",def:"المرحلة 4 بجهد الفعل: راحة بخلية العضلة (Kir)، وإزالة استقطاب تلقائية بخلية الناظمة.",aliases:["Phase 4","Diastolic phase"]},{en:"Kir channels",ar:"قنوات Kir",def:"قنوات بوتاسيوم تحافظ على جهد الراحة بالمرحلة 4.",aliases:["Kir"]},{en:"Spontaneous depolarization",ar:"إزالة استقطاب تلقائية",def:"صعود الجهد لحاله بالمرحلة 4 بخلايا الناظمة بدون محفّز خارجي."},{en:"Funny current",ar:"التيار الغريب",def:"If: دخول خليط Na⁺ و K⁺ يرفع الجهد بالمرحلة 4. المحدد الرئيسي لإزالة الاستقطاب التلقائية.",aliases:["If","Pacemaker current"]},{en:"Natural pacemaker",ar:"الناظمة الطبيعية",def:"العقدة الجيبية، لأن If موجود بيها أكثر شي."},{en:"Systolic phase",ar:"المرحلة الانقباضية",def:"بخلية الناظمة: الصعود بالكالسيوم بعد العتبة (المرحلة 0)."},{en:"Autonomic nervous system",ar:"الجهاز العصبي اللاإرادي",def:"يتحكم بميل المرحلة 4 فيغيّر سرعة القلب."},{en:"Slope of phase 4",ar:"ميل المرحلة 4",def:"سرعة صعود الجهد بالمرحلة 4: أشد = دورة أقصر، أقل = دورة أطول.",aliases:["Steeper slope","Less steep slope","Slope"]},{en:"Cycle shortening",ar:"قِصر الدورة",def:"نتيجة الميل الأشد: قلب أسرع."},{en:"Cycle lengthening",ar:"طول الدورة",def:"نتيجة الميل الأقل: قلب أبطأ."},{en:"Dominant pacemaker",ar:"الناظمة المسيطرة",def:"العقدة الجيبية، 60–80/min، لأنها الأسرع."},{en:"Escape pacemakers",ar:"الناظمات الاحتياطية (الكامنة)",def:"AV junction 40–60، الفروع 30–40، بركنجي 20–40. تشتغل إذا الأعلى منها سكت.",aliases:["Latent pacemakers","Latent or escape pacemakers","Escape pacemaker"]},{en:"Active cell",ar:"خلية نشطة",def:"خلية يزول استقطابها هسه وتفعّل الخلايا المجاورة بالتيار الموضعي.",aliases:["Active cells"]},{en:"Resting cells",ar:"خلايا ساكنة",def:"خلايا بالراحة تنتظر التيار حتى تتفعّل.",aliases:["Resting cell"]},{en:"Refractory cell",ar:"خلية حرونة",def:"خلية توها زال استقطابها وما تتفعّل مرة ثانية فوراً.",aliases:["Depolarized refractory cell"]},{en:"Longitudinal",ar:"طولي",def:"باتجاه طول الخلايا؛ الانتشار أسرع بيه لأن gap junctions بالنهايات."},{en:"Transversal",ar:"عرضي",def:"بعرض الخلايا؛ الانتشار أبطأ بيه."},{en:"Voltmeter",ar:"فولتميتر",def:"جهاز قياس الجهد بين قطبين؛ لازم مقاومته الداخلية عالية جداً. جهاز الـ ECG يتصرف مثله."},{en:"Voltage vector",ar:"متجه الجهد",def:"سهم يأشّر من الجزء المزال الاستقطاب للجزء الساكن؛ إذا يأشّر نحو القطب الموجب = انحراف موجب."},{en:"Positive deflection",ar:"انحراف موجب",def:"حركة المؤشر أو الموجة لفوق.",aliases:["Deflection"]},{en:"Internal resistance",ar:"المقاومة الداخلية",def:"لازم تكون عالية جداً بالفولتميتر حتى ما يسحب تيار يغيّر المصدر.",aliases:["Extremely high internal resistance"]},{en:"Noninverting input",ar:"المدخل غير العاكس (الموجب)",def:"الموصل الموجب لجهاز الـ ECG.",aliases:["Positive connector"]},{en:"Inverting input",ar:"المدخل العاكس (السالب)",def:"الموصل السالب لجهاز الـ ECG.",aliases:["Negative connector"]},{en:"Good conductor",ar:"موصل جيد",def:"الجسم موصل جيد، فتيار صغير من القلب يوصل للإلكترودات على الجلد."},{en:"Resultant vector",ar:"المتجه المحصّل",def:"مجموع متجهات كل الجبهات بلحظة وحدة؛ اتجاهه ومقداره يتغيّرون باستمرار.",aliases:["Resultant heart vector"]},{en:"Activation fronts",ar:"جبهات التفعيل",def:"تفعيل البطينين = سلسلة جبهات متتابعة.",aliases:["Sequential activation fronts"]},{en:"Vectorcardiogram",ar:"مخطط المتجه القلبي",def:"إسقاط الحلقة اللي يرسمها رأس المتجه المحصّل.",aliases:["VCG"]},{en:"Initial vector",ar:"المتجه الابتدائي",def:"VI: بداية مركّب QRS.",aliases:["VI"]},{en:"Main vector",ar:"المتجه الرئيسي",def:"VM: قمة موجة R، أطول متجه.",aliases:["VM"]},{en:"Terminal vector",ar:"المتجه النهائي",def:"VT: نهاية مركّب QRS.",aliases:["VT"]}],cards:[{q:"شنو اللي يفتح قنوات الصوديوم السريعة؟",a:"وصول جهد الغشاء لـ **العتبة** {Threshold}."},{q:"بالخلية **المزالة الاستقطاب**، الخارج ___ والداخل ___",a:"الخارج **سالب** والداخل **موجب** (عكس الراحة)."},{q:"شنو يسبب الهضبة {Plateau}؟",a:"توازن **Ca⁺⁺ الداخل** (قنوات بطيئة) و **K⁺ الطالع** (مع Na المتناقص)."},{q:"منو يعيد استقطاب الخلية بالأخير؟",a:"قنوات **K⁺ المفتوحة** مع **مضخة Na⁺/K⁺**."},{q:"مراحل جهد فعل خلية العضلة وأيون كل مرحلة؟",a:"0 Na داخل · 1 K طالع مؤقت · 2 Ca يوازن K · 3 K طالع · 4 راحة (Kir)."},{q:"شنو الفرق الأيوني بين خلية العقدة الجيبية وخلية العضلة بالمرحلة 0؟",a:"العقدة الجيبية **ما عدها قنوات Na سريعة**؛ صعودها بالـ **Ca⁺⁺** البطيء."},{q:"شنو التيار الغريب If؟",a:"دخول **خليط Na⁺ و K⁺** يخلي الداخل أكثر إيجابية؛ المحدد الرئيسي لإزالة الاستقطاب التلقائية بالمرحلة 4."},{q:"ليش العقدة الجيبية هي الناظمة الطبيعية؟",a:"لأن **If موجود بيها أكثر شي**، فهي **الأسرع** وتسبق الكل."},{q:"شنو يصير بسرعة القلب إذا ميل المرحلة 4 صار أشد؟",a:"**الدورة تقصر** ← القلب **أسرع**."},{q:"سرعة كل ناظمة بالهرم؟",a:"SAN 60–80 · AV junction+His 40–60 · الفروع 30–40 · بركنجي 20–40 /min."},{q:"ليش الانتشار الطولي أسرع من العرضي؟",a:"لأن الـ **gap junctions** موجودة **بس بالنهايات القصيرة** للخلايا."},{q:"متى الفولتميتر يعطي صفر رغم وجود خلية بين إلكتروديه؟",a:"إذا الخلية **كلها ساكنة** أو **كلها مزالة الاستقطاب**: ماكو جبهة متحركة."},{q:"ليش مقاومة الفولتميتر الداخلية لازم عالية جداً؟",a:"حتى التيار الصغير اللي يمر بيه **ما يغيّر حالة المصدر** (توزيع الأيونات حول الخلية)."},{q:"شنو يقابل VI و VM و VT بالـ ECG؟",a:"VI بداية QRS · VM قمة R · VT نهاية QRS."},{q:"شنو الـ vectorcardiogram؟",a:"**إسقاط** الحلقة المغلقة اللي يرسمها رأس المتجه المحصّل."}],quiz:[{type:"order",level:2,ref:"depolarization",q:"رتّب خطوات إزالة الاستقطاب:",items:["محفّز سالب من برّه يخلّي الغشاء نافذ للـ Na⁺","Na⁺ يدخل والداخل يصير أقل سالبية","الجهد يوصل العتبة","قنوات Na السريعة تنفتح ودخول Na كبير","الخارج يصير سالب والداخل موجب","تيار موضعي وجبهة تمشي على الخلية"]},{type:"mcq",level:1,ref:"depolarization",q:"قنوات الصوديوم السريعة تنفتح لما:",options:["الجهد يوصل العتبة","الجهد يوصل −90 mV","المضخة تتوقف","الكالسيوم يدخل"],answer:0},{type:"tf",level:2,ref:"depolarization",trap:!0,q:"بالخلية المزالة الاستقطاب، خارج الخلية يبقى موجب بس أقل من قبل.",answer:!1,explain:"إزالة الاستقطاب **تقلب** الإشارات: الخارج يصير **سالب** والداخل **موجب**."},{type:"mcq",level:2,ref:"depolarization",q:"شنو اللي يكوّن جبهة إزالة الاستقطاب؟",options:["تيارات أيونية موضعية بين الجزء المزال الاستقطاب والجزء الساكن","مضخة Na/K","دخول الكالسيوم فقط","التيار الغريب"],answer:0},{type:"mcq",level:2,ref:"repolarization",q:"الهضبة {Plateau} بجهد فعل خلية العضلة سببها:",options:["توازن Ca⁺⁺ الداخل و K⁺ الطالع","دخول Na⁺ السريع","توقف كل القنوات","خروج Cl⁻"],answer:0},{type:"multi",level:2,ref:"repolarization",q:"منو يشارك بإعادة استقطاب الخلية بالأخير؟ (اختر كل الصحيح)",options:["قنوات K⁺ المفتوحة","مضخة Na⁺/K⁺","قنوات Na السريعة","قنوات Ca البطيئة"],answer:[0,1]},{type:"tf",level:2,ref:"repolarization",q:"أول ما تبدأ إزالة الاستقطاب، K⁺ يبدأ يطلع من الخلية.",answer:!0},{type:"match",level:2,ref:"action-potential",q:"وصّل كل مرحلة بتيارها الرئيسي:",pairs:[["Phase 0","Na⁺ داخل (Nav)"],["Phase 1","K⁺ طالع مؤقت"],["Phase 2","توازن Ca⁺⁺ و K⁺"],["Phase 3","K⁺ أكبر من Ca⁺⁺"],["Phase 4","تيار K (Kir)"]]},{type:"mcq",level:1,ref:"action-potential",q:"المرحلة 2 بجهد فعل خلية العضلة اسمها:",options:["Plateau","Rapid upstroke","Overshoot","Diastole"],answer:0},{type:"tf",level:2,ref:"action-potential",q:"خلايا العقدة الجيبية والـ AV junction عدها قنوات صوديوم سريعة.",answer:!1,explain:"ما عدها؛ عدها قنوات **كالسيوم بطيئة** وقنوات بوتاسيوم تنفتح عند حوالي −50 mV."},{type:"mcq",level:3,ref:"action-potential",trap:!0,q:"أي مراحل **ما موجودة** بجهد فعل خلية الناظمة؟",options:["المرحلة 1 و 2","المرحلة 0 و 3","المرحلة 4 فقط","كلها موجودة"],answer:0,explain:"خلية الناظمة: 4 ← 0 ← 3 فقط. ماكو overshoot ولا plateau."},{type:"mcq",level:3,ref:"action-potential",trap:!0,q:"لو منعنا قنوات الصوديوم السريعة بخلية عضلة البطين، شلون يصير صعود المرحلة 0؟",options:["أبطأ بكثير (يشبه خلية الناظمة)","أسرع","ما يتغيّر","يصير نزول بدل صعود"],answer:0,explain:"استنتاج: الصعود السريع جاي من Na السريع. بدونه يبقى بس الكالسيوم البطيء، فالصعود يصير بطيء، وهذا بالضبط سبب بطء خلايا الـ AV node."},{type:"mcq",level:2,ref:"action-potential",q:"ليش النبضة تتباطأ بالـ AV node (حسب المحاضرة الثالثة)؟",options:["لأن خلاياه ما عدها قنوات Na سريعة وصعودها بالكالسيوم البطيء","لأنه أبعد من القلب","لأن ماكو gap junctions بالقلب","لأن المضخة متوقفة بيه"],answer:0},{type:"mcq",level:1,ref:"pacemaker",q:"التيار الغريب {Funny current} يتكوّن من:",options:["دخول خليط من Na⁺ و K⁺","خروج Cl⁻","دخول Ca⁺⁺ فقط","خروج K⁺ فقط"],answer:0},{type:"mcq",level:2,ref:"pacemaker",q:"إزالة الاستقطاب التلقائية بخلايا العقدة الجيبية تصير بالمرحلة:",options:["4 (الانبساطية)","0","2","1"],answer:0},{type:"fill",level:2,ref:"pacemaker",q:"العتبة بخلية العقدة الجيبية حوالي ___ mV.",answer:["-50/-40","−50/−40","-40/-50","-50 / -40","-50 to -40","-45","-50","-40"],placeholder:"مثل -70"},{type:"mcq",level:2,ref:"pacemaker",q:"بعد العتبة بخلية الناظمة، الصعود السريع يصير بأيونات:",options:["Ca⁺⁺","Na⁺ عبر قنوات سريعة","Cl⁻","K⁺ داخل"],answer:0},{type:"mcq",level:2,ref:"pacemaker",q:"منو يتحكم بميل المرحلة 4؟",options:["الجهاز العصبي اللاإرادي","مضخة Na/K فقط","الـ Purkinje","الـ digitalis"],answer:0},{type:"mcq",level:2,ref:"pacemaker",q:"ميل أشد بالمرحلة 4 يؤدي إلى:",options:["قِصر الدورة وقلب أسرع","طول الدورة وقلب أبطأ","توقف القلب","ماكو تأثير"],answer:0},{type:"mcq",level:3,ref:"pacemaker",trap:!0,q:"دواء يمنع قنوات If جزئياً. شنو تتوقع يصير؟",options:["ميل المرحلة 4 يقل والقلب يبطأ","القلب يسرع","جهد الراحة لخلايا العضلة يتغيّر لـ +30","يختفي QRS"],answer:0,explain:"If هو المحدد الرئيسي للميل. أقل If ← ميل أقل ← دورة أطول ← قلب أبطأ. (فعلاً أكو دواء بهذا المبدأ، بس اسمه مو مطلوب.)"},{type:"tf",level:2,ref:"pacemaker",trap:!0,q:"خلايا عضلة البطين العادية تزيل استقطابها لحالها إذا ما وصلها أي محفّز.",answer:!1,explain:"خلايا العضلة العادية **تحتاج محفّز** خارجي أو من الخلايا المجاورة. الإزالة التلقائية للخلايا الناظمة."},{type:"match",level:1,ref:"hierarchy",q:"وصّل كل ناظمة بسرعتها الذاتية:",pairs:[["Sinus node","60–80 /min"],["AV junction + His","40–60 /min"],["Bundle branches","30–40 /min"],["Purkinje fibers","20–40 /min"]]},{type:"mcq",level:2,ref:"hierarchy",q:"لو العقدة الجيبية تعطّلت، منو ياخذ القيادة وبأي سرعة؟",options:["AV junction بسرعة 40–60/min","Purkinje بسرعة 60–80/min","القلب يتوقف","الفروع بسرعة 80/min"],answer:0},{type:"mcq",level:3,ref:"hierarchy",trap:!0,q:"ليش الـ AV junction **ما يفرض** إيقاعه (40–60) على القلب بالحالة الطبيعية رغم إنه يگدر يولّد نبضات؟",options:["لأن العقدة الجيبية أسرع وتفعّله قبل لا يوصل عتبته بنفسه","لأنه ما عنده تيار If نهائياً","لأن الـ digitalis يمنعه","لأنه أسرع من العقدة الجيبية"],answer:0,explain:"الناظمة الأسرع تسبق وتعيد ضبط الأبطأ كل نبضة. لهذا تسمى «احتياطية»."},{type:"mcq",level:3,ref:"hierarchy",trap:!0,q:"لو العقدة الجيبية **والـ** AV junction تعطّلوا سوا، سرعة القلب المتوقعة:",options:["30–40 /min (الفروع)","60–80 /min","40–60 /min","صفر دائماً"],answer:0},{type:"tf",level:1,ref:"hierarchy",q:"العقدة الجيبية هي الناظمة المسيطرة {Dominant pacemaker}.",answer:!0},{type:"mcq",level:1,ref:"propagation",q:"الانتشار بألياف عضلة القلب أسرع بالاتجاه:",options:["الطولي","العرضي","متساوي بكل الاتجاهات تماماً","من الخارج للداخل فقط"],answer:0},{type:"mcq",level:2,ref:"propagation",q:"سبب إن الانتشار الطولي أسرع:",options:["gap junctions موجودة بس بالنهايات القصيرة للخلايا","الخلايا قصيرة جداً","ماكو gap junctions بالقلب","قنوات Ca أكثر بالطول"],answer:0},{type:"mcq",level:3,ref:"propagation",trap:!0,q:"لو الـ gap junctions كانت موزعة بالتساوي على كل جوانب الخلية، شنو يتغيّر؟",options:["الانتشار يصير تقريباً متساوي طولياً وعرضياً","الانتشار يتوقف","العرضي يصير أسرع من الطولي بكثير","ماكو أي فرق"],answer:0,explain:"الفرق بين الاتجاهين جاي من مكان الوصلات. إذا صارت بكل الجوانب، الفرق يختفي تقريباً."},{type:"mcq",level:2,ref:"propagation",q:"بالشريحة 13، الخلية اللي توها زال استقطابها وما تتفعّل مرة ثانية فوراً اسمها:",options:["Depolarized refractory cell","Active cell","Resting cell","Pacemaker cell"],answer:0},{type:"mcq",level:1,ref:"recording",q:"الجهد الكهربائي دائماً ينقاس:",options:["بين إلكترودين","بإلكترود واحد","داخل الخلية فقط","بدون إلكترودات"],answer:0},{type:"multi",level:2,ref:"recording",q:"متى الفولتميتر يقرأ **صفر**؟ (اختر كل الصحيح)",options:["الخلية كلها ساكنة","الخلية كلها مزالة الاستقطاب","الجبهة بالنص وتتحرك نحو الموجب","الجبهة تتحرك نحو السالب"],answer:[0,1]},{type:"mcq",level:2,ref:"recording",q:"الانحراف يكون موجب إذا متجه الجهد:",options:["يأشّر نحو القطب الموجب","يأشّر نحو القطب السالب","عمودي على الخط","صفر"],answer:0},{type:"mcq",level:2,ref:"recording",q:"ليش المقاومة الداخلية للفولتميتر لازم تكون عالية جداً؟",options:["حتى التيار الصغير ما يغيّر توزيع الأيونات حول الخلية","حتى القراءة تصير أكبر","حتى يتحمّل فولتية عالية","حتى يقلل الضوضاء البيضاء"],answer:0},{type:"mcq",level:3,ref:"recording",trap:!0,q:"لو بدّلنا سلكي جهاز الـ ECG (الموجب مكان السالب)، شنو يصير بالموجات؟",options:["تنقلب (اللي كان لفوق يصير لجوة)","تختفي","تصير أكبر","ما تتغيّر"],answer:0,explain:"نفس المتجه، بس هسه يأشّر نحو القطب السالب ← انحراف معكوس."},{type:"mcq",level:3,ref:"recording",trap:!0,q:"جبهة **إعادة استقطاب** تمشي نحو القطب الموجب. الانحراف:",options:["سالب","موجب","صفر","ما ينعرف"],answer:0,explain:"بإعادة الاستقطاب الجزء اللي ورا الجبهة صار موجب برّه، فالمتجه يأشّر **بعكس** اتجاه الحركة ← نحو السالب ← انحراف سالب. استنتاج من قاعدة المحاضرة."},{type:"mcq",level:3,ref:"recording",trap:!0,q:"إلكترودين موضوعين بحيث المتجه **عمودي** على الخط بينهم. القراءة؟",options:["تقريباً صفر","أعلى قيمة","سالبة دائماً","90 mV"],answer:0,explain:"الانحراف يعتمد على إسقاط المتجه على الخط. العمودي إسقاطه صفر."},{type:"mcq",level:2,ref:"recording",q:"المدخل الموجب لجهاز الـ ECG اسمه:",options:["Noninverting input","Inverting input","Ground","Output"],answer:0},{type:"tf",level:2,ref:"recording",q:"جسم الإنسان موصل جيد، لهذا تيار صغير من القلب يوصل للإلكترودات على الجلد.",answer:!0},{type:"mcq",level:2,ref:"heart-vector",q:"المتجه المحصّل للقلب أثناء إزالة استقطاب البطينين:",options:["اتجاهه ومقداره يتغيّرون باستمرار","ثابت الاتجاه والمقدار","ثابت الاتجاه بس المقدار يتغيّر","ثابت المقدار بس الاتجاه يتغيّر"],answer:0},{type:"fill",level:2,ref:"heart-vector",q:"بالشريحة 18، متجه البطين الأيمن والأيسر يصيرون بنفس الوقت عند ___ ms.",answer:["50"],placeholder:"رقم"},{type:"mcq",level:3,ref:"heart-vector",trap:!0,q:"مريض عضلة بطينه الأيسر صارت أسمك بكثير. شنو تتوقع يصير بالمتجه الرئيسي VM؟",options:["يصير أطول ويميل أكثر لجهة البطين الأيسر","يصير أقصر","يختفي","يتجه لليمين"],answer:0,explain:"المتجه المحصّل مجموع متجهات الكتل. كتلة أيسر أكبر = مساهمة أكبر. ومن هنا الـ ECG «يشوف» سماكة العضلة (المحاضرة الثانية، الشريحة 7)."},{type:"match",level:1,ref:"vcg",q:"وصّل كل متجه بمكانه بالـ ECG:",pairs:[["VI · Initial vector","بداية QRS"],["VM · Main vector","قمة موجة R"],["VT · Terminal vector","نهاية QRS"]]},{type:"mcq",level:2,ref:"vcg",q:"الـ vectorcardiogram هو:",options:["إسقاط الحلقة اللي يرسمها رأس المتجه المحصّل","تسجيل ضغط الدم","رسم جهد الفعل لخلية وحدة","نوع من الضوضاء"],answer:0},{type:"tf",level:1,ref:"vcg",q:"VI و VM و VT يصيرون بالتتابع.",answer:!0},{type:"tf",level:1,lang:"en",ref:"action-potential",q:"The cells of the sinus node have fast sodium channels.",answer:!1},{type:"fill",level:2,lang:"en",ref:"pacemaker",q:"The major determinant of the diastolic depolarization is the so-called ___ current.",answer:["funny","If"]},{type:"mcq",level:2,lang:"en",ref:"recording",q:"The internal resistance of the voltmeter must be:",options:["Extremely high","Extremely low","Equal to the body resistance","Zero"],answer:0},{type:"fill",level:2,lang:"en",ref:"vcg",q:"The projection of the path traced by the resultant heart vector is the ___.",answer:["vectorcardiogram","VCG","vector cardiogram"]},{type:"tf",level:2,lang:"en",ref:"propagation",q:"Depolarization propagates faster in the transversal direction than in the longitudinal direction.",answer:!1}],written:[{kind:"explain",ref:"depolarization",q:"Explain the depolarization of a myocardial cell.",ar:"اشرح إزالة استقطاب خلية عضلة القلب.",answer:"An external negative electric impulse converts the outside of the cell from positive to negative and makes the membrane permeable to Na+. The influx of Na+ makes the inside less negative. When the membrane voltage reaches the threshold, fast sodium channels open momentarily, resulting in a sudden larger influx of Na+. Part of the cell depolarizes: its exterior becomes negative with respect to its interior, which becomes positive. Due to the difference in Na+ concentration, a local ionic current arises between the depolarized part and the resting part. These local currents produce a depolarization front that moves on until the whole cell is depolarized.",keys:["external negative impulse → membrane permeable to Na+","Na+ influx → inside less negative","threshold → fast Na channels open","exterior negative, interior positive","local ionic current","depolarization front moves over the whole cell"]},{kind:"explain",ref:"repolarization",q:"Explain the repolarization of a cardiac cell.",ar:"اشرح إعادة استقطاب خلية القلب.",answer:"As soon as depolarization starts, K+ ions flow out of the cell trying to restore the resting potential, while Ca++ ions flow inwards through slow calcium channels. At first these ion movements and the decreasing Na+ influx nearly balance, giving a slowly varying membrane potential (plateau). Next the Ca++ and Na+ channels are inhibited, while the open K+ channels together with the Na+/K+ pump repolarize the cell. Local currents generate a repolarization front that propagates until the whole cell is repolarized.",keys:["K+ efflux starts with depolarization","Ca++ influx via slow channels","balance → plateau","Ca and Na channels inhibited","K+ channels + Na/K pump repolarize","repolarization front"]},{kind:"draw",ref:"action-potential",q:"Draw the action potential of a ventricular myocardial cell and indicate the phases and the main ionic currents.",ar:"ارسم جهد فعل خلية عضلة البطين ووضّح المراحل والتيارات.",answer:`Phase 0 — rapid upstroke: Na+ influx through fast Na channels (−90 → about +30 mV).
Phase 1 — overshoot: transient outward K+ current.
Phase 2 — plateau: balance of Ca++ influx (slow Ca channels) and K+ efflux.
Phase 3 — repolarization: K+ current > Ca++ current.
Phase 4 — diastole (resting, about −90 mV): K current through Kir channels.`,keys:["axes with mV values (−90, 0, +30)","phase 0: Na+ in","phase 1: transient K+ out","phase 2: plateau Ca/K balance","phase 3: K+ out","phase 4: resting −90 mV"],note:"تبويب «فكّر مثل الدكتور» بيه نفس الرسمة خطوة بخطوة."},{kind:"compare",ref:"action-potential",q:"Compare the action potential of myocardial cells with that of pacemaker (sinus node) cells.",ar:"قارن جهد فعل خلية العضلة بخلية الناظمة.",answer:`| Myocardial cell | Pacemaker (SA node) cell |
|---|---|
| Stable resting potential ≈ −90 mV (phase 4 flat) | No stable rest: spontaneous depolarization in phase 4 (funny current If) |
| Needs an external stimulus / adjacent cells | Self-excitation |
| Phase 0 by fast Na+ channels (rapid) | Phase 0 by slow Ca++ channels (no fast Na channels) |
| Phases 0, 1, 2, 3, 4 (has plateau) | Phases 4, 0, 3 only (no phase 1 or 2) |
| Threshold reached by stimulus | Threshold ≈ −50/−40 mV, most negative ≈ −60/−70 mV |`,keys:["phase 4: flat vs spontaneous depolarization","If funny current in pacemaker","phase 0: fast Na vs slow Ca","plateau present only in myocardial","threshold −50/−40, min −60/−70"]},{kind:"explain",ref:"pacemaker",q:"What is the funny current? Explain how the heart rate is modulated.",ar:"شنو التيار الغريب؟ وشلون تتعدّل سرعة القلب؟",answer:`The funny current (If) is the major determinant of the diastolic (phase 4) depolarization of sinoatrial node cells. It is an unusual current consisting of an influx of a mix of Na+ and K+ ions that makes the inside of the cell more positive. It is most prominently expressed in the SAN, making it the natural pacemaker; hence it is called the "pacemaker current".
Spontaneous depolarization is modulated by changing the slope of phase 4 (mostly by influencing the If channels); the slope is controlled by the autonomic nervous system. A steeper slope reaches the threshold sooner → cycle shortening (faster heart); a less steep slope → cycle lengthening (slower heart).`,keys:["If = major determinant of phase-4 depolarization","influx of a mix of Na+ and K+","most prominent in SAN → natural pacemaker","slope of phase 4 via If channels","controlled by autonomic nervous system","steeper → shorter cycle; less steep → longer cycle"]},{kind:"list",ref:"hierarchy",q:"List the dominant and escape pacemakers of the heart with their intrinsic rates.",ar:"عدّد الناظمات المسيطرة والاحتياطية مع سرعاتها.",answer:`- Dominant pacemaker: sinus node (SAN) — 60–80/min.
- Latent or escape pacemakers: AV junction including the His bundle — 40–60/min; right and left bundle branches — 30–40/min; Purkinje fibers — 20–40/min.`,keys:["SAN 60–80 dominant","AV junction + His 40–60","bundle branches 30–40","Purkinje 20–40","term latent / escape pacemakers"]},{kind:"why",ref:"propagation",q:"Why does depolarization propagate faster longitudinally than transversally?",ar:"علّل: الانتشار الطولي أسرع من العرضي.",answer:"Because the gap junctions (intercalated disks) with their very low electrical resistance are only present at the short ends of the myocardial cells. Local ionic currents pass easily from cell to cell along the length of the fibers, so depolarization propagates very fast in the longitudinal direction and less fast in the transversal direction.",keys:["gap junctions low resistance","only at the short ends of cells","fast longitudinal, slower transversal"]},{kind:"explain",ref:"recording",q:"State the principles of recording a voltage by external electrodes. Why must the internal resistance of the voltmeter be extremely high?",ar:"اذكر مبادئ تسجيل الجهد بإلكترودات خارجية. ليش مقاومة الفولتميتر عالية جداً؟",answer:`1. A voltage is always measured between TWO electrodes.
2. A potential difference is only caused by a propagating front (depolarization or repolarization); a resting or completely depolarized cell gives no deflection.
3. The voltmeter shows a positive deflection if the voltage vector points towards its positive pole.
A very small current flows through the voltmeter from its positive to its negative pole. Its internal resistance must be extremely high so that this small current does not influence the source, i.e., does not affect the distribution of the ions around the cell.
The ECG recorder acts as a voltmeter: when the resultant voltage vector points to its positive connector (noninverting input), it registers a positive deflection.`,keys:["two electrodes","only a propagating front gives a voltage","resting/fully depolarized → no deflection","vector towards + pole → positive deflection","high resistance: current must not disturb ion distribution","ECG machine acts as a voltmeter"]},{kind:"explain",ref:"heart-vector",q:"Explain the resultant heart vector during ventricular depolarization. What are VI, VM and VT?",ar:"اشرح المتجه المحصّل للقلب. شنو VI و VM و VT؟",answer:`Ventricular activation consists of a series of sequential activation fronts. At each moment the vectors of these fronts can be combined into one resultant vector, which changes continually as the ventricles are progressively depolarized: its direction in space and its magnitude change all the time. The point of the resultant vector traces a closed loop in space; the projection of this path is the vectorcardiogram.
VI (initial vector) — start of the QRS complex; VM (main vector) — peak of the R wave; VT (terminal vector) — end of the QRS complex. They occur sequentially.`,keys:["sequential activation fronts","combined into one resultant vector","direction and magnitude change continuously","tip traces a closed loop; projection = VCG","VI start QRS, VM peak R, VT end QRS"]}],thinking:[{kind:"draw",ref:"action-potential",title:"ارسم جهد فعل خلية عضلة البطين",q:"ارسم جهد الفعل لخلية عضلة البطين، رقّم المراحل 0–4، واكتب الأيون الرئيسي فوق كل مرحلة.",en:"Draw the ventricular myocyte action potential with phases and ions.",hints:["ابدأ بالمحاور: الجهد عمودي (−90 لـ +30) والزمن أفقي.","المرحلة 4 قبل وبعد: خط مستوي عند −90.","الصعود عمودي تقريباً، بعدين نزلة صغيرة، ثم هضبة طويلة، ثم نزول."],steps:["المحاور: +30، 0، −90 mV والزمن.","**المرحلة 4**: خط مستوي عند −90 mV (راحة، Kir).","**المرحلة 0**: صعود عمودي تقريباً لحوالي +30: **Na⁺ داخل**.","**المرحلة 1**: نزلة صغيرة من القمة: **K⁺ طالع مؤقت**.","**المرحلة 2**: هضبة طويلة شبه مستوية: **Ca⁺⁺ داخل = K⁺ طالع**.","**المرحلة 3**: نزول لـ −90: **K⁺ طالع**، وبعدها المرحلة 4 مرة ثانية."],figure:'<svg viewBox="0 0 600 270"><g data-st="1"><path d="M60 26 V236 M60 236 H580" class="ln"/><path d="M60 85 H580" class="ln mut-s"/><text x="52" y="44" class="sm" text-anchor="end">+30</text><text x="52" y="89" class="sm" text-anchor="end">0</text><text x="52" y="224" class="sm" text-anchor="end">−90 mV</text><text x="575" y="256" class="sm" text-anchor="end">time</text></g><g data-st="2"><path d="M62 220 H150" class="ln hl"/><text x="105" y="210" class="tx" text-anchor="middle">4</text><text x="105" y="250" class="sm" text-anchor="middle">rest · Kir</text></g><g data-st="3"><path d="M150 220 L156 40" class="ln hl"/><text x="140" y="130" class="tx" text-anchor="end">0</text><text x="140" y="148" class="sm hl-t" text-anchor="end">Na⁺ in</text></g><g data-st="4"><path d="M156 40 L176 68" class="ln hl"/><text x="176" y="40" class="tx">1</text><text x="190" y="40" class="sm bl-t">K⁺ out (transient)</text></g><g data-st="5"><path d="M176 68 C230 70 290 76 330 92" class="ln hl"/><text x="255" y="62" class="tx" text-anchor="middle">2 · plateau</text><text x="255" y="112" class="sm" text-anchor="middle">Ca⁺⁺ in ≈ K⁺ out</text></g><g data-st="6"><path d="M330 92 C356 104 368 214 400 220 H560" class="ln hl"/><text x="380" y="150" class="tx">3</text><text x="392" y="168" class="sm bl-t">K⁺ out</text><text x="480" y="210" class="tx" text-anchor="middle">4</text></g></svg>',answer:"**0** صعود سريع: Na⁺ داخل (قنوات سريعة). **1** نزلة صغيرة: K⁺ طالع مؤقت. **2** هضبة: Ca⁺⁺ داخل يوازن K⁺ طالع. **3** إعادة استقطاب: K⁺ طالع أكثر من Ca. **4** راحة عند −90 mV (Kir). القمة حوالي +30 mV.",answerEn:"Phase 0 rapid upstroke (Na+ influx, fast Na channels) → phase 1 overshoot/early repolarization (transient outward K+) → phase 2 plateau (Ca++ influx balancing K+ efflux) → phase 3 repolarization (K+ efflux > Ca++) → phase 4 resting potential ≈ −90 mV (Kir channels)."},{kind:"draw",ref:"pacemaker",title:"ارسم جهد فعل خلية العقدة الجيبية",q:"ارسم جهد فعل خلية العقدة الجيبية ووضّح العتبة والتيار الغريب، وبيّن ليش يختلف عن خلية العضلة.",en:"Draw the action potential of a sinus node cell.",hints:["ماكو خط راحة مستوي هنا.","وين العتبة؟ −50/−40. ووين أقل قيمة؟ −60/−70.","الصعود هنا أبطأ (كالسيوم مو صوديوم سريع)."],steps:["المحاور وخط العتبة المتقطع عند حوالي −40/−50 mV.","**المرحلة 4**: صعود بطيء مايل من −65 لحد العتبة: **If** (Na⁺ و K⁺ داخل).","**المرحلة 0**: صعود (أبطأ من العضلة) لحوالي +10: **Ca⁺⁺ داخل**.","**المرحلة 3**: نزول: **K⁺ طالع** لحد −60/−70.","المرحلة 4 تبدأ من جديد فوراً: الدورة تتكرر لحالها."],figure:'<svg viewBox="0 0 600 270"><g data-st="1"><path d="M60 40 V246 M60 246 H580" class="ln"/><path d="M60 100 H580" class="ln mut-s"/><path d="M60 180 H580" class="ln" style="stroke:var(--warn);stroke-dasharray:6 4"/><text x="52" y="104" class="sm" text-anchor="end">0</text><text x="52" y="184" class="sm" text-anchor="end">−40</text><text x="52" y="234" class="sm" text-anchor="end">−65 mV</text><text x="575" y="174" class="sm" text-anchor="end" style="fill:var(--warn)">threshold</text></g><g data-st="2"><path d="M62 230 L250 180" class="ln hl"/><text x="150" y="224" class="tx" text-anchor="middle">4</text><text x="150" y="242" class="sm" text-anchor="middle" style="fill:var(--ok)">If: Na⁺ + K⁺ in</text></g><g data-st="3"><path d="M250 180 C266 160 280 92 300 82" class="ln hl"/><text x="248" y="120" class="tx" text-anchor="end">0</text><text x="248" y="138" class="sm" text-anchor="end" style="fill:var(--violet)">Ca⁺⁺ in</text></g><g data-st="4"><path d="M300 82 C330 86 356 220 392 232" class="ln hl"/><text x="356" y="140" class="tx">3</text><text x="368" y="158" class="sm bl-t">K⁺ out</text></g><g data-st="5"><path d="M392 232 L560 186" class="ln hl" style="stroke-dasharray:6 4"/><text x="480" y="232" class="sm" text-anchor="middle">4 again: repeats by itself</text></g></svg>',answer:"جهد فعل الناظمة: **ماكو راحة مستوية**؛ المرحلة **4** صعود تلقائي بالتيار الغريب If، عند العتبة (−50/−40) المرحلة **0** بالكالسيوم (أبطأ لأن ماكو Na سريع)، ثم المرحلة **3** بخروج K⁺ لحد −60/−70، ويرجع If. **ماكو مرحلة 1 ولا 2.**",answerEn:"Phase 4 shows spontaneous diastolic depolarization by the funny current (If, Na+ and K+ influx) from about −60/−70 mV to the threshold (−50/−40 mV); phase 0 is a slower upstroke carried by Ca++; phase 3 repolarization by K+ efflux; then If starts again. There are no phases 1 and 2."},{kind:"draw",ref:"recording",title:"ارسم خلية بين إلكترودين ووضّح الانحراف",q:"ارسم خلية أسطوانية بين إلكترودين وفولتميتر، وجبهة إزالة استقطاب بالنص تمشي نحو القطب الموجب. أشّر إشارات الشحنات، ومتجه الجهد، واتجاه الانحراف.",en:"Draw a cell between two electrodes with a moving depolarization front.",hints:["الجزء اللي زال استقطابه: برّه سالب. الجزء الساكن: برّه موجب.","متجه الجهد يأشّر من السالب للموجب، يعني باتجاه حركة الجبهة.","إذا المتجه نحو القطب الموجب = انحراف موجب."],steps:["ارسم الخلية الأسطوانية وإلكترود (−) يسار و (+) يمين وبينهم فولتميتر.","قسّمها: يسار **مزال الاستقطاب** (− برّه)، يمين **ساكن** (+ برّه)، والجبهة بالنص.","ارسم **متجه الجهد** من اليسار لليمين (نحو +).","المؤشر يتحرك **لفوق (موجب)**، واكتب: قبل الجبهة وبعدها كلها = صفر."],answer:"الجزء المزال الاستقطاب برّاه سالب، والساكن برّاه موجب، فالفرق موجود **بس عند الجبهة**. المتجه يأشّر نحو القطب الموجب ← **انحراف موجب** (الشكل يكتب 90 mV). لما الخلية كلها ساكنة أو كلها مزالة الاستقطاب ← **صفر**.",answerEn:"Outside the depolarized part is negative and outside the resting part is positive, so a potential difference exists only across the moving front. The voltage vector points towards the positive electrode, giving a positive deflection; a fully resting or fully depolarized cell gives zero."},{kind:"fault",ref:"recording",sim:"electrodes",title:"فولتميتر مقاومته واطئة",q:"لو استخدمنا فولتميتر **مقاومته الداخلية واطئة** حتى نقيس جهد الخلية، شنو يصير بالقراءة وبالخلية نفسها؟",en:"What if the voltmeter had a low internal resistance?",hints:["التيار اللي يمر بالفولتميتر يعتمد على مقاومته.","من وين يجي هذا التيار؟ من الأيونات حول الخلية."],answer:"المقاومة الواطئة تخلّي **تيار أكبر** يمر بالفولتميتر، والتيار هذا جاي من **الأيونات حول الخلية**، فيغيّر **توزيع الأيونات** ويخرّب **حالة المصدر** نفسه. النتيجة: **القراءة أقل من الحقيقية** وممكن نأثر حتى على سلوك الخلية. لهذا المحاضرة تشترط مقاومة **عالية جداً**. ونفس الشي بجهاز الـ ECG: مدخله لازم مقاومته عالية (مبدأ «أقل فقدان للمعلومات» من المحاضرة الأولى).",answerEn:"A low-resistance voltmeter would draw a larger current from the source, changing the ion distribution around the cell; the measured voltage would be lower than the true value and the cell itself would be disturbed. Hence the internal resistance must be extremely high."},{kind:"fault",ref:"hierarchy",sim:"pacemaker",title:"تعطّل العقدة الجيبية والـ AV",q:"العقدة الجيبية تعطّلت. شنو يصير؟ ولو بعدها تعطّل الـ AV junction هم، شنو يصير؟",en:"What happens if the SA node fails, and then the AV junction too?",hints:["ارجع لهرم الناظمات.","كل مستوى يشتغل بسرعته الذاتية لو اللي فوقه سكت."],answer:"إذا تعطّلت العقدة الجيبية ← **الـ AV junction** يقود بسرعة **40–60/min** (ماكو P، QRS طبيعي). وإذا تعطّل هو هم ← **الفرعين** بـ **30–40/min**، وبعدهم **بركنجي 20–40/min**. يعني القلب عنده «خطة بديلة» بكل مستوى، بس كلما نزلنا السرعة تقل والضخ يضعف.",answerEn:"If the SA node fails, the AV junction (incl. His bundle) takes over at 40–60/min; if it also fails, the bundle branches take over at 30–40/min, then the Purkinje fibers at 20–40/min."},{kind:"whatif",ref:"pacemaker",sim:"pacemaker",title:"منع التيار الغريب",q:"لو أخذ المريض دواء يقلل التيار الغريب If بالعقدة الجيبية، شنو يصير بسرعة القلب؟ اشرح بالرسم.",en:"What happens if If is partially blocked?",hints:["If هو اللي يحدد ميل أي مرحلة؟","ميل أقل يعني نوصل العتبة أسرع أو أبطأ؟"],answer:"If هو **المحدد الرئيسي** لميل المرحلة 4. تقليله ← **ميل أقل** ← الجهد يوصل العتبة **أبطأ** ← **الدورة تطول** {Cycle lengthening} ← **القلب أبطأ**. بالرسم: نفس جهد الفعل، بس الصعود البطيء بالمرحلة 4 صار مايل أقل، فالنبضة الجاية تتأخر.",answerEn:"If determines the slope of phase-4 depolarization; reducing it makes the slope less steep, so the threshold is reached later, the cycle lengthens and the heart rate decreases."},{kind:"deduce",ref:"action-potential",title:"ليش خلايا الـ AV node بطيئة؟",q:"المحاضرة الثانية تگول النبضة «تتباطأ» بالـ AV node بس ما تگول ليش. من معلومات المحاضرة الثالثة: استنتج السبب.",en:"Deduce why conduction is slow in the AV node.",hints:["شنو الفرق بين خلايا الـ AV junction وخلايا العضلة بالقنوات؟","أي أيون يسوي الصعود بكل وحدة؟"],answer:"خلايا الـ AV junction **ما عدها قنوات صوديوم سريعة**؛ صعودها (المرحلة 0) يصير بـ **قنوات الكالسيوم البطيئة**. الصعود البطيء يعني الخلية تاخذ وقت أطول حتى تتفعّل وتفعّل اللي بعدها، فالنبضة **تمشي أبطأ**. وهذا التأخير مفيد: يعطي وقت للأذينين يملون البطينين.",answerEn:"AV junction cells lack fast Na+ channels; their upstroke depends on slow Ca++ channels, so each cell depolarizes slowly and the impulse is conducted slowly (useful delay for ventricular filling)."},{kind:"deduce",ref:"recording",title:"شلون تطلع موجة سالبة؟",q:"إذا جبهة إزالة استقطاب تمشي **بعيد** عن القطب الموجب، شلون يطلع الانحراف؟ وإذا الجبهة جبهة **إعادة استقطاب** تمشي **نحو** الموجب؟",en:"Predict the deflection direction in both cases.",hints:["المتجه بإزالة الاستقطاب يأشّر باتجاه حركة الجبهة.","بإعادة الاستقطاب الإشارات تنقلب: اللي وراها صار موجب برّه."],answer:"(1) إزالة استقطاب تمشي **بعيد** عن الموجب ← المتجه يأشّر **نحو السالب** ← **انحراف سالب**. (2) إعادة استقطاب تمشي **نحو** الموجب ← المتجه يأشّر **بعكس** حركتها ← نحو السالب ← **انحراف سالب** هم. القاعدة وحدة: **شوف وين يأشّر المتجه**.",answerEn:"(1) Depolarization moving away from the positive electrode → vector points to the negative pole → negative deflection. (2) Repolarization moving towards the positive electrode → vector points opposite to the motion → negative deflection."},{kind:"discover",ref:"heart-vector",sim:"heart-vector",title:"اكتشف: QRS كله سالب",q:"بمحاكاة المتجه المحصّل: لاگي اتجاه لخط الإلكترودين يخلّي الـ QRS **أغلبه سالب**، واتجاه يخلّيه **تقريباً صفر** (موجب وسالب متساويين). شنو العلاقة بين هذا الاتجاه واتجاه VM؟",en:"Find lead angles giving a negative and a near-zero QRS.",hints:["VM يأشّر حوالي 55°.","جرّب القطب الموجب بعكس VM، وبعدين عمودي عليه."],answer:"إذا القطب الموجب **بعكس VM** (حوالي −125° أو −150°) ← QRS **أغلبه سالب**. إذا الخط **عمودي على VM** (حوالي −35° أو 145°) ← QRS **صغير وموجب-سالب متقارب**. يعني شكل QRS بأي «lead» = **إسقاط** نفس الحلقة على اتجاه ذاك الـ lead.",answerEn:"A lead whose positive pole points opposite to VM gives a mainly negative QRS; a lead perpendicular to VM gives a small biphasic QRS. Each lead shows the projection of the same vector loop on its own axis."},{kind:"whatif",ref:"heart-vector",title:"بطين أيسر متضخم",q:"مريض عضلة بطينه الأيسر صارت سميكة جداً. شنو يتغيّر بالمتجه المحصّل وبالـ ECG؟ واربطها بمعلومة من المحاضرة الثانية.",en:"Effect of left ventricular hypertrophy on the heart vector.",hints:["المتجه المحصّل مجموع متجهات أي كتل؟","الشريحة 7 بالمحاضرة الثانية: شنو يخبرنا الـ ECG عن العضلة؟"],answer:"كتلة أيسر أكبر = متجه أيسر أكبر، فالمتجه المحصّل (خصوصاً **VM**) يصير **أطول** ويميل **أكثر لجهة البطين الأيسر**، وموجات R تصير أعلى بالإلكترودات اللي تشوف الجهة اليسرى. وهذا بالضبط ليش المحاضرة الثانية تگول الـ ECG يعطي معلومة عن **سماكة عضلة القلب** {Thickness of the heart muscle}.",answerEn:"A thicker left ventricle contributes a larger vector, so the resultant (especially VM) becomes larger and shifts toward the left ventricle, producing taller R waves in leads facing it; this is why the ECG gives information on the thickness of the heart muscle."},{kind:"design",ref:"recording",title:"صمّم تجربة",q:"عندك خلية عضلة بالمختبر، فولتميتر، وإلكترودين خارجيين. صمّم تجربة تثبت بيها إن **الجبهة المتحركة فقط** تعطي قراءة.",en:"Design an experiment showing that only a moving front gives a voltage.",hints:["شنو تحتاج تقيس قبل وأثناء وبعد التحفيز؟","وين تحط الإلكترودين؟"],answer:`1. حط الإلكترودين على **طرفي الخلية من برّه** ووصلهم بالفولتميتر (مقاومته عالية).
2. **قبل التحفيز** (الخلية كلها ساكنة) سجّل القراءة: **صفر**.
3. **حفّز طرف** الخلية وسجّل باستمرار: **أثناء** ما الجبهة تمشي القراءة **تبتعد عن الصفر** (موجب إذا الجبهة نحو الموجب).
4. **بعد** ما الخلية كلها زال استقطابها: القراءة **ترجع صفر**.
5. (إضافة) حفّز من الطرف الثاني: القراءة **تنعكس**.`,answerEn:"Place both electrodes outside at the two ends, connect a high-resistance voltmeter, record before stimulation (zero), during propagation of the front (non-zero, sign depends on direction) and after complete depolarization (zero again); stimulating from the other end reverses the sign."}],diagrams:[]});
