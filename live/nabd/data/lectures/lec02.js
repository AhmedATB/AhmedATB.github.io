/*! © Ahmed Qais Hamza. All rights reserved. */ST.lecture({id:"lec02",num:2,title:"تخطيط القلب: الجهاز والقلب وخلاياه",titleEn:"ECG (1): Anatomy and basic physiology",date:"2020-12-18",slides:0,media:[],prereq:["lec01:sources","lec01:types"],summary:"جهاز الـ ECG وشنو يخبرنا، موجات P و QRS و T، الدورة الدموية، نظام التوصيل الكهربائي، وخلايا القلب وجهد الراحة ومضخة الصوديوم-بوتاسيوم.",goals:["تعرّف جهاز الـ [[ECG]] وتعرف وين تنحط إلكتروداته وشنو يشخّص.","تعدّد المعلومات السبع اللي يعطيها الـ [[ECG]]، وتعرف تاريخ Einthoven (1903 و 1924).","تربط موجة P بالأذينين و QRS و T بالبطينين.","تتبع مسار الدم بالقلب بالترتيب مع الصمامات، وتفرّق الدورة الرئوية عن الجهازية.","ترسم نظام التوصيل من العقدة الجيبية لألياف بركنجي، وتعرف ليش الـ AV node يبطّئ النبضة.","تشرح ليش داخل الخلية سالب ([[–90 mV]])، وتحفظ جدول التراكيز، وتشرح مضخة [[Na+/K+]] وتأثير الـ digitalis."],sections:[{id:"ecg-device",title:"شنو هو جهاز الـ ECG؟",en:"Electrocardiogram (ECG)",slides:[],body:`
بهذه المحاضرة الـ [[ECG]] يتوصّف كـ **جهاز** يسجّل **بالرسم** {Graphically records} **النشاطات الكهربائية الصغيرة جداً** {Tiny electrical activities} لإيقاع القلب.

## شلون يشتغل؟
- يسجّل نشاط القلب **خلال فترة زمنية محددة** باستخدام **إلكترودات** {Electrodes} تنحط على جسم المريض.
- الإلكترودات تنحط على **سطح الأطراف والصدر** {Surface of the limb and chest}.
- تكشف **التغيّرات بفرق الجهد الكهربائي** {Changes in electrical potential difference} اللي تصير أثناء **الاستقطاب وإزالة الاستقطاب** {Polarization and depolarization} لألياف عضلة القلب {Myocardial fibers}.
- الموجة تنرسم على **ورق مخطط** {Graph paper} أو تنعرض على **شاشة كمبيوتر**.

## ليش مهم؟
صار **منتشر بالعيادات لتشخيص أمراض القلب**، وأكثر استخدام إله فحص **الوظائف غير الطبيعية للقلب** {Abnormal heart functions}، وأهمها:
- **اضطرابات التوصيل** {Conduction disturbances}: مشكلة بطريق الكهرباء داخل القلب.
- **اضطرابات النظم** {Arrhythmias}: القلب يدگ أسرع أو أبطأ أو بشكل غير منتظم.


:::tip
بالصورة: **ستة إلكترودات على الصدر** (الماصّات الزرقاء) و**ملاقط على الأطراف** (الأصفر على اليد). هذا اللي گالته المحاضرة الأولى: إلكترودات الـ [[ECG]] على الصدر والأطراف.
:::

:::link
بالمحاضرة الأولى: الـ [[ECG]] إشارة حيوية كهربائية ومثال على الإشارة **الفوضوية**. والجهاز نفسه يمر بالمراحل الأربع: يلتقط، ينظّف، يستخرج الخصائص، ويساعد بالقرار. @lec01:stages
:::

## فيديو المحاضرة (الشريحة 2)
الشريحة 2 بيها فيديو مدمج داخل ملف الـ PDF، وأغلب برامج الـ PDF ما تشغّله. طلّعناه لك هنا. الفيديو يشرح **جهد الفعل** بخلايا الناظمة وخلايا العضلة؛ إذا ما فهمته كامل هسه طبيعي، راح يوضح بعد المحاضرة الثالثة.


:::exam
The ECG is a device that graphically records the tiny electrical activities of the heart's rhythm over a specific period of time, via electrodes placed on the surface of the limbs and chest, to detect the changes in electrical potential difference during the polarization and depolarization of the myocardial fibers. The waveform is drawn on graph paper or displayed on a computer screen. It is mostly employed to examine abnormal heart functions, including conduction disturbances and arrhythmias.
:::
`},{id:"roadmap",title:"خريطة الطريق: شنو راح ندرس؟",en:"Anatomy and basic physiology (outline)",slides:[],body:`
الشريحة 5 هي **فهرس الموضوع**، والفهرس يمتد على المحاضرتين 2 و 3:

| الموضوع بالشريحة | وين شرحه؟ |
|---|---|
| What is an ECG? | @lec02:what-is-ecg |
| Blood circulation – the heart in action | @lec02:circulation |
| The conduction system of the heart | @lec02:conduction |
| Myocardial electrophysiology: cardiac cells | @lec02:cells و @lec03:depolarization |
| Depolarization of a myocardial fiber, distribution of current | @lec03:propagation |
| Recording a voltage by external electrodes | @lec03:recording |
| The resultant heart vector during ventricular depolarization | @lec03:heart-vector |

:::tip القصة كلها سؤال واحد
**شلون نشاط كهربائي داخل خلايا القلب يوصل لإلكترود على الجلد ويرسم موجة؟** المحاضرة 2 تبدأ من القلب والخلية، والمحاضرة 3 توصلك للإلكترود والموجة.
:::
`},{id:"what-is-ecg",title:"تعريف الـ ECG وتاريخه",en:"What is an ECG? · History",slides:[],body:`
**التعريف الأدق:** الـ [[ECG]] هو **تسجيل النشاط الكهربائي** {Recording of the electrical activity} اللي يتولّد **أثناء وبعد** تفعيل {Activation} أجزاء القلب المختلفة، وينكشف بإلكترودات **ملصوقة على الجلد** {Attached to the skin}.

:::warn انتبه لكلمة «أثناء وبعد»
الـ [[ECG]] ما يسجّل التفعيل (إزالة الاستقطاب) بس؛ يسجّل **حتى الرجوع للراحة بعده** (إعادة الاستقطاب). لهذا عدنا موجة T.
:::

## التاريخ: Einthoven
- العالِم الهولندي **ويليم أينتهوفن** {Willem Einthoven}، عالم فسيولوجيا، من **روّاد** تخطيط القلب.
- طوّر **أول غلفانومتر خيطي مفيد** {String galvanometer}، وهو جهاز يقيس تيارات صغيرة جداً. (بالشريحة مكتوبة galvonometer بخطأ إملائي.)
- **سمّى** أجزاء الـ [[ECG]] بالحروف **P, Q, R, S, T** بمقالة كلاسيكية سنة **1903**.
- أخذ **جائزة نوبل بالطب** سنة **1924**.

:::tip حفظ الأرقام
**1903** سمّى الموجات، **1924** نوبل.
:::

:::extra
السبب الشائع لبدايته من حرف P: تقليد رياضي قديم يسمّي النقاط على المنحنيات بحروف من منتصف الأبجدية.
:::

:::exam
The electrocardiogram (ECG) is the recording of the electrical activity generated during and after activation of the various parts of the heart, detected by electrodes attached to the skin. The Dutch physiologist Willem Einthoven was one of the pioneers of electrocardiography and developed the first useful string galvanometer. He labelled the parts of the ECG P, Q, R, S and T in a classic article in 1903, and received the Nobel Prize for medicine in 1924.
:::
`},{id:"ecg-info",title:"شنو المعلومات اللي يعطيها الـ ECG؟",en:"The ECG provides information on…",slides:[],body:`
الـ [[ECG]] يعطينا **سبع** معلومات. قسّمناها لثلاث مجموعات حتى تنحفظ:

## أ) الإيقاع والكهرباء
1. **سرعة القلب أو نظمه** {Heart rate or cardiac rhythm}.
2. **منشأ النشاط الكهربائي وانتشاره** وأي **انحراف** بيه {Origin and propagation of the electrical activity and its possible aberrations}.
3. **اضطرابات النظم** بسبب **تشوهات خِلقية** بالقلب {Cardiac rhythm disorders due to congenital anomalies}.

## ب) التشريح
4. **موقع القلب داخل الجسم** {Position of the heart inside the body}.
5. **سماكة عضلة القلب** {Thickness of the heart muscle} أو **توسّع تجاويف القلب** {Dilatation of heart cavities}.

## ج) المرض والأسباب الخارجية
6. **الإصابات بسبب نقص التروية الدموية** {Insufficient blood supply}: **الإقفار** {Ischemia} و**الاحتشاء** {Infarction}.
7. **خلل وظيفة القلب** بسبب **اضطراب الأملاح** {Electrolyte disturbances} أو **الأدوية** {Drugs}.

:::warn فخ
الـ [[ECG]] يسجّل **كهرباء** القلب، **مو** حركته الميكانيكية ولا ضغط الدم. يگدر يلمّح لسماكة العضلة لأن العضلة الأسمك تولّد جهد أكبر، بس هو ما «يشوف» الضخ نفسه.
:::

:::link
هذه بالضبط أسئلة مرحلة «اتخاذ القرار» بالمحاضرة الأولى: «هل نبضات القلب بيها مرض معيّن حسب الـ ECG؟» @lec01:decision
:::

:::exam
The ECG provides information on: the heart rate or cardiac rhythm; the position of the heart inside the body; the thickness of the heart muscle or dilatation of the heart cavities; the origin and propagation of the electrical activity and its possible aberrations; cardiac rhythm disorders due to congenital anomalies; injuries due to insufficient blood supply (ischemia, infarction); and malfunction of the heart due to electrolyte disturbances or drugs.
:::
`},{id:"waves",title:"موجات الـ ECG: P و QRS و T",en:"Atrial and ventricular electrical activity",slides:[],body:`
الشكل بالشريحة 8 يربط كل موجة بجزء من القلب:
- **موجة P**: **النشاط الكهربائي للأذينين** {Atrial electrical activity}.
- **مركّب QRS** و **موجة T**: **النشاط الكهربائي للبطينين** {Ventricular electrical activity}.


:::why ليش QRS كبير و P صغير؟
لأن **كتلة البطينين أكبر بكثير** من الأذينين، فالتيار اللي يولّدونه أكبر، والإلكترود على الجلد يشوف جهد أكبر.
:::

## شنو يعني كل جزء بالضبط؟
المحاضرة تگول بس «أذينين» و «بطينين». هذا الجدول يكمّل الصورة ويربطها بالمحاضرة الثالثة:

| الجزء | شنو يصير بالقلب؟ |
|---|---|
| P | إزالة استقطاب الأذينين |
| الخط المستوي بعد P | النبضة متأخرة بالـ AV node |
| QRS | إزالة استقطاب البطينين |
| T | إعادة استقطاب البطينين (رجوعهم للراحة) |

:::extra
وين إعادة استقطاب الأذينين؟ تصير بنفس وقت QRS وتضيع داخله لأن QRS أكبر بكثير.
:::

:::link
بالمحاضرة الثالثة تعرف إن QRS هو **إسقاط المتجه المحصّل** وهو يدور: بداية QRS = [[VI]]، قمة R = [[VM]]، نهاية QRS = [[VT]]. @lec03:vcg
:::

:::exam
The P wave represents the atrial electrical activity; the QRS complex and the T wave represent the ventricular electrical activity.
:::
`},{id:"circulation",title:"الدورة الدموية: القلب مضخة مزدوجة",en:"Blood circulation – the heart in action",slides:[],body:`
## القلب = مضخة مزدوجة {Double pump}
القلب عضلة بيها **أربع تجاويف مجوّفة** {Four hollow chambers}: أذينين {Atria} فوق وبطينين {Ventricles} جوة، ويشتغل كمضختين ملصوقتين:

| | القلب الأيمن | القلب الأيسر |
|---|---|---|
| يضخ الدم إلى | **الدورة الرئوية** {Pulmonary circulation}: الرئتين | **الدورة الجهازية** {Systemic circulation}: باقي الجسم |
| الضغط | **واطي** {Lower pressure} | **عالي** {Higher pressure} |
| الدم الداخل له | غير مؤكسج | مؤكسج |

:::why ليش الأيسر ضغطه أعلى؟
لأنه يدفع الدم لكل الجسم، من الراس للرجلين، بينما الأيمن يدفعه بس للرئتين القريبة. لهذا جدار البطين الأيسر أسمك.
:::

## الرحلة خطوة بخطوة
:::steps
1. **الأذين الأيمن** [[RA]] يستلم الدم **غير المؤكسج** {Deoxygenated blood} من الجسم عبر وريدين كبار: **الأجوف العلوي** {Superior vena cava} و**الأجوف السفلي** {Inferior vena cava}، ومن القلب نفسه عبر **الجيب التاجي** {Coronary sinus}.
2. الدم ينتقل للبطين الأيمن [[RV]] عبر **الصمام ثلاثي الشرفات** {Tricuspid valve} [[TV]].
3. البطين الأيمن يضخّه عبر **الصمام الرئوي** {Pulmonary valve} [[PV]] للرئتين، وهناك **يطلّع الـ CO2 الزايد ويلتقط O2 جديد**.
4. **الأذين الأيسر** [[LA]] يستلم الدم **المؤكسج** من الرئتين عبر **الأوردة الرئوية** {Pulmonary veins}.
5. ينتقل للبطين الأيسر [[LV]] عبر **الصمام التاجي** {Mitral valve} [[MV]].
6. البطين الأيسر يضخّه عبر **الصمام الأبهري** {Aortic valve} [[AoV]] إلى **الأبهر** {Aorta} [[Ao]]، **أكبر شريان بالجسم**.
7. الأبهر يوزّعه على الجسم: الدم **يسلّم O2 للخلايا ويجمع منها CO2**، ويرجع للأذين الأيمن.
:::

!sim circulation


:::tip حفظ ترتيب الصمامات
**T**ry **P**ulling **M**y **A**orta: TV ثم PV ثم MV ثم AoV. يمين قبل يسار، وبكل جهة: صمام الدخول للبطين ثم صمام الخروج منه.
:::

:::warn فخ: الأوردة الرئوية
القاعدة «الأوردة تحمل دم غير مؤكسج» **تنكسر** هنا: **الأوردة الرئوية تحمل دم مؤكسج** من الرئتين للأذين الأيسر. الوريد = راجع للقلب، الشريان = طالع من القلب، بغض النظر عن الأوكسجين.
:::

اختبر نفسك على الرسمة:


:::exam
The heart is a muscle of four hollow chambers and works as a double pump: the right heart pumps blood into the pulmonary circulation (lungs) at lower pressure; the left heart drives blood through the systemic circulation at higher pressure. The RA receives deoxygenated blood via the superior and inferior vena cava and the coronary sinus → tricuspid valve → RV → pulmonary valve → lungs (CO2 released, O2 picked up) → pulmonary veins → LA → mitral valve → LV → aortic valve → aorta, the largest artery in the body.
:::
`},{id:"cardiac-cycle",title:"الدورة القلبية: الانبساط والانقباض",en:"The cardiac cycle",slides:[],body:`
**الدورة القلبية** {Cardiac cycle} عدها **مرحلتين أساسيتين**، والكلام هنا عن **البطينين**:

| المرحلة | شنو يصير بالبطينين؟ | الأذينين بنفس الوقت |
|---|---|---|
| **انبساط البطينين** {Ventricular diastole} | فترة **ارتخاء** العضلة {Myocardial relaxation}، والبطينين **يمتلون بالدم** | **ينقبضون** {Atrial contraction} حتى يكمّلون الملء |
| **انقباض البطينين** {Ventricular systole} | فترة **انقباض** {Contraction}، الدم **ينضغط ويطلع** من البطينين للشجرة الشريانية {Arterial tree} | **يرتخون** {Atrial relaxation} ويمتلون |


## كم مرة؟
- **بالراحة**: تقريباً **70–75 مرة بالدقيقة**.
- **بالنوم**: **أبطأ**.

:::tip
diastole = ملء، systole = ضخ. والأذينين دائماً **بعكس** البطينين.
:::

:::link
منو يقرر 70–75 بالدقيقة؟ **العقدة الجيبية**، وسرعتها الذاتية 60–80 بالدقيقة. وكلمة diastolic ترجع بالمحاضرة الثالثة: المرحلة 4 بخلايا الناظمة اسمها diastolic phase. @lec03:hierarchy
:::

:::exam
The cardiac cycle consists of two primary phases: **ventricular diastole**, a period of myocardial relaxation when the ventricles are filled with blood, and **ventricular systole**, the period of contraction when blood is forced out of the ventricles into the arterial tree. At rest, the cycle repeats about 70–75 times/minute, and slower during sleep.
:::
`},{id:"conduction",title:"نظام التوصيل الكهربائي للقلب",en:"The conduction system of the heart",slides:[],body:`
## ليش نحتاج نظام توصيل؟
تقلّصات أجزاء القلب لازم تكون **متزامنة بدقة** {Carefully synchronized}. **الوظيفة الأساسية** لنظام التوصيل هي ضمان هذا التزامن: **الأذينين لازم ينقبضون أول** حتى **يملون البطينين**، وبعدين البطينين يضخّون الدم للدورة.

## الطريق: خمس محطات
:::steps
1. **العقدة الجيبية** {Sinus node} أو SA: هنا **يبدأ التهيّج** {Excitation}. تتكوّن من **خلايا ناظمة** {Pacemaker cells} خاصة، والنبضات تنتشر على **الأذينين الأيمن والأيسر**.
2. **العقدة الأذينية البطينية** {AV node}: **عادةً هي الاتصال الكهربائي الوحيد** بين الأذينين والبطينين، والنبضات **تتباطأ** {Slow down} وهي تعبرها حتى توصل لحزمة هس.
3. **حزمة هس** {Bundle of His}: **الجزء البعيد** {Distal part} من الـ {AV junction}، توصّل النبضات **بسرعة** للفروع.
4. **الفرعين الأيمن والأيسر** {Right and left bundle branches}: **سريعة التوصيل**، وتنقسم لفروع أصغر وأصغر. الأيسر ينقسم لحزيمة **أمامية** {Left anterior fascicle} و**خلفية** {Left posterior fascicle}.
5. **ألياف بركنجي** {Purkinje fibers}: أصغر الفروع، تنتشر بكل البطينين **تحت بطانة القلب** {Beneath the endocardium} وتوصّل النبضات **بسرعة كبيرة** لخلايا العضلة.
:::

:::tip الرقم المهم
**كل الرحلة**، من العقدة الجيبية لخلايا عضلة البطينين، تاخذ **أقل من 200 ms**.
:::

!sim conduction

:::why ليش الـ AV node يبطّئ النبضة؟
حتى يعطي **وقت للأذينين يكمّلون ضخ الدم للبطينين** قبل لا البطينين ينقبضون. لو ماكو تأخير، الأذينين والبطينين ينقبضون سوا والملء يكون ناقص. على الـ [[ECG]] هذا التأخير يبيّن كخط مستوي بعد موجة P.
:::

:::why وليش كلمة «الوحيد» مهمة؟
لأن بين الأذينين والبطينين نسيج عازل، فالكهرباء ما تعبر إلا من الـ AV node. يعني هو **نقطة تفتيش** وحدة تتحكم بالتوقيت، و**إذا تعطّلت** تنقطع الكهرباء عن البطينين تماماً. جرّب «انقطاع كامل بالـ AV node» بالمحاكاة.
:::



:::link
خلايا الـ SA والـ AV junction **ما عدها قنوات صوديوم سريعة**، وهذا سبب البطء. وكل محطة تگدر تصير **ناظمة احتياطية** بسرعة أبطأ. @lec03:hierarchy
:::

:::exam
The prime function of the electrical conduction system is to synchronize the contractions (the atria contract first to fill the ventricles). Excitation starts in the **sinus node** (special pacemaker cells) and spreads over both atria → **AV node**, normally the only electrical connection between atria and ventricles, where impulses slow down → **bundle of His**, the distal part of the AV junction, which conducts rapidly → fast-conducting **right and left bundle branches** (left: anterior and posterior fascicles) → **Purkinje fibers** beneath the endocardium → myocardial cells. The whole trip from the sinus node to the ventricular cells takes less than 200 ms.
:::
`},{id:"cells",title:"خلايا عضلة القلب: syncytium و gap junctions",en:"About cardiac cells (1)",slides:[],body:`
## شكل الخلايا
- خلايا عضلة القلب **أسطوانية تقريباً** {Cylindrical}.
- بنهاياتها ممكن **تتفرّع** لفرعين أو أكثر، وكل فرع **يتصل بفروع الخلايا المجاورة**.
- النتيجة: **شبكة متصلة** {Anastomosing network} اسمها **سنسيتيوم** {Syncytium}.

## الأقراص البينية و gap junctions
- بنقاط الاتصال بين الخلايا أكو **أغشية متخصصة** اسمها **الأقراص البينية** {Intercalated disks}، **مقاومتها الكهربائية واطئة جداً** {Very low electrical resistance}.
- هذه الوصلات اسمها {Gap junctions}، وتسمح **بتوصيل سريع جداً** للكهرباء من خلية لخلية.


:::analogy
صف ناس ماسكين إيدين بعض: إذا واحد انصعق، الكل يحس بلحظة. الإيدين = {Gap junctions}، والصف كله يتصرّف كأنه شخص واحد = {Syncytium}.
:::

## الغشاء والأيونات
- كل خلايا القلب ملفوفة بـ **غشاء شبه نافذ** {Semipermeable membrane} يسمح لجزيئات مشحونة معيّنة تدخل وتطلع عبر **قنوات محددة جداً** {Very specific channels}.
- هذه الجزيئات المشحونة اسمها **الأيونات** {Ions}:
  - **موجبة** إذا **فقدت** إلكترون أو أكثر: الصوديوم [[Na+]]، البوتاسيوم [[K+]]، الكالسيوم [[Ca++]].
  - **سالبة** إذا عدها **إلكترون زايد** {Surplus of an electron}: مثل الكلورايد [[Cl-]].

:::link
بالمحاضرة الثالثة: الـ {Gap junctions} موجودة **بس بالنهايات القصيرة** للخلايا، لهذا الكهرباء تنتشر أسرع بالاتجاه الطولي. @lec03:propagation
:::

:::exam
Cardiac muscle cells are more or less cylindrical; at their ends they partially divide into branches connecting with adjacent cells, forming an anastomosing network called a **syncytium**. At the interconnections there are specialized membranes (**intercalated disks**) with very low electrical resistance; these **gap junctions** allow very rapid conduction from one cell to another. All cardiac cells are enclosed in a semipermeable membrane that allows ions (positive: Na+, K+, Ca++; negative: Cl-) to flow in and out through very specific channels.
:::
`},{id:"resting",title:"جهد الراحة: ليش داخل الخلية سالب؟",en:"Resting membrane potential",slides:[],body:`
## ليش داخل الخلية سالب؟
1. **القنوات الأيونية انتقائية جداً** {Very selective}.
2. الأيونات **الكبيرة**: الفوسفات {PO4---}، الكبريتات {SO4--}، والبروتينات {Protein ions} **ما تگدر تعبر** القنوات، فتبقى **جوّه الخلية**.
3. هذه كلها **سالبة**، فتخلّي **داخل الخلية سالب**.

## جهد الغشاء بالراحة
إذا ربطنا **فولتميتر** بين إلكترود **داخل** الخلية (ماصّة دقيقة {Micropipette}) وإلكترود **خارجها** {Extracellular electrode}، يبيّن **فرق جهد**. هذا اسمه **جهد الغشاء بالراحة** {Resting membrane potential} وقيمته الطبيعية **حوالي [[–90 mV]]**.

## توزيع الأيونات بالراحة
- **برّه** الخلية: تركيز **عالي من الصوديوم** [[Na+]].
- **جوّه** الخلية: تركيز **عالي من البوتاسيوم** [[K+]] وخليط الأيونات السالبة الكبيرة.

| الأيون | برّه الخلية [[mM]] | جوّه الخلية [[mM]] | وين أكثر؟ |
|---|---|---|---|
| [[K+]] | 4 | 150 | **جوّه** |
| [[Na+]] | 145 | 10 | **برّه** |
| [[Ca++]] | 1.8 | [[10^-4]] | **برّه** (فرق هائل) |
| [[Cl-]] | 120 | 20 | **برّه** |


:::tip حفظ الجدول
**K هو الوحيد اللي جوّه أكثر.** الباقين (Na و Ca و Cl) برّه أكثر. ولهذا لما تنفتح قنواتهم: Na و Ca و Cl **يدخلون** {Influx}، و K **يطلع** {Efflux}، بالضبط مثل الأسهم بالشريحة 19.
:::

:::warn فخ
ليش الداخل سالب رغم إن [[K+]] الموجب تركيزه عالي جوّه؟ لأن السالبية جاية من **الأيونات السالبة الكبيرة المحبوسة** جوّه، ومن إن [[K+]] يتسرّب لبرّه ويخلّيها وراه. لا تكتب «لأن ماكو أيونات موجبة جوّه».
:::


:::exam
The ion channels are very selective: larger ions such as phosphate (PO4---), sulfate (SO4--) and protein ions cannot pass through the channels and stay inside, making the inside of the cell negative. A voltmeter between an intracellular and an extracellular electrode indicates a potential difference called the **resting membrane potential** (normally about −90 mV). In the resting state a high concentration of Na+ is outside the cell, while a high concentration of K+ and a mixture of the large negative ions are inside.
:::
`},{id:"pump",title:"مضخة الصوديوم-بوتاسيوم والـ Digitalis",en:"The Na+/K+ pump and digitalis",slides:[],body:`
## المشكلة: التسرّب
أكو **تسرّب مستمر** {Continuous leakage} للأيونات الصغيرة عبر الغشاء، وهذا التسرّب **يقلّل جهد الراحة** (يخلّيه أقل سالبية). لهذا لازم عمليات ثانية **ترجّع** الوضع.

## الحل: مضخة الصوديوم-بوتاسيوم
- موجودة **بغشاء الخلية**.
- **تحافظ على جهد الراحة السالب** بأنها **تدخّل [[K+]]** للخلية و**تطلّع [[Na+]]** منها.
- العملية **تحتاج طاقة**، فتستخدم **ATP** {Adenosine triphosphate}.

:::extra
المضخة تطلّع **3** [[Na+]] وتدخّل **2** [[K+]] بكل دورة، فتطلّع شحنة موجبة أكثر مما تدخّل. الرقم مو مذكور بالمحاضرة.
:::

## الديجيتالس
- المضخة **ممكن تنغلق** {Can be blocked} بدواء اسمه **الديجيتالس** {Digitalis}.
- إذا المضخة **انمنعت** {Inhibited}، الصوديوم **بعده يطلع** من الخلية بعملية ثانية: **تبادل الصوديوم-كالسيوم** {Na+/Ca++ exchange}.
- هذه العملية **تزيد الكالسيوم داخل الخلية** {Increases the intracellular Ca++}.
- وزيادة الكالسيوم **تحسّن قوة انقباض** {Ameliorates the contractility} خلايا العضلة.

:::steps
1. الـ Digitalis يوقف مضخة [[Na+/K+]]
2. [[Na+]] يطلع عن طريق مبادل [[Na+/Ca++]]
3. [[Ca++]] داخل الخلية يزيد
4. انقباض العضلة يصير أقوى
:::

!sim ion-pump

:::why ليش الكالسيوم يقوّي الانقباض؟
الكالسيوم هو «مفتاح» الانقباض بالعضلة: كلما زاد داخل الخلية، ارتبطت ألياف الانقباض أكثر. لهذا الـ digitalis ينستخدم لعلاج ضعف عضلة القلب. (التفصيل خارج المحاضرة.)
:::

:::extra الآلية الدقيقة
بالحالة الطبيعية المبادل يدخّل [[Na+]] ويطلّع [[Ca++]]. لما المضخة تتوقف ويتجمّع [[Na+]] جوّه، المبادل يشتغل أقل أو بالعكس، فيطلع كالسيوم أقل ويتجمّع جوّه. المحاضرة تختصرها بـ «Na يطلع بالتبادل والكالسيوم يزيد».
:::

:::link
المضخة جزء من **إعادة الاستقطاب** بنهاية جهد الفعل. @lec03:repolarization
:::

:::exam
There is a continuous leakage of the small ions, decreasing the resting membrane potential, so other processes must restore it. The **Na+/K+ pump** in the cell membrane maintains the negative resting potential by bringing K+ into the cell while taking Na+ out; this requires energy, so it uses ATP. The pump can be blocked by **digitalis**; Na+ is then still removed by the **Na+/Ca++ exchange** process, which increases the intracellular Ca++ and ameliorates the contractility of the muscle cells.
:::
`}],slideNotes:{},keyPoints:["الـ [[ECG]] جهاز يسجّل بالرسم النشاط الكهربائي الصغير للقلب بإلكترودات على **الأطراف والصدر**، ويشخّص **اضطرابات التوصيل** و**النظم** {Arrhythmias}.","الـ [[ECG]] يسجّل النشاط الكهربائي **أثناء وبعد** تفعيل القلب.","**Einthoven**: أول string galvanometer مفيد، سمّى P Q R S T سنة **1903**، ونوبل **1924**.","سبع معلومات: السرعة/النظم، الموقع، السماكة/التوسّع، منشأ وانتشار الكهرباء، الخِلقي، نقص التروية، الأملاح والأدوية.","**P** = الأذينين. **QRS** و **T** = البطينين.","القلب مضخة مزدوجة: **الأيمن** للرئتين بضغط **واطي**، **الأيسر** للجسم بضغط **عالي**.","المسار: RA ← TV ← RV ← PV ← الرئتين ← pulmonary veins ← LA ← MV ← LV ← AoV ← Aorta.","**Diastole**: البطينين يرتخون ويمتلون (والأذينين ينقبضون). **Systole**: البطينين ينقبضون ويضخّون. 70–75 بالدقيقة بالراحة.","التوصيل: SA ← الأذينين ← **AV node** (الاتصال الوحيد، يبطّئ) ← His ← الفرعين ← Purkinje. أقل من **200 ms**.","خلايا القلب أسطوانية متفرّعة = **syncytium**، والأقراص البينية **gap junctions** مقاومتها واطئة جداً.","داخل الخلية سالب لأن الأيونات الكبيرة (PO4, SO4, البروتين) محبوسة جوّه. جهد الراحة **حوالي −90 mV**.","K: برّه 4 / جوّه 150. Na: 145 / 10. Ca: 1.8 / [[10^-4]]. Cl: 120 / 20 (mM).","المضخة: K جوّه و Na برّه وتستهلك ATP. **Digitalis** يوقفها ← Na يطلع بتبادل Na/Ca ← Ca جوّه يزيد ← الانقباض أقوى."],numbers:[{label:"سنة تسمية موجات P Q R S T",value:"1903",note:"Einthoven",ref:"what-is-ecg"},{label:"سنة جائزة نوبل لـ Einthoven",value:"1924",ref:"what-is-ecg"},{label:"عدد المعلومات اللي يعطيها الـ ECG (الشريحة 7)",value:"7",ref:"ecg-info"},{label:"عدد تجاويف القلب",value:"4",ref:"circulation"},{label:"تكرار الدورة القلبية بالراحة",value:"70–75 /min",note:"أبطأ بالنوم",ref:"cardiac-cycle"},{label:"زمن وصول النبضة من العقدة الجيبية لخلايا البطينين",value:"< 200 ms",ref:"conduction"},{label:"جهد الغشاء بالراحة",value:"≈ −90 mV",ref:"resting"},{label:"تركيز K⁺ برّه / جوّه الخلية",value:"4 / 150 mM",ref:"resting"},{label:"تركيز Na⁺ برّه / جوّه الخلية",value:"145 / 10 mM",ref:"resting"},{label:"تركيز Ca⁺⁺ برّه / جوّه الخلية",value:"1.8 / 10⁻⁴ mM",ref:"resting"},{label:"تركيز Cl⁻ برّه / جوّه الخلية",value:"120 / 20 mM",ref:"resting"}],glossary:[{en:"Electrocardiograph",ar:"جهاز تخطيط القلب",def:"الجهاز اللي يسجّل الـ [[ECG]] بالرسم على ورق أو شاشة.",aliases:["ECG machine","ECG device"]},{en:"Myocardial fibers",ar:"ألياف عضلة القلب",def:"خلايا عضلة القلب اللي استقطابها وإزالة استقطابها يولّد الـ [[ECG]].",aliases:["Myocardium","Myocardial cells","Myocardial cell"]},{en:"Polarization",ar:"الاستقطاب",def:"حالة الخلية بالراحة: برّاها موجب وداخلها سالب.",aliases:["Polarized"]},{en:"Depolarization",ar:"إزالة الاستقطاب",def:"تفعيل الخلية: داخلها يصير موجب بالنسبة لخارجها بسبب دخول الأيونات الموجبة (Na⁺).",aliases:["Depolarized"]},{en:"Conduction disturbances",ar:"اضطرابات التوصيل",def:"خلل بطريق انتقال الكهرباء داخل القلب."},{en:"Arrhythmias",ar:"اضطرابات النظم",def:"القلب يدگ أسرع أو أبطأ أو بشكل غير منتظم.",aliases:["Arrhythmia"]},{en:"Graph paper",ar:"ورق مخطط",def:"الورق اللي يطبع عليه جهاز الـ [[ECG]] الموجة."},{en:"Willem Einthoven",ar:"ويليم أينتهوفن",def:"عالم فسيولوجيا هولندي، رائد تخطيط القلب: أول string galvanometer مفيد، سمّى الموجات 1903، نوبل 1924.",aliases:["Einthoven"]},{en:"String galvanometer",ar:"غلفانومتر خيطي",def:"جهاز حساس جداً لقياس التيارات الصغيرة، طوّره Einthoven."},{en:"P wave",ar:"موجة P",def:"تمثّل النشاط الكهربائي للأذينين.",aliases:["P"]},{en:"QRS complex",ar:"مركّب QRS",def:"يمثّل النشاط الكهربائي (إزالة استقطاب) البطينين.",aliases:["QRS"]},{en:"T wave",ar:"موجة T",def:"من النشاط الكهربائي للبطينين: رجوعهم للراحة (إعادة الاستقطاب).",aliases:["T"]},{en:"Ischemia",ar:"الإقفار (نقص التروية)",def:"نقص وصول الدم لعضلة القلب."},{en:"Infarction",ar:"الاحتشاء",def:"موت جزء من العضلة بسبب انقطاع الدم عنه."},{en:"Electrolyte disturbances",ar:"اضطراب الأملاح",def:"خلل بتراكيز الأيونات بالدم، يأثر على كهرباء القلب."},{en:"Congenital anomalies",ar:"تشوّهات خِلقية",def:"عيوب بالقلب من الولادة ممكن تسبب اضطراب النظم."},{en:"Double pump",ar:"مضخة مزدوجة",def:"القلب: مضخة يمنى للرئتين ويسرى للجسم."},{en:"Pulmonary circulation",ar:"الدورة الرئوية",def:"من القلب الأيمن للرئتين ورجوعاً، بضغط واطي."},{en:"Systemic circulation",ar:"الدورة الجهازية",def:"من القلب الأيسر لكل الجسم ورجوعاً، بضغط عالي."},{en:"Right atrium",ar:"الأذين الأيمن",def:"يستلم الدم غير المؤكسج من الأجوفين والجيب التاجي.",aliases:["RA"]},{en:"Right ventricle",ar:"البطين الأيمن",def:"يضخ الدم عبر الصمام الرئوي للرئتين.",aliases:["RV"]},{en:"Left atrium",ar:"الأذين الأيسر",def:"يستلم الدم المؤكسج من الأوردة الرئوية.",aliases:["LA"]},{en:"Left ventricle",ar:"البطين الأيسر",def:"يضخ الدم عبر الصمام الأبهري للأبهر. جداره أسمك.",aliases:["LV"]},{en:"Superior vena cava",ar:"الوريد الأجوف العلوي",def:"يرجّع الدم غير المؤكسج من النص العلوي للأذين الأيمن.",aliases:["SVC","Superior and inferior vena cava"]},{en:"Inferior vena cava",ar:"الوريد الأجوف السفلي",def:"يرجّع الدم غير المؤكسج من النص السفلي للأذين الأيمن.",aliases:["IVC"]},{en:"Coronary sinus",ar:"الجيب التاجي",def:"يرجّع دم القلب نفسه للأذين الأيمن."},{en:"Tricuspid valve",ar:"الصمام ثلاثي الشرفات",def:"بين الأذين الأيمن والبطين الأيمن.",aliases:["TV"]},{en:"Pulmonary valve",ar:"الصمام الرئوي",def:"بين البطين الأيمن والطريق للرئتين.",aliases:["PV"]},{en:"Pulmonary veins",ar:"الأوردة الرئوية",def:"ترجّع الدم **المؤكسج** من الرئتين للأذين الأيسر."},{en:"Mitral valve",ar:"الصمام التاجي",def:"بين الأذين الأيسر والبطين الأيسر.",aliases:["MV"]},{en:"Aortic valve",ar:"الصمام الأبهري",def:"بين البطين الأيسر والأبهر.",aliases:["AoV"]},{en:"Aorta",ar:"الأبهر",def:"أكبر شريان بالجسم، يطلع من البطين الأيسر.",aliases:["Ao"]},{en:"Deoxygenated blood",ar:"دم غير مؤكسج",def:"دم فقير بالأوكسجين راجع من الجسم."},{en:"Cardiac cycle",ar:"الدورة القلبية",def:"مرحلتين: انبساط البطينين (ملء) وانقباضهم (ضخ). 70–75 بالدقيقة."},{en:"Ventricular diastole",ar:"انبساط البطينين",def:"ارتخاء العضلة وامتلاء البطينين بالدم، والأذينين ينقبضون.",aliases:["Diastole"]},{en:"Ventricular systole",ar:"انقباض البطينين",def:"انقباض العضلة ودفع الدم للشرايين، والأذينين يرتخون.",aliases:["Systole"]},{en:"Conduction system",ar:"نظام التوصيل الكهربائي",def:"المسار اللي ينظّم تزامن انقباض أجزاء القلب.",aliases:["Electrical conduction system"]},{en:"Sinus node",ar:"العقدة الجيبية الأذينية",def:"بداية التهيّج، من خلايا ناظمة. الناظمة المسيطرة 60–80/min.",aliases:["SA node","SAN","Sinoatrial node","SA"]},{en:"Pacemaker cells",ar:"خلايا الناظمة",def:"خلايا تولّد النبضة لحالها بإزالة استقطاب تلقائية.",aliases:["Pacemaker cell","Pacemaker"]},{en:"AV node",ar:"العقدة الأذينية البطينية",def:"عادةً الاتصال الكهربائي الوحيد بين الأذينين والبطينين، والنبضة تتباطأ بيها.",aliases:["Atrioventricular node","AV"]},{en:"AV junction",ar:"الوصلة الأذينية البطينية",def:"الـ AV node مع حزمة هس. ناظمة احتياطية 40–60/min."},{en:"Bundle of His",ar:"حزمة هس",def:"الجزء البعيد من الـ AV junction، توصّل النبضة بسرعة للفرعين.",aliases:["His bundle","His"]},{en:"Bundle branches",ar:"فرعا الحزمة",def:"الأيمن والأيسر، سريعة التوصيل. ناظمة احتياطية 30–40/min.",aliases:["Right and left bundle branches","Bundle branch","Right bundle branch","Left bundle branch"]},{en:"Fascicles",ar:"الحزيمات",def:"الفرع الأيسر ينقسم لحزيمة أمامية وخلفية.",aliases:["Left anterior fascicle","Left posterior fascicle"]},{en:"Purkinje fibers",ar:"ألياف بركنجي",def:"أصغر فروع التوصيل تحت بطانة البطينين، توصّل بسرعة لخلايا العضلة. 20–40/min.",aliases:["Purkinje fibres","Purkinje network"]},{en:"Endocardium",ar:"بطانة القلب",def:"الطبقة الداخلية للقلب، وألياف بركنجي تمتد تحتها."},{en:"Syncytium",ar:"سنسيتيوم (المخلى)",def:"شبكة الخلايا القلبية المتفرعة والمتصلة اللي تتصرف كوحدة وحدة.",aliases:["Anastomosing network"]},{en:"Intercalated disks",ar:"الأقراص البينية",def:"أغشية متخصصة بين الخلايا مقاومتها الكهربائية واطئة جداً.",aliases:["Intercalated discs"]},{en:"Gap junctions",ar:"الوصلات الفجوية",def:"وصلات مقاومتها واطئة بين الخلايا تسمح بتوصيل سريع جداً. موجودة بنهايات الخلايا.",aliases:["Gap junction","Nexus"]},{en:"Semipermeable membrane",ar:"غشاء شبه نافذ",def:"غشاء الخلية: يسمح لأيونات معيّنة تعبر من قنوات محددة."},{en:"Ions",ar:"الأيونات",def:"جزيئات مشحونة: موجبة إذا فقدت إلكترون (Na, K, Ca)، وسالبة إذا عدها إلكترون زايد (Cl).",aliases:["Ion"]},{en:"Ion channels",ar:"القنوات الأيونية",def:"ممرات انتقائية جداً بالغشاء تعبر منها الأيونات.",aliases:["Channels"]},{en:"Resting membrane potential",ar:"جهد الغشاء بالراحة",def:"فرق الجهد بين داخل الخلية وخارجها بالراحة، حوالي −90 mV.",aliases:["Resting potential"]},{en:"Micropipette",ar:"ماصّة دقيقة",def:"الإلكترود اللي ينحط داخل الخلية حتى نقيس جهد الغشاء."},{en:"Leakage",ar:"التسرّب",def:"عبور مستمر للأيونات الصغيرة يقلّل جهد الراحة.",aliases:["Continuous leakage"]},{en:"Na+/K+ pump",ar:"مضخة الصوديوم-بوتاسيوم",def:"تدخّل K⁺ وتطلّع Na⁺ وتستهلك ATP حتى تحافظ على جهد الراحة.",aliases:["Sodium-potassium pump","Na/K pump","pump"]},{en:"ATP",ar:"أدينوسين ثلاثي الفوسفات",def:"جزيء الطاقة اللي تستهلكه المضخة.",aliases:["Adenosine triphosphate"]},{en:"Digitalis",ar:"الديجيتالس",def:"دواء يوقف مضخة Na/K، فيزيد الكالسيوم داخل الخلية ويقوّي الانقباض."},{en:"Na+/Ca++ exchange",ar:"تبادل الصوديوم-كالسيوم",def:"عملية تطلّع Na⁺ من الخلية لما المضخة تتوقف، وتزيد Ca⁺⁺ جوّه.",aliases:["Na/Ca exchanger","Na+/Ca++ exchanger"]},{en:"Contractility",ar:"قوة الانقباض",def:"قدرة العضلة على الانقباض؛ تزيد بزيادة Ca⁺⁺ داخل الخلية."},{en:"Influx",ar:"دخول (تدفّق للداخل)",def:"حركة الأيونات لداخل الخلية (Na, Ca, Cl)."},{en:"Efflux",ar:"خروج (تدفّق للخارج)",def:"حركة الأيونات لخارج الخلية (K)."}],cards:[{q:"وين تنحط إلكترودات جهاز الـ ECG حسب الشريحة 3؟",a:"على **سطح الأطراف والصدر**."},{q:"شنو أكثر شي يفحصه الـ ECG حسب الشريحة 3؟",a:"**اضطرابات التوصيل** {Conduction disturbances} و**اضطرابات النظم** {Arrhythmias}."},{q:"ليش موجة QRS أكبر من موجة P؟",a:"لأن **كتلة البطينين** أكبر بكثير من الأذينين فتولّد جهد أكبر."},{q:"شنو يدخل للأذين الأيمن؟",a:"دم غير مؤكسج من **SVC** و **IVC** ومن القلب نفسه عبر **coronary sinus**."},{q:"ترتيب الصمامات الأربعة حسب مسار الدم؟",a:"Tricuspid ← Pulmonary ← Mitral ← Aortic."},{q:"أي أوعية دموية «وريدية» تحمل دم **مؤكسج**؟",a:"**الأوردة الرئوية** {Pulmonary veins}: من الرئتين للأذين الأيسر."},{q:"شنو يسوّون الأذينين وقت **انبساط** البطينين؟",a:"**ينقبضون** حتى يكمّلون ملء البطينين."},{q:"شنو الوظيفة الأساسية لنظام التوصيل؟",a:"**التزامن**: الأذينين ينقبضون أول حتى يملون البطينين، بعدين البطينين يضخّون."},{q:"ليش النبضة **تتباطأ** بالـ AV node؟",a:"حتى الأذينين يكمّلون ملء البطينين قبل انقباضهم. وهو عادةً الاتصال **الوحيد** بين الأذينين والبطينين."},{q:"حزمة هس هي الجزء ___ من الـ AV junction",a:"**البعيد** {Distal part}، وتوصّل بسرعة للفرعين."},{q:"وين تنتشر ألياف بركنجي؟",a:"بكل البطينين **تحت بطانة القلب** {Beneath the endocardium}."},{q:"شنو الـ syncytium؟",a:"شبكة الخلايا القلبية المتفرّعة والمتصلة ببعض {Anastomosing network}."},{q:"ليش داخل الخلية سالب بالراحة؟",a:"الأيونات السالبة الكبيرة (PO4, SO4, البروتين) ما تعبر القنوات الانتقائية فتبقى جوّه."},{q:"شنو تسوّي مضخة Na⁺/K⁺ وشنو تستهلك؟",a:"تدخّل **K⁺** وتطلّع **Na⁺** وتستهلك **ATP**."},{q:"سلسلة تأثير الـ digitalis؟",a:"يوقف المضخة ← Na يطلع بتبادل Na/Ca ← Ca داخل الخلية يزيد ← الانقباض يتحسّن."}],quiz:[{type:"mcq",level:1,ref:"ecg-device",q:"إلكترودات جهاز الـ [[ECG]] حسب المحاضرة تنحط على:",options:["سطح الأطراف والصدر","فروة الرأس","داخل العضلة","الصدر فقط من الخلف"],answer:0},{type:"multi",level:2,ref:"ecg-device",q:"الـ [[ECG]] يُستخدم أكثر شي لفحص: (اختر كل الصحيح)",options:["اضطرابات التوصيل","اضطرابات النظم Arrhythmias","كسور العظام","نشاط الدماغ"],answer:[0,1]},{type:"tf",level:2,ref:"ecg-device",q:"جهاز الـ ECG يكشف تغيّرات فرق الجهد أثناء استقطاب وإزالة استقطاب ألياف عضلة القلب.",answer:!0},{type:"tf",level:2,ref:"what-is-ecg",trap:!0,q:"الـ ECG يسجّل النشاط الكهربائي أثناء تفعيل أجزاء القلب فقط، مو بعده.",answer:!1,explain:"التعريف: **during and after** activation. لهذا نشوف موجة T اللي هي رجوع البطينين للراحة."},{type:"mcq",level:1,ref:"what-is-ecg",q:"منو سمّى أجزاء الـ ECG بالحروف P Q R S T؟",options:["Willem Einthoven","Galvani","Purkinje","His"],answer:0},{type:"match",level:1,ref:"what-is-ecg",q:"وصّل الحدث بسنته:",pairs:[["تسمية P Q R S T","1903"],["جائزة نوبل لـ Einthoven","1924"]]},{type:"fill",level:2,ref:"what-is-ecg",q:"Einthoven طوّر أول ___ galvanometer مفيد.",answer:["string"],placeholder:"كلمة إنكليزية وحدة"},{type:"multi",level:2,ref:"ecg-info",q:"أي من هذه **يعطيها** الـ ECG حسب الشريحة 7؟ (اختر كل الصحيح)",options:["سرعة القلب ونظمه","موقع القلب داخل الجسم","سماكة عضلة القلب","الإصابات بسبب نقص التروية","خلل بسبب الأملاح أو الأدوية","نوع فصيلة الدم"],answer:[0,1,2,3,4]},{type:"mcq",level:3,ref:"ecg-info",trap:!0,q:"مريض عنده ضعف بضخ القلب بس كهرباء قلبه طبيعية تماماً. الـ ECG:",options:["ممكن يطلع طبيعي، لأنه يسجّل الكهرباء مو الضخ","لازم يطلع غير طبيعي دائماً","يقيس ضغط الدم مباشرةً","يقيس كمية الدم المضخوخة"],answer:0,explain:"الـ ECG يسجّل **النشاط الكهربائي**. الضخ الميكانيكي ما ينقاس بيه مباشرةً."},{type:"mcq",level:1,ref:"waves",q:"موجة P تمثّل:",options:["النشاط الكهربائي للأذينين","النشاط الكهربائي للبطينين","صوت الصمامات","تدفّق الدم بالأبهر"],answer:0},{type:"multi",level:1,ref:"waves",q:"أي أجزاء تمثّل النشاط الكهربائي **للبطينين**؟",options:["QRS","T","P"],answer:[0,1]},{type:"mcq",level:3,ref:"waves",trap:!0,q:"ليش ما نشوف موجة واضحة لرجوع الأذينين للراحة (إعادة استقطابهم)؟",options:["لأنها تصير بنفس وقت QRS وتختفي داخله","لأن الأذينين ما يرجعون للراحة","لأنها هي موجة T","لأن الإلكترودات ما تشوف الأذينين"],answer:0,explain:"هذه معلومة استنباط: QRS أكبر بكثير فيغطيها. (زيادة للفهم.)"},{type:"mcq",level:1,ref:"circulation",q:"القلب **الأيمن** يضخ الدم إلى:",options:["الدورة الرئوية بضغط واطي","الدورة الجهازية بضغط عالي","الدماغ فقط","الأبهر"],answer:0},{type:"order",level:2,ref:"circulation",q:"رتّب مسار الدم ابتداءً من الأذين الأيمن:",items:["Right atrium","Tricuspid valve","Right ventricle","Pulmonary valve","Lungs","Pulmonary veins","Left atrium","Mitral valve","Left ventricle","Aortic valve","Aorta"]},{type:"match",level:2,ref:"circulation",q:"وصّل كل صمام بمكانه:",pairs:[["Tricuspid valve","RA ← RV"],["Pulmonary valve","RV ← الرئتين"],["Mitral valve","LA ← LV"],["Aortic valve","LV ← الأبهر"]]},{type:"tf",level:2,ref:"circulation",trap:!0,q:"كل الأوردة بالجسم تحمل دم غير مؤكسج.",answer:!1,explain:"**الأوردة الرئوية** تحمل دم مؤكسج من الرئتين للأذين الأيسر."},{type:"multi",level:2,ref:"circulation",q:"من وين يستلم الأذين الأيمن الدم؟ (اختر كل الصحيح)",options:["Superior vena cava","Inferior vena cava","Coronary sinus","Pulmonary veins"],answer:[0,1,2]},{type:"mcq",level:2,ref:"circulation",q:"أكبر شريان بالجسم:",options:["الأبهر Aorta","الشريان الرئوي","الوريد الأجوف","الشريان التاجي"],answer:0},{type:"mcq",level:3,ref:"circulation",trap:!0,q:"إذا صار تسريب بالصمام التاجي (ما يتسكّر زين)، وين يرجع الدم وقت انقباض البطين؟",options:["من LV راجع للـ LA","من RV للـ RA","من الأبهر للـ LV","من الرئتين للـ RV"],answer:0,explain:"الصمام التاجي بين LA و LV. إذا ما يتسكّر، البطين الأيسر لما ينقبض يدز قسم من الدم **لورا** للأذين الأيسر. سؤال استنباط مو مذكور بالملف."},{type:"mcq",level:1,ref:"cardiac-cycle",q:"انبساط البطينين {Ventricular diastole} هو:",options:["فترة ارتخاء والبطينين يمتلون بالدم","فترة انقباض ودفع الدم","فترة توقف القلب","وقت موجة QRS"],answer:0},{type:"mcq",level:2,ref:"cardiac-cycle",q:"وقت انقباض البطينين (systole)، الأذينين:",options:["يرتخون","ينقبضون","يتوقفون عن الامتلاء","يضخون للأبهر"],answer:0},{type:"fill",level:1,ref:"cardiac-cycle",q:"بالراحة الدورة القلبية تتكرر تقريباً ___ مرة بالدقيقة.",answer:["70-75","70–75","70 to 75","70 - 75"],placeholder:"مثل 60-80"},{type:"order",level:1,ref:"conduction",q:"رتّب مسار النبضة الكهربائية:",items:["Sinus node","Atria","AV node","Bundle of His","Bundle branches","Purkinje fibers","Ventricular myocardial cells"]},{type:"mcq",level:2,ref:"conduction",q:"وين **تتباطأ** النبضة بنظام التوصيل؟",options:["بالـ AV node","بحزمة هس","بألياف بركنجي","بالفرعين"],answer:0},{type:"tf",level:1,ref:"conduction",q:"الـ AV node هو عادةً الاتصال الكهربائي الوحيد بين الأذينين والبطينين.",answer:!0},{type:"mcq",level:2,ref:"conduction",q:"زمن وصول النبضة من العقدة الجيبية لخلايا البطينين:",options:["أقل من 200 ms","حوالي 1 ثانية","أكثر من 500 ms","بالضبط 75 ms"],answer:0},{type:"mcq",level:2,ref:"conduction",q:"حزمة هس هي:",options:["الجزء البعيد من الـ AV junction","جزء من العقدة الجيبية","أول جزء بالأذين الأيمن","بطانة القلب"],answer:0},{type:"mcq",level:3,ref:"conduction",trap:!0,q:"لو الـ AV node صار ينقل النبضة **بدون أي تأخير**، شنو أول مشكلة متوقعة؟",options:["البطينين ينقبضون قبل لا يكمّل الأذينين ملأهم","القلب يتوقف","موجة P تختفي","الدم يتحول لغير مؤكسج"],answer:0,explain:"وظيفة التأخير إن الأذينين يكمّلون ملء البطينين. بدونه الانقباضين يصيرون متقاربين والملء ناقص. استنباط من سبب التأخير."},{type:"mcq",level:3,ref:"conduction",trap:!0,q:"لو انقطع التوصيل بالـ AV node **تماماً**، شنو نشوف بالـ ECG؟",options:["موجات P منتظمة، و QRS أبطأ وبدون علاقة بالـ P","ماكو أي موجة نهائياً","QRS بس بدون P","P و QRS طبيعيين"],answer:0,explain:"الأذينين يبقون تحت العقدة الجيبية (P منتظمة)، والبطينين ما توصلهم النبضة فتشتغل ناظمة احتياطية أبطأ تحت مكان الانقطاع. جرّبها بمحاكاة نظام التوصيل."},{type:"mcq",level:2,ref:"conduction",q:"ألياف بركنجي تنتشر:",options:["تحت بطانة القلب بالبطينين","على سطح القلب الخارجي","داخل الأذينين فقط","بالأبهر"],answer:0},{type:"match",level:2,ref:"conduction",q:"وصّل الجزء بوصفه:",pairs:[["Sinus node","يبدأ التهيّج، خلايا ناظمة"],["AV node","الاتصال الوحيد، يبطّئ"],["Bundle of His","يوصّل بسرعة للفروع"],["Purkinje fibers","تحت الـ endocardium"]]},{type:"mcq",level:1,ref:"cells",q:"الشبكة المتصلة من خلايا القلب المتفرّعة اسمها:",options:["Syncytium","Endocardium","Fascicle","Micropipette"],answer:0},{type:"mcq",level:2,ref:"cells",q:"الـ gap junctions تسمح بتوصيل سريع لأن:",options:["مقاومتها الكهربائية واطئة جداً","مقاومتها عالية جداً","بيها قنوات صوديوم سريعة فقط","تحتوي على ATP"],answer:0},{type:"match",level:1,ref:"cells",q:"صنّف الأيون حسب شحنته:",pairs:[["Na⁺","موجب"],["Cl⁻","سالب"],["Ca⁺⁺","موجب (ثنائي)"]]},{type:"mcq",level:1,ref:"resting",q:"جهد الغشاء بالراحة لخلية عضلة القلب حوالي:",options:["−90 mV","+90 mV","−40 mV","0 mV"],answer:0},{type:"mcq",level:2,ref:"resting",q:"ليش داخل الخلية سالب بالراحة؟",options:["الأيونات السالبة الكبيرة ما تعبر القنوات فتبقى جوّه","لأن الصوديوم كله جوّه","لأن ماكو أي أيون موجب جوّه","بسبب الكالسيوم"],answer:0},{type:"multi",level:2,ref:"resting",q:"أي أيونات **أكثر برّه** الخلية بالراحة؟ (اختر كل الصحيح)",options:["Na⁺","Ca⁺⁺","Cl⁻","K⁺"],answer:[0,1,2]},{type:"match",level:3,ref:"resting",q:"وصّل كل أيون بتركيزه **داخل** الخلية (mM):",pairs:[["K⁺","150"],["Na⁺","10"],["Cl⁻","20"],["Ca⁺⁺","10⁻⁴"]]},{type:"match",level:3,ref:"resting",q:"وصّل كل أيون بتركيزه **خارج** الخلية (mM):",pairs:[["K⁺","4"],["Na⁺","145"],["Cl⁻","120"],["Ca⁺⁺","1.8"]]},{type:"mcq",level:3,ref:"resting",trap:!0,q:"لو فتحنا قنوات البوتاسيوم فقط بخلية بالراحة، شنو اتجاه حركة K⁺؟",options:["يطلع (Efflux) لأن تركيزه جوّه أعلى","يدخل (Influx)","ما يتحرك","يدخل ويطلع بالتساوي دائماً"],answer:0,explain:"K⁺ هو الوحيد اللي جوّه أكثر (150 مقابل 4)، فيطلع. هذا بالضبط سهم Efflux بالشريحة 19."},{type:"mcq",level:1,ref:"pump",q:"مضخة Na⁺/K⁺:",options:["تدخّل K⁺ وتطلّع Na⁺ وتستهلك ATP","تدخّل Na⁺ وتطلّع K⁺ بدون طاقة","تدخّل Ca⁺⁺ فقط","تطلّع الأيونات السالبة الكبيرة"],answer:0},{type:"order",level:2,ref:"pump",q:"رتّب تأثير الـ digitalis:",items:["يوقف مضخة Na⁺/K⁺","Na⁺ يطلع عن طريق تبادل Na⁺/Ca⁺⁺","Ca⁺⁺ داخل الخلية يزيد","انقباض العضلة يتحسّن"]},{type:"tf",level:2,ref:"pump",trap:!0,q:"الـ digitalis يضعف انقباض عضلة القلب لأنه يوقف المضخة.",answer:!1,explain:"بالعكس: يزيد الكالسيوم داخل الخلية فيقوّي الانقباض {ameliorates the contractility}."},{type:"mcq",level:3,ref:"pump",trap:!0,q:"لو خلص الـ ATP بالخلية (مثلاً بنقص التروية)، شنو يصير بجهد الراحة مع الوقت؟",options:["يقل (يصير أقل سالبية) لأن المضخة تتوقف والتسرّب يستمر","يصير أكثر سالبية","يبقى −90 mV للأبد","يصير +90 mV فوراً"],answer:0,explain:"المضخة تحتاج ATP. بدونها التسرّب يقلّل جهد الراحة. سؤال استنباط يربط الشريحة 18 بـ ischemia بالشريحة 7."},{type:"tf",level:1,lang:"en",ref:"conduction",q:"The AV node is normally the only electrical connection between the atria and the ventricles.",answer:!0},{type:"fill",level:2,lang:"en",ref:"resting",q:"The resting membrane potential of a myocardial cell is normally about ___ mV.",answer:["-90","−90","- 90","minus 90"]},{type:"mcq",level:2,lang:"en",ref:"pump",q:"Digitalis increases contractility because it:",options:["Inhibits the Na+/K+ pump, increasing intracellular Ca++","Activates the Na+/K+ pump","Blocks calcium channels","Increases extracellular K+"],answer:0},{type:"fill",level:2,lang:"en",ref:"cells",q:"Specialized membranes between cardiac cells with very low electrical resistance are called intercalated ___.",answer:["disks","discs"]},{type:"tf",level:2,lang:"en",ref:"circulation",q:"The left heart works at a lower pressure than the right heart.",answer:!1,explain:"The left heart works at a higher pressure (systemic circulation)."}],written:[{kind:"define",ref:"ecg-device",q:"What is the ECG? How is it recorded and what is it mostly used for?",ar:"شنو هو الـ ECG؟ شلون يتسجّل وشنو أكثر استخدام إله؟",answer:"The ECG is a device that graphically records the tiny electrical activities of the heart's rhythm over a specific period of time. It uses electrodes placed on the surface of the limbs and chest to detect the changes in electrical potential difference during the polarization and depolarization of the myocardial fibers. The waveform is drawn on graph paper or displayed on a computer screen. It is mostly employed to examine abnormal heart functions, including conduction disturbances and arrhythmias.",keys:["graphically records tiny electrical activities","electrodes on limbs and chest","changes in potential difference during (de)polarization","graph paper or computer screen","conduction disturbances and arrhythmias"]},{kind:"list",ref:"ecg-info",q:"List the information provided by the ECG.",ar:"عدّد المعلومات اللي يعطيها الـ ECG.",answer:`1. Heart rate or cardiac rhythm.
2. Position of the heart inside the body.
3. Thickness of the heart muscle or dilatation of heart cavities.
4. Origin and propagation of the electrical activity and its possible aberrations.
5. Cardiac rhythm disorders due to congenital anomalies.
6. Injuries due to insufficient blood supply (ischemia, infarction).
7. Malfunction of the heart due to electrolyte disturbances or drugs.`,keys:["heart rate / rhythm","position of the heart","thickness / dilatation","origin and propagation of activity","congenital rhythm disorders","ischemia / infarction","electrolytes or drugs"]},{kind:"draw",ref:"waves",q:"Draw one ECG cycle and label the waves. Which part of the heart produces each wave?",ar:"ارسم دورة ECG وحدة وسمّي الموجات. أي جزء من القلب يولّد كل موجة؟",answer:`P wave → atrial electrical activity.
QRS complex → ventricular electrical activity (ventricular depolarization).
T wave → ventricular electrical activity (ventricular repolarization).`,keys:["P wave drawn and labeled (atria)","QRS complex drawn and labeled (ventricles)","T wave drawn and labeled (ventricles)","QRS taller than P"],note:"شوف «ارسمها» بتبويب «فكّر مثل الدكتور» حتى تتعلّم الرسم خطوة بخطوة."},{kind:"explain",ref:"circulation",q:"Describe the circulation of blood through the heart.",ar:"اشرح مسار الدم خلال القلب.",answer:`The heart is a double pump: the right part works at lower pressure (pulmonary circulation), the left part at higher pressure (systemic circulation).
The right atrium receives deoxygenated blood from the body via the superior and inferior vena cava and from the heart via the coronary sinus. Blood passes through the tricuspid valve to the right ventricle, which pumps it via the pulmonary valve to the lungs, where it releases CO2 and picks up O2. The left atrium receives the oxygenated blood via the pulmonary veins and delivers it to the left ventricle through the mitral valve. The left ventricle pumps it through the aortic valve into the aorta, the largest artery, which distributes it to the body.`,keys:["double pump: right low pressure / left high pressure","RA receives from SVC, IVC, coronary sinus","tricuspid valve → RV → pulmonary valve → lungs","pulmonary veins → LA → mitral valve → LV","aortic valve → aorta (largest artery)"]},{kind:"compare",ref:"cardiac-cycle",q:"Compare ventricular diastole and ventricular systole.",ar:"قارن بين انبساط البطينين وانقباضهم.",answer:`| Ventricular diastole | Ventricular systole |
|---|---|
| Myocardial relaxation | Contraction |
| Ventricles are filled with blood | Blood is forced out into the arterial tree |
| Atria contract | Atria relax |

The cycle repeats about 70–75 times/minute at rest (slower during sleep).`,keys:["diastole: relaxation, filling","systole: contraction, ejection to arterial tree","atria contract in diastole / relax in systole","70–75 per minute at rest"]},{kind:"explain",ref:"conduction",q:"Explain the conduction system of the heart.",ar:"اشرح نظام التوصيل الكهربائي للقلب.",answer:`The contractions of the various parts of the heart must be carefully synchronized; this is the prime function of the electrical conduction system (the atria contract first to fill the ventricles).
1. Excitation starts in the **sinus node** (special pacemaker cells); impulses spread over the right and left atria.
2. The **AV node** is normally the only electrical connection between atria and ventricles; impulses slow down as they travel through it.
3. The **bundle of His**, the distal part of the AV junction, conducts the impulses rapidly to the bundle branches.
4. The fast-conducting **right and left bundle branches** subdivide into smaller branches.
5. The **Purkinje fibers** spread over the ventricles beneath the endocardium and bring the impulses very fast to the myocardial cells.
The whole trip takes less than 200 ms.`,keys:["function: synchronization (atria before ventricles)","sinus node: pacemaker cells","AV node: only connection, slows impulses","bundle of His: distal AV junction, rapid","bundle branches → Purkinje beneath endocardium","less than 200 ms"]},{kind:"why",ref:"conduction",q:"Why do the impulses slow down in the AV node?",ar:"علّل: النبضة تتباطأ بالـ AV node.",answer:"Because the atria should contract first and fill the ventricles before the ventricles pump the blood into the circulation. The delay in the AV node (normally the only connection between atria and ventricles) gives the atria time to complete ventricular filling, keeping the contractions synchronized.",keys:["atria contract first","to fill the ventricles before they contract","synchronization","AV node is the only connection"]},{kind:"explain",ref:"resting",q:"Explain the origin of the resting membrane potential. What is its value?",ar:"اشرح منشأ جهد الراحة وشكد قيمته.",answer:"Cardiac cells are enclosed in a semipermeable membrane with very selective ion channels. Large ions such as phosphate (PO4---), sulfate (SO4--) and protein ions cannot pass through the channels and stay inside, making the inside of the cell negative. A voltmeter between an intracellular (micropipette) and an extracellular electrode shows a potential difference called the resting membrane potential, normally about −90 mV. At rest, Na+ is highly concentrated outside, while K+ and the large negative ions are concentrated inside.",keys:["selective ion channels","large anions (phosphate, sulfate, protein) trapped inside","inside negative","measured between intracellular and extracellular electrodes","about −90 mV","Na+ outside, K+ inside"]},{kind:"explain",ref:"pump",q:"Explain the role of the Na+/K+ pump and the effect of digitalis.",ar:"اشرح دور مضخة Na/K وتأثير الـ digitalis.",answer:`A continuous leakage of the small ions decreases the resting membrane potential. The Na+/K+ pump, located in the cell membrane, maintains the negative resting potential by bringing K+ into the cell while taking Na+ out. This requires energy, so it uses ATP.
The pump can be blocked by digitalis. If the pump is inhibited, Na+ is still removed from the inside by the Na+/Ca++ exchange process. This increases the intracellular Ca++ and ameliorates (improves) the contractility of the muscle cells.`,keys:["leakage decreases resting potential","pump: K+ in, Na+ out","uses ATP","digitalis blocks the pump","Na+/Ca++ exchange removes Na+","intracellular Ca++ increases → contractility improves"]}],thinking:[{kind:"draw",ref:"ecg-device",title:"ارسم المخطط الكتلي لجهاز الـ ECG",q:"الدكتور ممكن يگول: «ارسم الجهاز». ارسم مخطط كتلي (Block diagram) لجهاز الـ ECG من جسم المريض لحد الورقة، وسمّي كل مربع.",en:"Draw a block diagram of an ECG machine.",offFile:!0,hints:["ابدأ من المحاضرة الأولى: مراحل معالجة الإشارة الأربع. الجهاز لازم يمر بيها كلها.","اسأل: شنو يلتقط الإشارة؟ شنو يكبّرها؟ شنو يشيل الضوضاء؟ شنو يحوّلها لرقمي؟ وشنو يعرضها؟","المكبّر عنده مدخلين: موجب {Noninverting} وسالب {Inverting}، مثل الفولتميتر بالمحاضرة الثالثة."],steps:["ارسم الجسم مع إلكترودين (أو أكثر) عليه. هذا الـ **Transduction**: الإلكترود يحوّل التيار الأيوني لتيار كهربائي.","سهم لـ **مكبّر فرقي** {Differential amplifier} بمدخل موجب وسالب. يكبّر الفرق بين الإلكترودين (حوالي 1 mV) لفولتات.","سهم لـ **الفلاتر**: High-pass يشيل الانجراف، Low-pass يشيل الترددات العالية، و Notch يشيل [[50 Hz]]. هذا **Analog signal conditioning**.","سهم لـ **ADC** يحوّل الإشارة لرقمية.","سهم لـ **المعالج** {Microprocessor}: فلترة رقمية، استخراج الخصائص (معدل القلب، قمم R)، ومساعدة بالقرار.","سهم لـ **العرض**: شاشة أو طابعة على **ورق مخطط**. وتحت الكل اكتب: **عزل كهربائي للمريض** {Patient isolation} لسلامته."],figure:'<svg viewBox="0 0 640 230"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="fl"/></marker></defs><g data-st="1"><ellipse cx="50" cy="110" rx="34" ry="62" class="bx"/><circle cx="40" cy="80" r="6" class="hl-f"/><circle cx="62" cy="130" r="6" class="hl-f"/><text x="50" y="196" class="tx" text-anchor="middle">Electrodes</text><text x="50" y="214" class="ta" text-anchor="middle">الإلكترودات</text></g><g data-st="2"><path d="M46 80 H110 M68 130 H110" class="ln"/><path d="M112 70 L112 150 L190 110 Z" class="bx"/><text x="122" y="88" class="tx">+</text><text x="122" y="138" class="tx">−</text><text x="150" y="182" class="tx" text-anchor="middle">Diff. amplifier</text><text x="150" y="200" class="ta" text-anchor="middle">مكبّر فرقي</text></g><g data-st="3"><path d="M190 110 H222" class="ln" marker-end="url(#ah)"/><rect x="224" y="78" width="96" height="64" rx="8" class="bx"/><text x="272" y="104" class="tx" text-anchor="middle">Filters</text><text x="272" y="124" class="sm" text-anchor="middle">HP · LP · Notch 50</text></g><g data-st="4"><path d="M320 110 H352" class="ln" marker-end="url(#ah)"/><rect x="354" y="84" width="64" height="52" rx="8" class="bx"/><text x="386" y="115" class="tx" text-anchor="middle">ADC</text></g><g data-st="5"><path d="M418 110 H450" class="ln" marker-end="url(#ah)"/><rect x="452" y="78" width="88" height="64" rx="8" class="bx"/><text x="496" y="104" class="tx" text-anchor="middle">Processor</text><text x="496" y="124" class="sm" text-anchor="middle">HR · features</text></g><g data-st="6"><path d="M540 110 H566" class="ln" marker-end="url(#ah)"/><rect x="568" y="80" width="64" height="60" rx="6" class="bx"/><path d="M574 118 h10 l4 -16 l4 26 l4 -10 h28" class="ln hl"/><text x="600" y="160" class="tx" text-anchor="middle">Display</text><rect x="112" y="16" width="420" height="26" rx="6" class="bx dash"/><text x="322" y="34" class="ta" text-anchor="middle">عزل كهربائي للمريض · Patient isolation</text></g></svg>',answer:`المخطط: **الإلكترودات** ← **مكبّر فرقي** (مدخل + ومدخل −) ← **فلاتر** (HP، LP، Notch 50 Hz) ← **ADC** ← **معالج** ← **شاشة/طابعة**.

وكل مربع يقابل مرحلة من المحاضرة الأولى: الإلكترود = Transduction، المكبّر والفلاتر = Analog signal conditioning، الـ ADC، والمعالج = Signal conditioning + Feature extraction + المساعدة بالـ Decision making.`,answerEn:"Electrodes → differential (instrumentation) amplifier → filters (high-pass, low-pass, 50 Hz notch) → ADC → microprocessor (digital filtering, heart-rate/feature extraction) → display / printer on graph paper, with patient isolation for safety."},{kind:"draw",ref:"waves",title:"ارسم دورة ECG وسمّي أجزائها",q:"ارسم دورة ECG وحدة وسمّي P و QRS و T، وأشّر على كل وحدة أي جزء من القلب يولّدها.",en:"Draw and label one ECG cycle.",hints:["الخط القاعدي أول، بعدين موجة صغيرة مدورة.","بعد خط مستوي قصير: نزلة صغيرة، صعدة عالية حادة، نزلة.","بالأخير موجة مدورة أعرض من P."],steps:["ارسم **الخط القاعدي** {Baseline} أفقي.","موجة **P** صغيرة مدورة: **الأذينين**.","خط مستوي قصير بعدها: **تأخير الـ AV node**.","مركّب **QRS**: Q نزلة صغيرة، R صعدة عالية حادة، S نزلة: **إزالة استقطاب البطينين**.","موجة **T** مدورة أعرض: **رجوع البطينين للراحة**."],figure:'<svg viewBox="0 0 600 220"><g data-st="1"><path d="M20 150 H580" class="ln mut-s"/></g><g data-st="2"><path d="M60 150 C75 150 80 122 100 122 C120 122 125 150 140 150" class="ln hl"/><text x="100" y="112" class="tx" text-anchor="middle">P</text><text x="100" y="190" class="ta" text-anchor="middle">الأذينين</text></g><g data-st="3"><path d="M140 150 H200" class="ln hl"/><text x="170" y="172" class="sm" text-anchor="middle">AV delay</text></g><g data-st="4"><path d="M200 150 L210 166 L226 30 L242 186 L254 150" class="ln hl"/><text x="200" y="182" class="tx" text-anchor="middle">Q</text><text x="226" y="22" class="tx" text-anchor="middle">R</text><text x="246" y="204" class="tx" text-anchor="middle">S</text><text x="300" y="60" class="ta" text-anchor="middle">QRS: البطينين</text></g><g data-st="5"><path d="M254 150 H320 C345 150 352 100 385 100 C418 100 425 150 450 150 H580" class="ln hl"/><text x="385" y="90" class="tx" text-anchor="middle">T</text><text x="385" y="190" class="ta" text-anchor="middle">البطينين يرجعون للراحة</text></g></svg>',answer:"**P** = الأذينين، **QRS** = إزالة استقطاب البطينين (أكبر موجة لأن كتلة البطينين أكبر)، **T** = إعادة استقطاب البطينين. والخط المستوي بين P و QRS = تأخير الـ AV node.",answerEn:"P wave: atrial electrical activity; QRS complex and T wave: ventricular electrical activity (QRS = ventricular depolarization, T = ventricular repolarization)."},{kind:"draw",ref:"conduction",title:"ارسم نظام التوصيل كمخطط انسيابي",q:"ارسم المخطط الانسيابي لنظام التوصيل (مثل جوة يمين الشريحة 15) من العقدة الجيبية لحد البطينين.",en:"Draw the conduction pathway as a flowchart.",hints:["خمس محطات رئيسية بالترتيب.","بعد حزمة هس الطريق ينقسم لاثنين.","الفرع الأيسر ينقسم مرة ثانية لحزيمتين."],steps:["Sinus node ← Atria","← AV node ← Bundle of His","ينقسم: Right BB و Left BB","Left BB ينقسم: Left anterior fascicle و Left posterior fascicle","كل فرع ← Purkinje fibers ← البطين (Right ventricle / Left ventricle)"],answer:"Sinus node → Atria → AV node → Bundle of His → (Right BB → Purkinje → Right ventricle) و (Left BB → anterior / posterior fascicles → Purkinje → Left ventricle). كل الرحلة < 200 ms.",answerEn:"Sinus node → atria → AV node → bundle of His → right bundle branch → Purkinje fibers → right ventricle; left bundle branch → left anterior and left posterior fascicles → Purkinje fibers → left ventricle."},{kind:"fault",ref:"conduction",sim:"conduction",title:"عطل بالعقدة الجيبية",q:"لو العقدة الجيبية {Sinus node} بطّلت تشتغل نهائياً، القلب يتوقف؟ شنو يصير بالـ ECG؟",en:"What happens if the sinus node fails?",hints:["هل العقدة الجيبية هي الوحيدة اللي عدها خلايا تولّد نبضات؟","بالمحاضرة الثالثة: كل محطة بنظام التوصيل عدها سرعة ذاتية.","شنو يصير بموجة P إذا الأذينين ما تفعّلوا من الـ SA؟"],answer:"القلب **ما يتوقف**. الـ **AV junction** (مع حزمة هس) تصير **ناظمة احتياطية** {Escape pacemaker} بسرعتها الذاتية **40–60/min**، فالقلب يصير **أبطأ**. بالـ ECG: **موجة P تختفي** (الأذينين ما يتفعّلون من الـ SA)، و **QRS يبقى طبيعي الشكل** لأن النبضة بعدها تنزل بنفس الطريق (His ← الفروع ← Purkinje). جرّبها بالمحاكاة: «العقدة الجيبية عاطلة».",answerEn:"The heart does not stop: the AV junction (including the His bundle) takes over as an escape pacemaker at its intrinsic rate of 40–60/min. The ECG shows no P waves, a normal-shaped QRS, and a slower rate."},{kind:"fault",ref:"conduction",sim:"conduction",title:"انقطاع كامل بالـ AV node",q:"لو صار عطل بالـ AV node والنبضة ما تعبر منه أبداً، شنو يصير للأذينين وللبطينين؟ وشلون يبيّن الـ ECG؟",en:"What happens if the AV node stops conducting completely?",hints:["تذكّر: الـ AV node هو **الاتصال الوحيد** بين الأذينين والبطينين.","الأذينين بعدهم يستلمون من العقدة الجيبية؟","البطينين منو ينظّمهم؟ شوف هرم الناظمات."],answer:"**الأذينين** يبقون يشتغلون طبيعي تحت العقدة الجيبية، فنشوف **موجات P منتظمة** (≈ 75/min). **البطينين** ما توصلهم النبضة أبداً (لأن الـ AV node هو الاتصال الوحيد)، فتشتغل **ناظمة احتياطية تحت مكان العطل** بسرعة أبطأ (حزمة هس 40–60، أو أوطأ 20–40). النتيجة: **P و QRS كل وحدة بسرعتها وبدون علاقة بينهم**، والقلب يضخ أبطأ وبتزامن خربان.",answerEn:"The atria keep beating under the sinus node (regular P waves), but impulses no longer reach the ventricles because the AV node is the only connection. A slower escape pacemaker below the block drives the ventricles, so P waves and QRS complexes become dissociated and the ventricular rate is slow."},{kind:"whatif",ref:"conduction",title:"لو ماكو تأخير بالـ AV node",q:"لو الـ AV node صار ينقل النبضة بنفس سرعة حزمة هس (بدون تأخير)، شنو المشكلة؟",en:"What if there were no AV-nodal delay?",hints:["ليش أصلاً التأخير موجود؟","شنو لازم يكمّلون الأذينين قبل لا البطينين ينقبضون؟"],answer:"التأخير موجود حتى **الأذينين يكمّلون ملء البطينين** قبل انقباضهم. بدونه الأذينين والبطينين ينقبضون **تقريباً سوا**، فالبطينين ينقبضون **وهم مو مليانين كامل** والدم المضخوخ يقل. بالـ ECG الخط المستوي بعد P يختفي تقريباً.",answerEn:"Without the delay the ventricles would contract almost together with the atria, before ventricular filling is complete, reducing the pumped volume; synchronization would be lost."},{kind:"deduce",ref:"circulation",title:"ليش جدار البطين الأيسر أسمك؟",q:"المحاضرة ما تگولها صريحة، بس من المعلومات اللي بيها: ليش جدار البطين الأيسر أسمك من الأيمن؟",en:"Why is the left ventricular wall thicker?",hints:["قارن الضغط بالجهتين.","وين يدفع كل بطين الدم؟"],answer:"لأن البطين الأيسر يشتغل **بضغط أعلى** {Higher pressure} ويدفع الدم لكل الجسم (الدورة الجهازية)، بينما الأيمن يدفع بس للرئتين (ضغط واطي). العضلة اللي تشتغل أكثر تكون أسمك. ومن هنا نفهم ليش الـ ECG «يشوف» سماكة العضلة (المعلومة 3 بالشريحة 7): عضلة أسمك = جهد كهربائي أكبر.",answerEn:"Because the left heart works at a higher pressure, pumping blood through the whole systemic circulation, while the right heart pumps only to the lungs at lower pressure."},{kind:"whatif",ref:"circulation",title:"صمام تاجي ما يتسكّر",q:"لو الصمام التاجي {Mitral valve} صار يسرّب، وين يروح قسم من الدم وقت انقباض البطين الأيسر؟",en:"What happens if the mitral valve leaks?",hints:["الصمام التاجي بين أي حجرتين؟","وقت الانقباض، البطين الأيسر يدفع الدم بكل اتجاه مفتوح."],answer:"الصمام التاجي بين **LA و LV**. لو يسرّب، البطين الأيسر لما ينقبض يدفع قسم من الدم **لورا للأذين الأيسر** بدل ما يروح كله للأبهر، فالدم الواصل للجسم يقل، والأذين الأيسر يتحمّل ضغط وحجم زايد (ومع الوقت ممكن يتوسّع، وهذا يبيّن بالـ ECG كتوسّع تجاويف: المعلومة 3 بالشريحة 7).",answerEn:"Part of the blood would flow backward from the left ventricle into the left atrium during systole, reducing forward flow to the aorta and overloading the left atrium."},{kind:"fault",ref:"pump",sim:"ion-pump",title:"انقطاع الـ ATP",q:"لو خلايا القلب ما وصلها دم كافي (Ischemia) وخلص الـ ATP، شنو يصير بجهد الراحة؟ اربط بين الشريحة 7 والشريحة 18.",en:"What happens to the resting potential if ATP runs out?",hints:["منو يستهلك ATP بالخلية حسب المحاضرة؟","شنو يسوي التسرّب إذا ماكو شي يصلّحه؟"],answer:"مضخة [[Na+/K+]] **تحتاج ATP**. إذا خلص، **المضخة تتوقف**، والتسرّب المستمر (Na يدخل و K يطلع) **يقلّل جهد الراحة** فيصير أقل سالبية من [[–90 mV]]. الخلية تصير «مرتبكة» كهربائياً، وهذا يبيّن بالـ ECG كإصابة إقفار {Ischemia}: المعلومة 6 بالشريحة 7.",answerEn:"The Na+/K+ pump needs ATP; without it the pump stops, the continuous ion leakage is no longer corrected and the resting membrane potential becomes less negative, disturbing the electrical activity (ischemic changes on the ECG)."},{kind:"deduce",ref:"resting",title:"ليش K⁺ يطلع و Na⁺ يدخل؟",q:"بدون ما تحفظ الأسهم بالشريحة 19: لو انفتحت القنوات، ليش K⁺ يطلع بينما Na⁺ و Ca⁺⁺ و Cl⁻ تدخل؟",en:"Deduce the direction of ion movement.",hints:["شوف جدول التراكيز.","الأيون يتحرك من المكان الأعلى تركيز للأوطأ."],answer:"الأيون يتحرك من **التركيز العالي للواطي**. [[K+]]: جوّه 150 وبرّه 4 ← **يطلع**. [[Na+]]: برّه 145 وجوّه 10 ← **يدخل**. [[Ca++]]: برّه 1.8 وجوّه [[10^-4]] ← **يدخل**. [[Cl-]]: برّه 120 وجوّه 20 ← **يدخل**. يعني ما تحتاج تحفظ الأسهم، الجدول يكفي.",answerEn:"Ions move down their concentration gradients: K+ is higher inside (150 vs 4 mM) so it flows out; Na+, Ca++ and Cl- are higher outside so they flow in."},{kind:"discover",ref:"conduction",sim:"conduction",title:"اكتشف بالمحاكاة: وين ينعمل الخط المستوي؟",q:"شغّل محاكاة نظام التوصيل بالحركة البطيئة. وقّفها لحظة ما يكون الـ ECG رسم خط مستوي بين P و QRS. وين النبضة هسه بالقلب؟ وليش ما يطلع جهد؟",en:"Find where the impulse is during the flat segment after P.",hints:["راقب أي نقطة حمرة بالرسمة وقت الخط المستوي.","كم خلية تتفعّل بالـ AV node مقارنة بالأذينين أو البطينين؟"],answer:"النبضة تكون **داخل الـ AV node** (وبعدها His والفروع). هذه الأجزاء **صغيرة جداً** بالكتلة، فالجهد اللي تولّده **أصغر من إن الإلكترود على الجلد يشوفه**، فيطلع خط مستوي. يعني «الخط المستوي» مو معناه ماكو نشاط، معناه النشاط صغير ومخفي.",answerEn:"During the flat segment the impulse is travelling through the AV node (and His bundle). These structures are tiny, so their electrical activity is too small to be seen from the body surface."}],diagrams:[]});
