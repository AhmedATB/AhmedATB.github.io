/*! © Ahmed Qais Hamza. All rights reserved. */ST.lecture({id:"lec01",num:1,title:"الإشارات الحيوية",titleEn:"Biomedical Signals",date:"2020-12-07",slides:0,media:[],summary:"شنو يعني إشارة، أنواع الإشارات، الضوضاء ومصادرها، وليش وشلون نعالج الإشارة الحيوية بأربع مراحل.",goals:["تعرّف الإشارة {Signal} وتعطي أمثلة عليها، وتعرف إنها دائماً ناتج جهاز استشعار.","تميّز بين الـ [[ECG]] والـ [[EMG]] والـ [[EEG]]: مصدر كل وحدة ووين تنحط إلكتروداتها.","تفرّق بين الإشارة الحتمية والعشوائية والفوضوية، وتعرف ليش الـ [[ECG]] فوضوي والـ [[EEG]] عشوائي.","تعرّف الضوضاء وأنواعها ومصادرها الثلاثة، وتفهم ليش الـ [[ECG]] يصير ضوضاء بتسجيل الـ [[EMG]].","ترسم مخطط مراحل معالجة الإشارة الأربع، وتشرح خطوات اكتساب البيانات الثلاث."],sections:[{id:"signal",title:"شنو يعني إشارة؟",en:"What is a signal?",slides:[],body:`
قبل ما نحچي عن القلب والأجهزة، لازم نفهم الكلمة اللي راح تتكرر بكل المادة: **الإشارة** {Signal}.

**التعريف ببساطة:** الإشارة هي طريقة نمثّل بيها **معلومة** على شكل **قيمة وحدة** تتغيّر حسب **متغيّر مستقل** {Independent variable}، وأشهر متغيّر مستقل هو **الزمن** {Time}.

يعني إذا رسمت الإشارة: المحور الأفقي هو الزمن، والمحور العمودي هو قيمة الإشارة، ولكل لحظة زمنية **قيمة وحدة بس**. هذا معنى {Single-valued}.

:::tip
الإشارة = معلومة تتغيّر مع الزمن. **التغيّر نفسه** هو اللي يحمل المعلومة. إشارة ثابتة ما تتغيّر ما تخبرك أي شي جديد.
:::

القيم ممكن تكون **حقيقية** {Real} مثل الفولتية، أو **مركّبة** {Complex} وهي أعداد مركبة تنستخدم بالتحليل الترددي.

## أمثلة من الحياة (الشكل 1)
المحاضرة تعطي ثلاث أمثلة، وبكل مثال أكو **جهاز استشعار** {Sensing device} يطلّع الإشارة:

| المثال | جهاز الاستشعار | شنو الإشارة؟ |
|---|---|---|
| إذاعة الراديو المفضلة عندك | الهوائي {Antenna} | التيار الكهربائي اللي يتولّد بسلك الهوائي بسبب المجال الكهرومغناطيسي |
| الضغط الجوي | البارومتر {Barometer} | قراءة الضغط كل ساعة {Hourly readings} |
| طنين البعوضة | الأذن {Ear} | صوت الطنين {Hum} |


الفكرة المشتركة: **بكل حالة الإشارة هي ناتج {Output} جهاز استشعار، والتغيّرات الزمنية {Temporal variations} بالإشارة هي اللي تنقل المعلومة.**

:::analogy
فكّر بنبضك: إذا أحد گلك «القلب ينبض» ما استفدت شي. لكن إذا شفت **شلون** تتغيّر الكهرباء لحظة بلحظة، تعرف السرعة والانتظام والقوة. هذا التغيّر مع الزمن هو الإشارة.
:::

:::link
بالمحاضرة الثالثة راح تشوف إن جهاز الـ [[ECG]] هو بالضبط «جهاز استشعار»: إلكترودات وفولتميتر يحوّلون نشاط القلب لإشارة. @lec03:recording
:::

:::exam
**Signal:** a single-valued representation of information as a function of an independent variable (e.g., time). The information may have real or complex values. A signal is the output of a sensing device, and its temporal variations convey information.
:::

`},{id:"sources",title:"مصادر الإشارات الحيوية: ECG و EMG و EEG",en:"Some typical sources of biomedical signals",slides:[],body:`
الإشارات الحيوية {Biomedical signals} هي إشارات مصدرها **جسم الإنسان**. مصادرها «لا نهائية» تقريباً (ضغط الدم، الحرارة، التنفس، الصوت…)، لكن المحاضرة تركّز على **أكبر عائلة منها: الإشارات الكهربائية** {Electrical in nature}.

أكو ثلاث إشارات كهربائية لازم تحفظها، وكل وحدة تنعرف من **مكان الإلكترودات** {Electrodes}:

| الإشارة | الاسم الكامل | المصدر | وين نحط الإلكترودات؟ |
|---|---|---|---|
| [[ECG]] أو [[EKG]] | {Electrocardiogram} تخطيط القلب الكهربائي | القلب | على **الصدر** {Chest} |
| [[EMG]] | {Electromyogram} تخطيط العضلات الكهربائي | العضلة | **داخل، على، أو قرب** العضلة {in, on, or near a muscle} |
| [[EEG]] | {Electroencephalogram} تخطيط الدماغ الكهربائي | الدماغ | على **فروة الرأس** {Scalp} |


## شلون تميّز الإشارات الثلاث من شكلها؟
- **الـ [[ECG]]:** نمط **متكرر ومنتظم**؛ نفس الشكل يرجع كل نبضة. القمة العالية الحادة هي موجة R.
- **الـ [[EMG]]:** هادئ تقريباً وقت الراحة {Baseline}، ويصير **انفجار من التذبذبات** لمّا تشتغل العضلة {Muscle activation}.
- **الـ [[EEG]]:** يبيّن **عشوائي** ومستمر بدون نمط واضح.

:::tip حفظ سريع للأسماء
الجزء الوسطي من الكلمة يدلّك على المصدر: **Cardio** = قلب، **Myo** = عضلة، **Encephalo** = دماغ. و **gram** = تسجيل أو رسم.
:::

:::extra
حرف K بـ [[EKG]] جاي من الكلمة الألمانية Elektrokardiogramm. الاسمين صحيحين ونفس الشي.
:::

:::link
الـ [[ECG]] هو موضوع المحاضرتين 2 و 3 بالكامل: @lec02:ecg-device
:::

:::exam
A large class of biomedical signals is electrical in nature: the **ECG** (recorded by placing electrodes on the chest), the **EMG** (electrodes in, on, or near a muscle) and the **EEG** (brain electrical activity recorded from electrodes on the scalp).
:::
`},{id:"types",title:"أنواع الإشارات: حتمية، عشوائية، فوضوية",en:"Types of signals: deterministic, stochastic and chaotic",slides:[],body:`
لمّا تشوف أي إشارة، اسأل سؤال واحد: **أگدر أتنبأ بمستقبلها إذا أعرف ماضيها؟** جواب هذا السؤال يقسم الإشارات لثلاث أنواع.

:::warn فخ بالشريحة نفسها
الشريحة تگول «We shall recognize **four** classes» بس تعدّد **ثلاثة** فقط. بالامتحان اكتب الثلاثة المذكورة. (المصدر الأصلي يذكر نوع رابع اسمه {Fractal}، بس مو مطلوب.)
:::

## 1) الإشارة الحتمية {Deterministic signal}
إشارة **تگدر تتنبأ بقيمها المستقبلية بالضبط وبثقة كاملة** {exactly with absolute confidence} إذا عندك معلومات كافية عن ماضيها.
أمثلة المحاضرة: النبضة {Impulse}، الدرجة {Step}، والدوال الأسية {Exponential functions}.

## 2) الإشارة العشوائية {Stochastic signal}
إشارة **مستحيل** تتنبأ بقيمتها المستقبلية بالضبط **حتى لو تعرف تاريخها كله**، لأن بيها جزء عشوائي. لهذا يسمونها أيضاً {Random signal}.
مثال المحاضرة: **إشارة الـ [[EEG]]**.

## 3) الإشارة الفوضوية {Chaotic signal}
هنا النقطة الذكية: الإشارة الفوضوية **حتمية بطبيعتها** (عدها قانون يحكمها، ما بيها عشوائية) **لكن ما نگدر نتنبأ بيها بالضبط** بالمستقبل. ولأنها ما تنتنبأ، شكلها يشبه العشوائية.
مثال المحاضرة: **إشارة الـ [[ECG]]**.

:::tip الجملة الذهبية
{random signals are not chaotic and chaotic signals are not random}
يعني: الفوضوية = حتمية بس ما تنتنبأ. العشوائية = بيها عشوائية حقيقية.
:::

:::analogy
- **حتمية:** ساعة الحائط؛ تعرف وين يكون العقرب بعد ساعة بالضبط.
- **عشوائية:** رمي الزار؛ حتى لو سجّلت ألف رمية، الرمية الجاية ما تنعرف.
- **فوضوية:** الطقس؛ بيه قوانين فيزياء واضحة، بس أي فرق صغير بالبداية يكبر ويخلي التنبؤ بعد أسبوعين مستحيل.
:::

| النوع | يحكمه قانون؟ | نتنبأ بيه بالضبط؟ | مثال المحاضرة |
|---|---|---|---|
| حتمية {Deterministic} | نعم | نعم | Impulse, Step, Exponential |
| عشوائية {Stochastic} | لا، بيها عشوائية | لا | EEG |
| فوضوية {Chaotic} | نعم، حتمية | لا | ECG |

!sim signal-types

:::why ليش الـ ECG فوضوي مو حتمي؟
لأن القلب ما يدگ بنفس الإيقاع بالضبط كل مرة؛ الفترة بين نبضة ونبضة تتغيّر شوية مع التنفس والحالة العصبية. بالمحاضرة الثالثة راح تعرف إن **الجهاز العصبي اللاإرادي** يغيّر ميل المرحلة الرابعة بخلايا الناظمة، فيغيّر سرعة القلب باستمرار: @lec03:pacemaker
:::

:::exam
- **Deterministic signal:** its future values can be predicted exactly, with absolute confidence, if enough information about its past is available (e.g., impulses, steps and exponential functions).
- **Stochastic (random) signal:** it is impossible to predict an exact future value even if its entire past history is known (e.g., the EEG).
- **Chaotic signal:** a deterministic signal that cannot be predicted exactly in the future; it looks random, but random signals are not chaotic and chaotic signals are not random (e.g., the ECG).
:::
`},{id:"noise",title:"شنو هي الضوضاء؟ وأنواعها",en:"What is noise? Types of noise",slides:[],body:`
## التعريف
الضوضاء {Noise} بمعالجة الإشارات هي اسم عام لأي **تعديل غير مرغوب** {Unwanted modification} (وغالباً **غير معروف**) يصير على الإشارة خلال:

1. الالتقاط {Capture}
2. الخزن {Storage}
3. النقل {Transmission}
4. المعالجة {Processing}
5. التحويل {Conversion}

وأحياناً الكلمة تنستخدم بمعنى ثاني: **إشارات عشوائية ما تحمل أي معلومة مفيدة**.

:::tip
ليش نهتم بالضوضاء؟ لأن **طريقة المعالجة تنختار** حتى **تقوّي الإشارة المطلوبة** {enhance the desired signal} و**تقلّل المكونات غير المرغوبة** {reduce undesired components}.
:::

:::warn نقطة دقيقة من الشريحة 8
مو شرط تگدر **تشوف** الضوضاء بعينك قبل المعالجة. المهم تعرف **خصائص الضوضاء** {Properties of the noise}، لأن هذه الخصائص هي اللي تحدد **إعدادات المعالجة** {Signal processing parameters} اللي تقللها.
:::

## أنواع الضوضاء (الشريحة 9)
الضوضاء تتصنّف بطريقتين: حسب **خصائصها الإحصائية**، ويسمونها «لون» الضوضاء {Color of the noise}، وحسب **شلون تغيّر الإشارة**:

- **ضوضاء مضافة** {Additive noise}: تنجمع على الإشارة (إشارة + ضوضاء). ومنها:
  - ضوضاء قانون القدرة {Power-law noise}: البيضاء {White noise} ومنها {Additive white Gaussian noise}، الوردية {Pink noise} وهي نفسها {Flicker noise} وطيفها [[1/f]]، البنّية {Brown noise} وطيفها [[1/f²]]، والسوداء {Black noise}.
  - الغاوسية {Gaussian noise}، والغاوسية الملوّثة {Contaminated Gaussian noise} اللي توزيعها خليط من توزيعات غاوسية، وضوضاء كوشي {Cauchy noise}.
- **ضوضاء مضروبة** {Multiplicative noise}: تضرب الإشارة أو تعدّلها {Modulates} بدل ما تنجمع عليها.
- **خطأ التكميم** {Quantization error}: بسبب التحويل من قيم مستمرة لقيم منفصلة (يصير داخل الـ [[ADC]]).
- **ضوضاء بواسون** {Poisson noise}: بالإشارات اللي هي معدّل أحداث منفصلة، ومنها ضوضاء الطلقات {Shot noise} مثل تفريغ الكهرباء الساكنة.
- **ضوضاء عابرة** {Transient noise}: نبضة قصيرة وراها تذبذبات تخفت.
- **ضوضاء الانفجار** {Burst noise}: قوية بس بفترات قصيرة.
- **ضوضاء الطور** {Phase noise}: إزاحات زمنية عشوائية بالإشارة.


:::warn خطأ مطبعي بالشريحة
مكتوب «Additive noise, gets added to the **unintended** signal» والمقصود **intended**؛ يعني تنضاف على الإشارة **المقصودة**.
:::

## أهم نوعين: البيضاء والغاوسية (الشريحة 10)
- **الضوضاء البيضاء** {White noise}: **شدتها متساوية بكل الترددات**، يعني **كثافة طيف القدرة ثابتة** {Constant power spectral density}. سمّوها «بيضاء» تشبيهاً بالضوء الأبيض اللي بيه كل الألوان (كل الترددات) بنفس القوة.
- **الضوضاء الغاوسية** {Gaussian noise}: قيمها **بالزمن** تتوزّع **توزيع طبيعي** {Normal distribution} (شكل الجرس) **ومتوسطها صفر** {average value of zero}.

:::warn فخ كلاسيكي
الأبيض والغاوسي **مو نفس الشي**:
- «أبيض» يوصف **الترددات**: الطيف مسطّح.
- «غاوسي» يوصف **توزيع القيم**: شكل الجرس.
ممكن ضوضاء تكون الاثنين سوا، وهذا اسمه {Additive white Gaussian noise} أو [[AWGN]].
:::


!sim noise-colors

## سؤال امتحان: «ارسم توزيع الضوضاء البيضاء»
هذا السؤال بيه فخ. البيضاء **تعريفها كله عن الترددات**، فالمقصود بتوزيعها هو **شلون تتوزّع قدرتها على الترددات**، يعني **كثافة طيف القدرة** {Power spectral density}:

1. **الرسمة الأساسية:** محور أفقي **Frequency (f)** ومحور عمودي **PSD أو Power**، وخط **أفقي مستوي**. اكتب جنبه: constant, equal intensity at all frequencies.
2. **تكمّل الجواب:** رسمة صغيرة للإشارة بالزمن: تذبذب عشوائي حول الصفر.
3. **الجرس لا ترسمه وحده أبداً.** الجرس هو توزيع **قيم** الضوضاء **الغاوسية**. إذا تريد تضيفه اكتب فوقه: «if it is Gaussian (AWGN)».

:::warn ليش الجرس وحده جواب ناقص؟
لأن الضوضاء البيضاء ممكن قيمها تكون غاوسية (جرس) أو منتظمة (مستطيل) أو غيرها، وتبقى «بيضاء» بشرط واحد: **الطيف مسطّح**. فالشي الوحيد المضمون بكل ضوضاء بيضاء هو الخط المستوي بالطيف. شوف «البيضاء المنتظمة» بالمحاكاة اللي فوق: هستوغرامها مستطيل وطيفها مسطّح.
:::

!sim white-noise-exam

:::exam
- **Noise:** a general term for unwanted (and, in general, unknown) modifications that a signal may suffer during capture, storage, transmission, processing, or conversion.
- **White noise:** has equal intensity at different frequencies, giving it a constant power spectral density.
- **Gaussian noise:** has a normal distribution in the time domain with an average time-domain value of zero.
:::
`},{id:"noise-sources",title:"مصادر الضوضاء، والـ ECG كضوضاء",en:"Sources of noise",slides:[],body:`
الضوضاء تجي من ثلاث مصادر، والفرق المهم بينهم: **هل نگدر نتخلّص منها؟**

| المصدر | شنو هو؟ | أمثلة | نگدر نتخلّص منها؟ |
|---|---|---|---|
| خارجية {External sources} | ارتباط {Coupling} غير مقصود مع أجزاء ثانية من العالم الفيزيائي | التداخل {Interference}، ضوضاء مصدر التغذية {Supply noise} | **نعم، تقريباً بالكامل** بالتصميم الدقيق {careful design} |
| داخلية {Intrinsic noise} | أحداث مجهرية غير متوقّعة تصير **داخل** القطع الإلكترونية نفسها | الضوضاء الحرارية {Thermal noise}، ضوضاء الوميض {Flicker noise} | **نقللها بس ما نلغيها أبداً** {reduced, but never eliminated} |
| إشارات غير مرغوبة {Unwanted signals} | إشارة حيوية حقيقية بس مو اللي نريدها | ظهور [[ECG]] وإحنا نسجّل [[EMG]] | نفصلها بالمعالجة |

:::tip الفرق اللي ينسأل
**الخارجية تنحذف تقريباً بالتصميم، والداخلية تنقل بس ما تنحذف.** ليش؟ لأن الداخلية جاية من حركة الإلكترونات العشوائية داخل المقاومات والترانزستورات نفسها، فطول ما الجهاز شغّال هي موجودة.
:::

## المثال المهم: الـ ECG كضوضاء (الشكل 3)
نسجّل [[EMG]] من عضلة بين الأضلاع {Intercostal muscle} بالصدر. المشكلة: القلب قريب، فإشارة الـ [[ECG]] **دائماً تظهر** {Invariably present} داخل التسجيل.

شلون عرفنا إن الـ [[ECG]] مو جزء من الـ [[EMG]]؟ من ثلاث أدلة:
1. **شكل الموجة** {Shape of the waveform}: نبضات حادة تختلف عن تذبذبات العضلة.
2. **توقيتها المنتظم** {Regular timing} اللي **ما يتزامن مع تقلّص العضلة** {Asynchronous with muscle contraction}.
3. **سعتها** {Amplitude}.

لهذا **بهذه الحالة الـ ECG يعتبر ضوضاء**.


:::tip الدرس الكبير
**الضوضاء مو نوع إشارة، الضوضاء دور.** نفس الـ [[ECG]] اللي هو كنز بالمحاضرة 2، يصير ضوضاء إذا كان هدفك تسجيل العضلة. الضوضاء = أي شي ما تريده بالتسجيل.
:::

!sim ecg-noise-lab

:::extra
بالعراق الكهرباء الوطنية [[50 Hz]]، فأشهر ضوضاء خارجية بأجهزة الـ [[ECG]] هي همهمة الخمسين هيرتز {Power-line interference}، وتنعالج بالتأريض الجيد والكيبلات المحمية وفلتر يقطع هذا التردد.
:::

:::exam
Sources of noise: (1) **External sources** — unintended coupling with other parts of the physical world; can be virtually eliminated by careful design (e.g., interference and supply noise). (2) **Intrinsic noise** — unpredictable microscopic events in the devices of the circuit; can be reduced but never eliminated (e.g., thermal noise and flicker noise). (3) **Unwanted signals** — e.g., the ECG present when we record the EMG; it is recognized by its waveform shape, its regular timing (asynchronous with muscle contraction) and its amplitude.
:::
`},{id:"why-process",title:"ليش «نعالج» الإشارات؟",en:"Why signals are processed",slides:[],body:`
**معالجة الإشارة** {Signal processing} = **التلاعب بالإشارة** {Manipulation of a signal} لواحد من ثلاث أغراض:
1. **نستخرج معلومة من الإشارة** {extracting information from the signal}.
2. **نستخرج معلومة عن العلاقة بين إشارتين أو أكثر** (مثلاً [[ECG]] مع ضغط الدم).
3. **ننتج تمثيل بديل للإشارة** {Alternative representation} (مثلاً نحوّلها من الزمن للتردد).

## الدوافع الثلاثة (ليش نعالج؟)
1. **نشيل المكونات غير المرغوبة** {Remove unwanted signal components} اللي تخرّب الإشارة اللي تهمنا (الضوضاء).
2. **نستخرج المعلومة** بأن نعرضها بشكل **أوضح أو أفيد** {more obvious or more useful form}.
3. **نتنبأ بالقيم المستقبلية** {Predict future values} حتى نتوقّع سلوك المصدر.

:::analogy
تسجيل صوتي لمحاضرة بقاعة بيها مكيّفة عالية:
1. تشيل صوت المكيّفة: إزالة الضوضاء.
2. تحوّل الكلام لنص مكتوب: تمثيل أوضح.
3. تتوقّع شنو راح يگول الدكتور بعدين من سياق الكلام: تنبؤ.
:::

:::link
الدافع الثالث (التنبؤ) يرجعنا لأنواع الإشارات: الحتمية تنتنبأ بسهولة، والعشوائية والفوضوية لا. @lec01:types
:::

:::exam
Signal processing is the manipulation of a signal for the purpose of extracting information from the signal, extracting information about the relationships of two (or more) signals, or producing an alternative representation of the signal. Motivations: (1) to remove unwanted signal components corrupting the signal of interest; (2) to extract information by rendering it in a more obvious or more useful form; (3) to predict future values of the signal to anticipate the behavior of its source.
:::
`},{id:"stages",title:"مراحل معالجة الإشارة الحيوية الأربع",en:"Stages in biomedical signal processing",slides:[],body:`
بأي تطبيق طبي، المعالجة تمرّ **بأربع مراحل بالترتيب** (الشكل 4):

:::steps
1. **اكتساب البيانات** {Data acquisition}: نلتقط الإشارة ونحوّلها لأرقام بالكمبيوتر.
2. **تهيئة الإشارة** {Signal conditioning}: ننظّفها من الضوضاء.
3. **استخراج الخصائص** {Feature extraction}: نقيس أرقام قليلة تلخّص المعلومة.
4. **اتخاذ القرار** {Decision making}، واسمها بالشكل {Hypothesis testing}: نجاوب على سؤال طبي.
:::


:::warn
بالشكل، المربع الرابع مكتوب عليه **HYPOTHESIS TESTING** مو Decision making. الاثنين نفس المرحلة: «اتخاذ القرار، المعروف أيضاً باختبار الفرضية» {a.k.a.}.
:::

:::analogy
مثل الطبيب بالعيادة: **يسمع** بالسماعة (اكتساب) ← **يتجاهل** أصوات الغرفة (تهيئة) ← **يعدّ** النبضات ويلاحظ الإيقاع (خصائص) ← **يقرّر**: طبيعي أو يحتاج فحص (قرار).
:::

جرّب المراحل الأربع بنفسك على إشارة [[ECG]] صناعية:

!sim pipeline

واختبر نفسك على الشكل نفسه:

`},{id:"acquisition",title:"المرحلة 1: اكتساب البيانات",en:"Stage 1: Data acquisition",slides:[],body:`
**الهدف:** نلتقط الإشارة ونرمّزها {Encode} بشكل يناسب المعالجة بالكمبيوتر، **بأقل فقدان للمعلومات** {minimum loss of information}.

وتتكوّن من **ثلاث خطوات**:

:::steps
1. **التحويل** {Transduction}: تحويل الطاقة من شكل لشكل ثاني {conversion from one form of energy to another}. **الطاقة الوحيدة اللي تنرمّز بالكمبيوتر هي الكهربائية**، فلازم نحوّل أي إشارة لـ **فولتية تناظرية** {Analog voltage} شكل موجتها، بالحالة المثالية، **نفس شكل الإشارة الأصلية**. مثال المحاضرة: **المايكروفون** يحوّل الإشارة الصوتية {Acoustic signal} لكهربائية.
2. **تهيئة الإشارة التناظرية** {Analog signal conditioning}: عادةً **تكبير** {Amplifying} و**ترشيح** {Filtering} للإشارة التناظرية اللي قسناها بالـ {Transducer}.
3. **المحوّل التناظري الرقمي** {Analog-to-digital converter} أو [[ADC]]: جهاز يحوّل الإشارة **المستمرة بالزمن** {Continuous-time signal} لإشارة **رقمية** {Digital signal} تنحفظ بالكمبيوتر.
:::

:::tip
الجهاز اللي يسوّي الـ {Transduction} اسمه **محوّل الطاقة** {Transducer}. أمثلة: المايكروفون (صوت ← كهرباء)، المحرار الإلكتروني (حرارة ← كهرباء)، وإلكترود الـ [[ECG]] (تيار أيوني بالجسم ← تيار إلكتروني بالسلك).
:::

:::warn لا تخلط بينهم
**Analog signal conditioning** (خطوة داخل المرحلة 1، قبل الـ [[ADC]]، على الإشارة التناظرية) يختلف عن **Signal conditioning** (المرحلة 2 كاملة، غالباً بعد الـ [[ADC]]). الاسم متشابه والمكان مختلف.
:::

:::link
الإلكترود والفولتميتر بالمحاضرة الثالثة هم الـ {Transduction} بجهاز الـ [[ECG]]، والمدخل الموجب والسالب للجهاز هو مدخل المكبّر: @lec03:recording
:::

:::extra
الـ [[ADC]] يسوّي شغلتين: **أخذ العينات** {Sampling} (يقيس كل فترة زمنية ثابتة) و**التكميم** {Quantization} (يقرّب القيمة لأقرب مستوى متاح). هذا التقريب هو مصدر خطأ التكميم اللي بقائمة الضوضاء. جرّب تقلّل عدد البتات بمحاكاة المراحل وشوف شلون تتدرّج الإشارة.
:::

:::exam
Data acquisition aims to capture a signal and encode it in a form suitable for computer processing with minimum loss of information. It consists of: (1) **Transduction** — the conversion from one form of energy to another; only electrical energy can be encoded into a computer, so signals are converted to analog voltages whose waveforms are ideally the same as the original signals (e.g., a microphone transduces an acoustic signal). (2) **Analog signal conditioning** — amplifying and filtering the analog signal. (3) **Analog-to-digital converter** — transforms the continuous-time signal into a digital signal that can be represented in a computer.
:::
`},{id:"conditioning",title:"المرحلة 2: تهيئة الإشارة",en:"Stage 2: Signal conditioning",slides:[],body:`
**الهدف:** نحذف أو نقلّل المكونات الدخيلة {Extraneous components} مثل الضوضاء من الإشارة.

**الأداة:** غالباً **فلاتر خطية** {Linear filters}، وأحياناً معها **عمليات غير خطية** {Nonlinear operators}.

:::analogy
الفلتر مثل المصفاية بالمطبخ: تحدد حجم الثقوب (الترددات)، فيعبر اللي تريده ويبقى اللي ما تريده. فلتر يمرّر الترددات الواطئة ويقطع العالية يشيل الوشوشة السريعة، وفلتر يقطع [[50 Hz]] يشيل همهمة الكهرباء.
:::

:::link
هنا ترجع فكرة «خصائص الضوضاء» من الشريحة 8: إذا تعرف تردد الضوضاء، تعرف شلون تصمم الفلتر. @lec01:noise
:::

:::exam
The goal of signal conditioning is to eliminate or reduce extraneous components, such as noise, from the signal. Often this is done using linear filters, sometimes in combination with nonlinear operators.
:::
`},{id:"features",title:"المرحلة 3: استخراج الخصائص",en:"Stage 3: Feature extraction",slides:[],body:`
**استخراج الخصائص** {Feature extraction} = تحديد وقياس **عدد قليل من المعاملات أو الخصائص** {small number of parameters or features} اللي **توصف أحسن وصف** المعلومة اللي تهمنا بالإشارة.

يعني بدل آلاف النقاط، نطلع بكم رقم يلخّصها.

أمثلة المحاضرة:
- تحليل الكلام بطريقة التنبؤ الخطي {Linear prediction}.
- كشف الحواف {Edge detection} بمعالجة الصور.

:::tip مثال من الـ ECG
تسجيل [[ECG]] لدقيقة وحدة = عشرات الآلاف من القيم. الخصائص المهمة: **معدّل ضربات القلب** {Heart rate}، **عرض مركّب QRS**، **الفترة بين موجتين R**. كم رقم يكفون حتى الطبيب يقرر.
:::

:::link
موجات P و QRS و T بالمحاضرة الثانية هي بالضبط «الخصائص» اللي نستخرجها من الـ [[ECG]]: @lec02:waves
:::

:::exam
Feature extraction means identifying and measuring a small number of parameters or features that best characterize the information of interest in a signal (e.g., analysis of speech by linear prediction, edge detection in image processing).
:::
`},{id:"decision",title:"المرحلة 4: اتخاذ القرار",en:"Stage 4: Decision making",slides:[],body:`
**اتخاذ القرار** {Decision making}، ويسمونه أيضاً **اختبار الفرضية** {Hypothesis testing}، مهم **خصوصاً بالتطبيقات السريرية** {Clinical applications}.

يجاوب على أسئلة مثل:
- «هل المريض عنده ورم {Tumor} حسب صورة الدماغ؟»
- «هل نبضات قلب المريض بيها مرض {Pathology} معيّن حسب الـ [[ECG]]؟»

:::tip
لاحظ إن الجواب هنا **نعم أو لا** (أو تصنيف). المراحل الثلاث اللي قبلها كلها تخدم هذا القرار.
:::

:::link
المثال الثاني يربطك مباشرةً بالمحاضرة 2: الـ [[ECG]] ينفحص بيه اضطرابات التوصيل {Conduction disturbances} واضطرابات النظم {Arrhythmias}. @lec02:ecg-info
:::

:::summary خلاصة المحاضرة الأولى بسطر
**إشارة** (معلومة تتغيّر مع الزمن) ← بيها **ضوضاء** (أي شي ما نريده) ← نعالجها بأربع مراحل: **نلتقط ← ننظّف ← نلخّص ← نقرّر**.
:::

:::exam
Decision making, a.k.a. hypothesis testing, is particularly important in clinical applications. It aims at answering questions such as "Does the patient have a tumor based on a brain scan?" or "Does the patient show a specific pathology in heart beats based on the electrocardiogram?"
:::
`}],slideNotes:{},keyPoints:["الإشارة {Signal} = تمثيل لمعلومة بقيمة وحدة تتغيّر حسب متغيّر مستقل (غالباً الزمن)، وهي دائماً ناتج **جهاز استشعار**.","الـ [[ECG]] إلكتروداته على الصدر، الـ [[EMG]] داخل/على/قرب العضلة، الـ [[EEG]] على فروة الرأس.","**حتمية** = نتنبأ بيها بالضبط (Impulse, Step, Exponential). **عشوائية** = ما نتنبأ بيها حتى لو نعرف كل ماضيها ([[EEG]]). **فوضوية** = حتمية بس ما تنتنبأ ([[ECG]]).","العشوائي مو فوضوي، والفوضوي مو عشوائي.","الضوضاء = تعديل غير مرغوب يصير أثناء الالتقاط، الخزن، النقل، المعالجة، أو التحويل.","**بيضاء** = كثافة طيف القدرة ثابتة بكل الترددات. **غاوسية** = توزيع طبيعي بالزمن ومتوسطها صفر. والاثنين مو نفس الشي.","الوردية {Pink noise} = {Flicker noise} بطيف [[1/f]]، والبنية بطيف [[1/f²]].","ضوضاء **خارجية** تنحذف تقريباً بالتصميم؛ **داخلية** (حرارية، وميض) تنقل بس ما تنحذف؛ و**إشارات غير مرغوبة** مثل [[ECG]] داخل [[EMG]].","عرفنا الـ [[ECG]] داخل الـ [[EMG]] من: شكل الموجة، التوقيت المنتظم غير المتزامن مع تقلّص العضلة، والسعة.","دوافع المعالجة: نشيل غير المرغوب، نعرض المعلومة بشكل أوضح، ونتنبأ بالمستقبل.","المراحل: Data acquisition ← Signal conditioning ← Feature extraction ← Decision making (Hypothesis testing).","اكتساب البيانات: Transduction ← Analog signal conditioning (تكبير وفلترة) ← [[ADC]]. والطاقة الكهربائية هي الوحيدة اللي تنرمّز بالكمبيوتر."],numbers:[{label:"عدد أنواع الإشارات المذكورة فعلاً (رغم إن الشريحة تگول four)",value:"3",note:"Deterministic, Stochastic, Chaotic",ref:"types"},{label:"عدد مراحل معالجة الإشارة الحيوية",value:"4",note:"Acquisition, Conditioning, Features, Decision",ref:"stages"},{label:"عدد خطوات اكتساب البيانات",value:"3",note:"Transduction, Analog conditioning, ADC",ref:"acquisition"},{label:"طيف الضوضاء الوردية (Flicker)",value:"1/f",ref:"noise"},{label:"طيف الضوضاء البنية (Brownian)",value:"1/f²",ref:"noise"},{label:"متوسط الضوضاء الغاوسية بالزمن",value:"0",note:"Average time-domain value = zero",ref:"noise"},{label:"عدد مصادر الضوضاء",value:"3",note:"External, Intrinsic, Unwanted signals",ref:"noise-sources"}],glossary:[{en:"Signal",ar:"إشارة",def:"تمثيل لمعلومة بقيمة وحدة تتغيّر حسب متغيّر مستقل مثل الزمن."},{en:"Independent variable",ar:"متغيّر مستقل",def:"المتغيّر اللي الإشارة تتغيّر حسبه، وأشهره الزمن."},{en:"Sensing device",ar:"جهاز استشعار",def:"الجهاز اللي يطلّع الإشارة، مثل الهوائي والبارومتر والأذن."},{en:"Biomedical signal",ar:"إشارة حيوية طبية",def:"إشارة مصدرها جسم الإنسان، وأكبر عائلة منها الإشارات الكهربائية.",aliases:["Biomedical signals"]},{en:"Electrode",ar:"قطب كهربائي (إلكترود)",def:"الموصل اللي ينحط على الجسم حتى يلتقط الإشارة الكهربائية.",aliases:["Electrodes"]},{en:"ECG",ar:"تخطيط القلب الكهربائي",def:"تسجيل النشاط الكهربائي للقلب بإلكترودات على الصدر والأطراف. إشارة فوضوية.",aliases:["EKG","Electrocardiogram","ECG signal"]},{en:"EMG",ar:"تخطيط العضلات الكهربائي",def:"تسجيل النشاط الكهربائي للعضلة بإلكترودات داخل أو على أو قرب العضلة.",aliases:["Electromyogram"]},{en:"EEG",ar:"تخطيط الدماغ الكهربائي",def:"تسجيل النشاط الكهربائي للدماغ بإلكترودات على فروة الرأس. إشارة عشوائية.",aliases:["Electroencephalogram"]},{en:"Deterministic signal",ar:"إشارة حتمية",def:"نتنبأ بقيمها المستقبلية بالضبط إذا نعرف ماضيها. أمثلة: Impulse, Step, Exponential.",aliases:["Deterministic"]},{en:"Stochastic signal",ar:"إشارة عشوائية",def:"مستحيل نتنبأ بقيمتها المستقبلية بالضبط حتى لو نعرف كل ماضيها، مثل [[EEG]].",aliases:["Stochastic","Random signal"]},{en:"Chaotic signal",ar:"إشارة فوضوية",def:"إشارة حتمية بس ما نگدر نتنبأ بيها بالضبط؛ تبيّن عشوائية وهي مو عشوائية. مثل [[ECG]].",aliases:["Chaotic"]},{en:"Noise",ar:"ضوضاء",def:"أي تعديل غير مرغوب (وغالباً غير معروف) يصير على الإشارة أثناء الالتقاط أو الخزن أو النقل أو المعالجة أو التحويل."},{en:"Additive noise",ar:"ضوضاء مضافة",def:"ضوضاء تنجمع على الإشارة المقصودة."},{en:"Multiplicative noise",ar:"ضوضاء مضروبة",def:"ضوضاء تضرب الإشارة أو تعدّلها بدل ما تنجمع عليها."},{en:"White noise",ar:"ضوضاء بيضاء",def:"شدتها متساوية بكل الترددات، يعني كثافة طيف القدرة ثابتة."},{en:"Gaussian noise",ar:"ضوضاء غاوسية",def:"قيمها بالزمن تتوزّع توزيع طبيعي (جرس) ومتوسطها صفر."},{en:"Additive white Gaussian noise",ar:"ضوضاء بيضاء غاوسية مضافة",def:"ضوضاء طيفها مسطّح (بيضاء) وقيمها بتوزيع طبيعي (غاوسية) وتنجمع على الإشارة.",aliases:["AWGN"]},{en:"Flicker noise",ar:"ضوضاء الوميض (الوردية)",def:"ضوضاء طيفها [[1/f]]، وهي نفسها الضوضاء الوردية، ومن أمثلة الضوضاء الداخلية.",aliases:["Pink noise"]},{en:"Brown noise",ar:"ضوضاء بنية (براونية)",def:"ضوضاء طيفها [[1/f²]].",aliases:["Brownian noise"]},{en:"Power spectral density",ar:"كثافة طيف القدرة",def:"شلون تتوزّع قدرة الإشارة على الترددات. للضوضاء البيضاء تكون ثابتة.",aliases:["Constant power spectral density","PSD"]},{en:"Normal distribution",ar:"توزيع طبيعي",def:"التوزيع الإحصائي اللي شكله جرس، وتتبعه قيم الضوضاء الغاوسية."},{en:"Quantization error",ar:"خطأ التكميم",def:"الخطأ الناتج من تقريب القيم المستمرة لأقرب مستوى منفصل داخل الـ [[ADC]].",aliases:["Quantization"]},{en:"Shot noise",ar:"ضوضاء الطلقات",def:"نوع من ضوضاء بواسون، مثل تفريغ الكهرباء الساكنة.",aliases:["Poisson noise"]},{en:"Burst noise",ar:"ضوضاء الانفجار",def:"ضوضاء قوية بس تصير بفترات قصيرة."},{en:"Transient noise",ar:"ضوضاء عابرة",def:"نبضة قصيرة وراها تذبذبات تخفت."},{en:"Phase noise",ar:"ضوضاء الطور",def:"إزاحات زمنية عشوائية بالإشارة."},{en:"External sources",ar:"مصادر خارجية للضوضاء",def:"ارتباط غير مقصود مع العالم الخارجي (تداخل، ضوضاء التغذية). تنحذف تقريباً بالتصميم الدقيق.",aliases:["External noise"]},{en:"Interference",ar:"تداخل",def:"ضوضاء خارجية تدخل للدائرة من مصادر ثانية، مثل خطوط الكهرباء.",aliases:["Power-line interference"]},{en:"Supply noise",ar:"ضوضاء مصدر التغذية",def:"ضوضاء خارجية جاية من مزوّد الطاقة."},{en:"Intrinsic noise",ar:"ضوضاء داخلية (ذاتية)",def:"أحداث مجهرية غير متوقّعة داخل قطع الدائرة. تنقل بس ما تنحذف أبداً. أمثلة: الحرارية والوميض."},{en:"Thermal noise",ar:"ضوضاء حرارية",def:"ضوضاء داخلية من حركة الإلكترونات العشوائية بسبب الحرارة."},{en:"Unwanted signals",ar:"إشارات غير مرغوبة",def:"إشارة حقيقية بس مو اللي نريدها، مثل [[ECG]] أثناء تسجيل [[EMG]].",aliases:["Unwanted signal"]},{en:"Intercostal muscle",ar:"عضلة بين الأضلاع",def:"عضلة الصدر اللي سجّلوا منها الـ [[EMG]] بمثال الشكل 3."},{en:"Amplitude",ar:"السعة",def:"مقدار ارتفاع الإشارة؛ من الأدلة اللي ميّزنا بيها الـ [[ECG]] عن الـ [[EMG]]."},{en:"Signal processing",ar:"معالجة الإشارة",def:"التلاعب بالإشارة حتى نستخرج معلومة منها أو عن علاقتها بإشارة ثانية، أو حتى ننتج تمثيل بديل."},{en:"Data acquisition",ar:"اكتساب البيانات",def:"المرحلة الأولى: نلتقط الإشارة ونرمّزها للكمبيوتر بأقل فقدان. خطواتها: Transduction، Analog conditioning، ADC."},{en:"Transduction",ar:"تحويل الطاقة",def:"تحويل الطاقة من شكل لشكل ثاني، عادةً لكهربائية. مثل المايكروفون."},{en:"Transducer",ar:"محوّل طاقة",def:"الجهاز اللي يسوّي الـ {Transduction}."},{en:"Analog signal conditioning",ar:"تهيئة الإشارة التناظرية",def:"تكبير وترشيح الإشارة التناظرية قبل الـ [[ADC]]، داخل مرحلة اكتساب البيانات."},{en:"Analog-to-digital converter",ar:"محوّل تناظري رقمي",def:"جهاز يحوّل الإشارة المستمرة بالزمن لإشارة رقمية بالكمبيوتر.",aliases:["ADC","Analog-to-digital conversion"]},{en:"Signal conditioning",ar:"تهيئة الإشارة",def:"المرحلة الثانية: حذف أو تقليل المكونات الدخيلة مثل الضوضاء، غالباً بفلاتر خطية."},{en:"Linear filters",ar:"مرشّحات خطية",def:"الأداة الأساسية لتهيئة الإشارة وحذف الضوضاء.",aliases:["Linear filter","Filtering"]},{en:"Feature extraction",ar:"استخراج الخصائص",def:"تحديد وقياس عدد قليل من المعاملات اللي توصف المعلومة المهمة بالإشارة."},{en:"Decision making",ar:"اتخاذ القرار",def:"المرحلة الرابعة، وتسمى أيضاً اختبار الفرضية: تجاوب على سؤال سريري بنعم أو لا.",aliases:["Hypothesis testing"]}],cards:[{q:"شنو الفكرة المشتركة بين الهوائي والبارومتر والأذن بأمثلة الإشارة؟",a:"الإشارة بكل وحدة هي **ناتج جهاز استشعار**، و**التغيّر بالزمن** هو اللي ينقل المعلومة."},{q:"ليش الـ [[ECG]] إشارة **فوضوية** وما نسميه عشوائي؟",a:"لأنه **حتمي** (يحكمه قانون فسيولوجي) بس **ما نتنبأ بيه بالضبط**. العشوائي بيه عشوائية حقيقية."},{q:"شنو الفرق بين الضوضاء **البيضاء** والضوضاء **الغاوسية**؟",a:"البيضاء توصف **الطيف**: شدة متساوية بكل الترددات. الغاوسية توصف **توزيع القيم**: جرس ومتوسط صفر."},{q:"إذا انسأل «ارسم توزيع الضوضاء البيضاء»، شنو ترسم؟",a:"محور أفقي **Frequency** وعمودي **PSD**، و**خط أفقي مستوي** (constant power spectral density). والجرس ما ترسمه إلا وتكتب «if Gaussian»."},{q:"أي نوع ضوضاء **ينحذف تقريباً بالكامل** بالتصميم الدقيق؟ وأي نوع **ما ينحذف أبداً**؟",a:"الخارجية (تداخل، تغذية) تنحذف تقريباً. الداخلية (حرارية، وميض) تنقل بس ما تنحذف."},{q:"ثلاث أدلة عرفنا بيها إن الـ [[ECG]] مو جزء من الـ [[EMG]]؟",a:"1) شكل الموجة 2) توقيتها المنتظم غير المتزامن مع تقلّص العضلة 3) سعتها."},{q:"المراحل الأربع لمعالجة الإشارة الحيوية بالترتيب؟",a:"Data acquisition ← Signal conditioning ← Feature extraction ← Decision making (Hypothesis testing)."},{q:"خطوات اكتساب البيانات الثلاث؟",a:"Transduction ← Analog signal conditioning (تكبير + فلترة) ← Analog-to-digital converter."},{q:"ليش لازم نحوّل أي إشارة لطاقة **كهربائية**؟",a:"لأن الطاقة الكهربائية هي **الوحيدة** اللي تنرمّز بالكمبيوتر بالتكنولوجيا الحالية."},{q:"شنو الأداة الأساسية بمرحلة تهيئة الإشارة؟",a:"**فلاتر خطية**، وأحياناً معها عمليات غير خطية."},{q:"مثالين لاستخراج الخصائص بالمحاضرة؟",a:"تحليل الكلام بـ Linear prediction، وكشف الحواف Edge detection بالصور."},{q:"مثالين على سؤال «اتخاذ القرار» من المحاضرة؟",a:"هل عند المريض ورم حسب صورة الدماغ؟ هل نبضات القلب بيها مرض معيّن حسب الـ ECG؟"},{q:"الدوافع الثلاثة لمعالجة الإشارة؟",a:"1) نشيل المكونات غير المرغوبة 2) نستخرج المعلومة بشكل أوضح 3) نتنبأ بالقيم المستقبلية."},{q:"وين تنحط إلكترودات الـ [[ECG]] والـ [[EMG]] والـ [[EEG]]؟",a:"ECG: على الصدر. EMG: داخل أو على أو قرب العضلة. EEG: على فروة الرأس."}],quiz:[{type:"mcq",level:1,ref:"signal",q:"الإشارة {Signal} هي تمثيل لمعلومة كدالة لـ:",options:["متغيّر مستقل مثل الزمن","متغيّر تابع فقط","التردد فقط دائماً","جهاز الكمبيوتر"],answer:0,explain:"التعريف: **single-valued representation of information as a function of an independent variable (e.g., time)**."},{type:"tf",level:1,ref:"signal",q:"قيم الإشارة لازم تكون أعداد حقيقية فقط.",answer:!1,explain:"ممكن تكون حقيقية **أو مركّبة** {real or complex values}."},{type:"mcq",level:2,ref:"signal",q:"بمثال البعوضة بالشكل 1، شنو «جهاز الاستشعار»؟",options:["الأذن","البعوضة","الهوائي","البارومتر"],answer:0,explain:"البعوضة هي **مصدر** الصوت، والأذن هي **جهاز الاستشعار** اللي يطلّع الإشارة.",trap:!0},{type:"match",level:1,ref:"signal",q:"وصّل كل مثال بجهاز الاستشعار مالته:",pairs:[["إذاعة الراديو","الهوائي (Antenna)"],["الضغط الجوي","البارومتر (Barometer)"],["طنين البعوضة","الأذن (Ear)"]]},{type:"match",level:1,ref:"sources",q:"وصّل كل إشارة بمكان إلكتروداتها:",pairs:[["ECG","الصدر"],["EMG","داخل/على/قرب العضلة"],["EEG","فروة الرأس"]]},{type:"fill",level:1,ref:"sources",q:"تسجيل النشاط الكهربائي للدماغ من إلكترودات على فروة الرأس اسمه ___",answer:["EEG","Electroencephalogram","electroencephalography"],placeholder:"اكتب الاختصار أو الاسم الكامل"},{type:"mcq",level:2,ref:"sources",q:"بالشكل 2، أي إشارة تبيّن هادئة ثم تصير **انفجار تذبذبات** لما يتحرك الساعد؟",options:["EMG","ECG","EEG","كلها"],answer:0,explain:"الـ EMG خطه هادئ (Baseline) ويصير نشاط قوي وقت **Muscle activation**."},{type:"mcq",level:1,ref:"types",q:"إشارة الـ [[EEG]] حسب المحاضرة هي مثال على إشارة:",options:["عشوائية (Stochastic)","حتمية (Deterministic)","فوضوية (Chaotic)","دورية تماماً"],answer:0},{type:"mcq",level:1,ref:"types",q:"إشارة الـ [[ECG]] حسب المحاضرة هي مثال على إشارة:",options:["فوضوية (Chaotic)","عشوائية (Stochastic)","حتمية (Deterministic)","ضوضاء بيضاء"],answer:0},{type:"tf",level:2,ref:"types",trap:!0,q:"الإشارة الفوضوية هي نوع من الإشارات العشوائية.",answer:!1,explain:"**Chaotic signals are not random!** الفوضوية حتمية بطبيعتها، بس ما نگدر نتنبأ بيها بالضبط."},{type:"tf",level:2,ref:"types",trap:!0,q:"الإشارة العشوائية تصير قابلة للتنبؤ بالضبط إذا عرفنا كل تاريخها الماضي.",answer:!1,explain:"العشوائية مستحيل نتنبأ بقيمتها بالضبط **even if one knows its entire past history**."},{type:"multi",level:2,ref:"types",q:"أي من هذه أمثلة المحاضرة على إشارات **حتمية**؟ (اختر كل الصحيح)",options:["Impulse","Step","Exponential function","EEG","ECG"],answer:[0,1,2]},{type:"mcq",level:3,ref:"types",trap:!0,q:"الشريحة 6 تگول «We shall recognize **four** classes of signals». كم نوع تعدّد فعلاً؟",options:["ثلاثة: حتمية، عشوائية، فوضوية","أربعة: حتمية، عشوائية، فوضوية، دورية","نوعين: حتمية وعشوائية","خمسة"],answer:0,explain:"الشريحة تعدّد **ثلاثة** فقط. المصدر الأصلي يذكر رابع اسمه Fractal، بس مو مذكور بالمحاضرة."},{type:"mcq",level:2,ref:"types",q:"شنو اللي يميّز الإشارة الفوضوية عن العشوائية؟",options:["الفوضوية حتمية (يحكمها قانون) بس ما تنتنبأ، والعشوائية بيها عشوائية حقيقية","الفوضوية أقل سعة","الفوضوية دورية والعشوائية لا","ماكو فرق"],answer:0},{type:"mcq",level:1,ref:"noise",q:"الضوضاء {Noise} حسب التعريف هي:",options:["تعديلات غير مرغوبة وغالباً غير معروفة تصير على الإشارة","أي إشارة عالية التردد","الإشارة الحيوية نفسها","خطأ بالكمبيوتر فقط"],answer:0},{type:"multi",level:2,ref:"noise",q:"خلال أي مراحل ممكن الإشارة تتأثر بالضوضاء حسب التعريف؟ (اختر كل الصحيح)",options:["الالتقاط Capture","الخزن Storage","النقل Transmission","المعالجة Processing","التحويل Conversion"],answer:[0,1,2,3,4],explain:"الخمسة كلها مذكورة بالتعريف."},{type:"tf",level:2,ref:"noise",trap:!0,q:"لازم المستخدم يگدر يشوف الضوضاء بعينه بالإشارة قبل ما يختار طريقة المعالجة.",answer:!1,explain:"مو شرط يشوفها؛ المهم يعرف **خصائصها** حتى يحدد إعدادات المعالجة."},{type:"mcq",level:1,ref:"noise",q:"الضوضاء اللي **شدتها متساوية بكل الترددات** هي:",options:["البيضاء White","الغاوسية Gaussian","البنية Brown","الوردية Pink"],answer:0},{type:"mcq",level:2,ref:"noise",q:"الضوضاء الغاوسية توزيع قيمها بالزمن ___ ومتوسطها ___",options:["طبيعي (جرس)، صفر","منتظم، واحد","أسّي، صفر","طبيعي، يساوي السعة"],answer:0},{type:"tf",level:3,ref:"noise",trap:!0,q:"كل ضوضاء بيضاء لازم تكون غاوسية.",answer:!1,explain:"«بيضاء» توصف الطيف، و«غاوسية» توصف توزيع القيم. ممكن تكون الاثنين (AWGN) بس مو شرط."},{type:"mcq",level:3,ref:"noise",trap:!0,q:"سؤال امتحان: «ارسم توزيع الضوضاء البيضاء». أي رسمة هي الجواب الأساسي؟",options:["خط أفقي مستوي: PSD مقابل التردد","منحنى جرس: p(x) مقابل السعة","خط ينزل مثل 1/f","موجة جيبية بتردد واحد"],answer:0,explain:"البيضاء تعريفها **constant power spectral density**، فتوزيع قدرتها على الترددات خط مستوي. الجرس هو توزيع قيم **الغاوسية**، وتضيفه فقط إذا تكتب «if Gaussian»."},{type:"mcq",level:2,ref:"noise",q:"بالرسمة الأساسية للضوضاء البيضاء، المحور الأفقي هو ___ والعمودي هو ___",options:["التردد، كثافة طيف القدرة","الزمن، التردد","السعة، الاحتمالية","التردد، الزمن"],answer:0},{type:"tf",level:2,lang:"en",ref:"noise",trap:!0,q:"The bell-shaped curve is the defining plot of white noise.",answer:!1,explain:"The bell curve defines Gaussian noise (amplitude distribution). White noise is defined by a flat (constant) power spectral density."},{type:"match",level:2,ref:"noise",q:"وصّل كل ضوضاء بطيفها أو وصفها:",pairs:[["Pink / Flicker","1/f"],["Brown","1/f²"],["White","طيف ثابت (مسطّح)"],["Phase noise","إزاحات زمنية عشوائية"]]},{type:"mcq",level:2,ref:"noise",q:"خطأ التكميم {Quantization error} سببه:",options:["التحويل من قيم مستمرة لقيم منفصلة","تفريغ الكهرباء الساكنة","حرارة المقاومات","حركة المريض"],answer:0},{type:"mcq",level:2,ref:"noise",q:"الضوضاء اللي **تضرب أو تعدّل** الإشارة بدل ما تنجمع عليها اسمها:",options:["Multiplicative noise","Additive noise","Burst noise","Shot noise"],answer:0},{type:"mcq",level:1,ref:"noise-sources",q:"الضوضاء الحرارية {Thermal noise} مثال على:",options:["ضوضاء داخلية Intrinsic","ضوضاء خارجية External","إشارة غير مرغوبة","خطأ التكميم"],answer:0},{type:"tf",level:2,ref:"noise-sources",q:"الضوضاء الداخلية {Intrinsic noise} ممكن نحذفها تماماً بالتصميم الدقيق.",answer:!1,explain:"الداخلية **can be reduced, but never eliminated**. الخارجية هي اللي تنحذف تقريباً بالتصميم."},{type:"mcq",level:2,ref:"noise-sources",q:"التداخل {Interference} وضوضاء التغذية {Supply noise} أمثلة على:",options:["مصادر خارجية تنحذف تقريباً بالتصميم الدقيق","ضوضاء داخلية ما تنحذف","إشارات غير مرغوبة","ضوضاء طور"],answer:0},{type:"mcq",level:3,ref:"noise-sources",trap:!0,q:"إذا الهدف تسجيل [[EMG]] من عضلة بين الأضلاع، الـ [[ECG]] اللي يظهر بالتسجيل يعتبر:",options:["ضوضاء (إشارة غير مرغوبة)","جزء من الـ EMG","ضوضاء داخلية","خطأ تكميم"],answer:0,explain:"الضوضاء دور مو نوع: أي إشارة ما تريدها بالتسجيل = ضوضاء، حتى لو كانت إشارة حيوية مهمة."},{type:"multi",level:2,ref:"noise-sources",q:"من وين عرفنا إن الـ [[ECG]] مو جزء من الـ [[EMG]] بالشكل 3؟ (اختر كل الصحيح)",options:["شكل الموجة","توقيته المنتظم غير المتزامن مع تقلّص العضلة","سعته","لونه بالرسم"],answer:[0,1,2]},{type:"mcq",level:2,ref:"why-process",q:"أي من هذه **مو** من دوافع معالجة الإشارة بالمحاضرة؟",options:["زيادة سعة الضوضاء","حذف المكونات غير المرغوبة","استخراج المعلومة بشكل أوضح","التنبؤ بالقيم المستقبلية"],answer:0},{type:"order",level:1,ref:"stages",q:"رتّب مراحل معالجة الإشارة الحيوية:",items:["Data acquisition","Signal conditioning","Feature extraction","Decision making"]},{type:"mcq",level:2,ref:"stages",trap:!0,q:"بالشكل 4، المربع الأخير مكتوب عليه:",options:["HYPOTHESIS TESTING","DECISION MAKING","CLASSIFICATION","DIAGNOSIS"],answer:0,explain:"Decision making = Hypothesis testing. بالشكل مكتوب الاسم الثاني."},{type:"order",level:2,ref:"acquisition",q:"رتّب خطوات اكتساب البيانات:",items:["Transduction","Analog signal conditioning","Analog-to-digital conversion"]},{type:"mcq",level:1,ref:"acquisition",q:"المايكروفون بمثال المحاضرة يقوم بـ:",options:["Transduction","Feature extraction","Decision making","Quantization"],answer:0},{type:"mcq",level:2,ref:"acquisition",q:"ليش نحوّل الإشارات لفولتية تناظرية بمرحلة الـ Transduction؟",options:["لأن الطاقة الكهربائية هي الوحيدة المناسبة للترميز بالكمبيوتر","لأن الفولتية أقل ضوضاء دائماً","حتى نتخلص من الحاجة للـ ADC","لأن الجسم ما ينتج غير كهرباء"],answer:0},{type:"multi",level:2,ref:"acquisition",q:"شنو تتضمّن خطوة **Analog signal conditioning** عادةً؟",options:["التكبير Amplifying","الترشيح Filtering","استخراج الخصائص","اتخاذ القرار"],answer:[0,1]},{type:"tf",level:3,ref:"acquisition",trap:!0,q:"«Analog signal conditioning» و «Signal conditioning» هي نفس المرحلة بالضبط.",answer:!1,explain:"الأولى خطوة **داخل** Data acquisition على الإشارة التناظرية قبل الـ ADC، والثانية هي **المرحلة الثانية** كاملة."},{type:"fill",level:2,ref:"acquisition",q:"الجهاز اللي يحوّل الإشارة المستمرة بالزمن لإشارة رقمية اسمه (بالاختصار) ___",answer:["ADC","A/D","Analog-to-digital converter","analog to digital converter"]},{type:"mcq",level:1,ref:"conditioning",q:"الأداة الأكثر استخداماً بمرحلة تهيئة الإشارة:",options:["الفلاتر الخطية","الهوائي","الـ Linear prediction","اختبار الفرضية"],answer:0},{type:"mcq",level:2,ref:"features",q:"كشف الحواف {Edge detection} بمعالجة الصور مثال على:",options:["Feature extraction","Signal conditioning","Data acquisition","Transduction"],answer:0},{type:"mcq",level:2,ref:"decision",q:"«هل نبضات قلب المريض بيها مرض معيّن حسب الـ ECG؟» هذا سؤال من مرحلة:",options:["Decision making","Feature extraction","Signal conditioning","Data acquisition"],answer:0},{type:"tf",level:1,lang:"en",ref:"noise",q:"White noise has a constant power spectral density.",answer:!0},{type:"tf",level:2,lang:"en",ref:"noise-sources",q:"Intrinsic noise can be virtually eliminated by careful design.",answer:!1,explain:"External noise can be virtually eliminated by careful design; intrinsic noise can only be reduced."},{type:"mcq",level:2,lang:"en",ref:"types",q:"A signal whose exact future values cannot be predicted even if its entire past history is known is called:",options:["Stochastic","Deterministic","Periodic","Chaotic"],answer:0},{type:"fill",level:2,lang:"en",ref:"acquisition",q:"The conversion from one form of energy to another is called ___.",answer:["transduction"]},{type:"fill",level:2,lang:"en",ref:"decision",q:"Decision making is also known as hypothesis ___.",answer:["testing"]}],written:[{kind:"define",ref:"signal",q:"Define a signal and give three examples of common signals.",ar:"عرّف الإشارة وأعطِ ثلاث أمثلة.",answer:`A **signal** is a single-valued representation of information as a function of an independent variable (e.g., time). The information may have real or complex values.

Examples: the electrical current induced in a radio antenna by the electromagnetic field, hourly readings of the atmospheric pressure (barometer), and the hum of a mosquito (ear). In each case the signal is the output of a sensing device and its temporal variations convey information.`,keys:["single-valued representation of information","function of an independent variable (time)","real or complex values","three examples (antenna, barometer, mosquito/ear)","output of a sensing device"],note:"ركّز على الكلمتين **single-valued** و **independent variable**؛ هم قلب التعريف. وإذا ذكرت إن الإشارة «ناتج جهاز استشعار» تاخذ الدرجة كاملة."},{kind:"list",ref:"sources",q:"List three electrical biomedical signals and state where the electrodes are placed for each.",ar:"عدّد ثلاث إشارات حيوية كهربائية ووين تنحط إلكترودات كل وحدة.",answer:`1. **ECG** (electrocardiogram): electrodes placed on the chest.
2. **EMG** (electromyogram): electrodes placed in, on, or near a muscle.
3. **EEG** (electroencephalogram): brain electrical activity recorded from electrodes on the scalp.`,keys:["ECG – chest","EMG – in, on, or near a muscle","EEG – scalp"]},{kind:"explain",ref:"types",q:"Classify signals according to predictability, with an example of each.",ar:"صنّف الإشارات حسب قابلية التنبؤ مع مثال لكل نوع.",answer:`- **Deterministic:** future values can be predicted exactly with absolute confidence if enough information about the past is available — e.g., impulses, steps, exponential functions.
- **Stochastic (random):** impossible to predict an exact future value even if the entire past history is known — e.g., the EEG.
- **Chaotic:** deterministic signals that cannot be predicted exactly in the future; they look random but are not — e.g., the ECG.

Random signals are not chaotic and chaotic signals are not random.`,keys:["deterministic: predicted exactly from the past","example: impulse / step / exponential","stochastic: unpredictable even with full past history","example: EEG","chaotic: deterministic but unpredictable","example: ECG"],note:"إذا السؤال گال «four classes» اكتب الثلاثة وانتهى. لا تخترع رابع."},{kind:"draw",ref:"noise",q:"Draw the distribution of white noise.",ar:"ارسم توزيع الضوضاء البيضاء. (سؤال جه بالامتحان)",answer:`**Main sketch (power spectral density):** horizontal axis = frequency (f), vertical axis = power spectral density S(f). White noise is a **horizontal flat line**: it has equal intensity at different frequencies, giving it a **constant power spectral density**.

**Supporting sketch (time domain):** amplitude versus time — a random signal fluctuating around zero.

**Note:** the amplitude distribution of white noise is not fixed by its definition. If it is Gaussian (additive white Gaussian noise), its amplitude PDF is a bell-shaped normal curve with zero mean.`,keys:["axes labelled: frequency (x) and PSD / power (y)","flat horizontal line","equal intensity at all frequencies / constant PSD","time-domain sketch: random around zero","bell curve only labelled as the Gaussian (AWGN) case"],note:"الجواب الأساسي **خط مستوي** على محاور التردد والقدرة. اكتب الجملة الإنكليزية تحت الرسمة: «equal intensity at different frequencies, giving it a constant power spectral density». إذا رسمت جرس، لازم تكتب فوقه إنه حالة الغاوسية، لأن الجرس وحده هو جواب سؤال «ارسم توزيع الضوضاء الغاوسية»."},{kind:"define",ref:"noise",q:"Define noise. Compare white noise and Gaussian noise.",ar:"عرّف الضوضاء، وقارن بين البيضاء والغاوسية.",answer:`**Noise** is a general term for unwanted (and, in general, unknown) modifications that a signal may suffer during capture, storage, transmission, processing, or conversion.

| White noise | Gaussian noise |
|---|---|
| Equal intensity at all frequencies | Normal distribution in the time domain |
| Constant power spectral density | Average (mean) value of zero |
| Describes the spectrum | Describes the amplitude distribution |`,keys:["unwanted modifications","capture, storage, transmission, processing, conversion","white: equal intensity at different frequencies","white: constant power spectral density","Gaussian: normal distribution in time domain","Gaussian: zero mean"]},{kind:"list",ref:"noise-sources",q:"What are the sources of noise? Give an example of each.",ar:"شنو مصادر الضوضاء؟ مع مثال لكل مصدر.",answer:`1. **External sources:** unintended coupling with other parts of the physical world; can be virtually eliminated by careful design — e.g., interference and supply noise.
2. **Intrinsic noise:** unpredictable microscopic events in the devices of the circuit; can be reduced but never eliminated — e.g., thermal noise and flicker noise.
3. **Unwanted signals:** e.g., the ECG present when recording the EMG of a chest muscle.`,keys:["external: unintended coupling","external can be virtually eliminated (interference, supply noise)","intrinsic: microscopic events in devices","intrinsic reduced, never eliminated (thermal, flicker)","unwanted signals: ECG in EMG"]},{kind:"explain",ref:"noise-sources",q:"Explain how the ECG can be considered as noise.",ar:"اشرح شلون الـ ECG ممكن يعتبر ضوضاء.",answer:"When recording EMG activity from an intercostal muscle of the chest, the ECG signal is invariably present within the recording. We recognize that the ECG is not part of the EMG from (1) the shape of its waveform, (2) its regular timing that is asynchronous with muscle contraction, and (3) its amplitude. Therefore, in this case the ECG is considered as noise (an unwanted signal) and is removed to obtain the EMG alone.",keys:["EMG from intercostal (chest) muscle","ECG invariably present","shape of the waveform","regular timing asynchronous with contraction","amplitude","ECG = unwanted signal = noise"]},{kind:"list",ref:"why-process",q:"Why are signals processed? List the main motivations.",ar:"ليش نعالج الإشارات؟ عدّد الدوافع.",answer:`Signal processing is the manipulation of a signal to extract information from it, to extract information about the relationships of two or more signals, or to produce an alternative representation. Motivations:
1. To remove unwanted signal components that are corrupting the signal of interest.
2. To extract information by rendering it in a more obvious or more useful form.
3. To predict future values of the signal in order to anticipate the behavior of its source.`,keys:["definition: manipulation of a signal","remove unwanted components","extract information in a more useful form","predict future values"]},{kind:"draw",ref:"stages",q:"Draw a block diagram of the stages of biomedical signal processing and explain each stage briefly.",ar:"ارسم مخطط مراحل معالجة الإشارة الحيوية واشرح كل مرحلة باختصار.",answer:`Data acquisition → Signal conditioning → Feature extraction → Hypothesis testing (decision making)

- **Data acquisition:** capture the signal and encode it for computer processing with minimum loss of information (transduction, analog conditioning, ADC).
- **Signal conditioning:** eliminate or reduce extraneous components such as noise, mostly with linear filters.
- **Feature extraction:** identify and measure a small number of parameters that best characterize the information of interest.
- **Decision making (hypothesis testing):** answer clinical questions, e.g., "does the ECG show a specific pathology?"`,keys:["four blocks in the right order","acquisition: capture + encode, minimum loss","conditioning: remove noise with filters","features: small number of parameters","decision = hypothesis testing, clinical question"],note:"بالرسم: أربع مربعات بأسهم من اليسار لليمين. اكتب على المربع الأخير HYPOTHESIS TESTING مثل الشكل، وإذا تريد اكتب جوّاه (Decision making)."},{kind:"explain",ref:"acquisition",q:"Explain the three steps of data acquisition.",ar:"اشرح الخطوات الثلاث لاكتساب البيانات.",answer:`The goal of data acquisition is to capture a signal and encode it in a form suitable for computer processing with minimum loss of information.
1. **Transduction:** conversion from one form of energy to another. Only electrical energy is suitable for encoding into a computer, so signals are converted to analog voltages whose waveforms are ideally the same as the original signals (e.g., a microphone transduces an acoustic signal).
2. **Analog signal conditioning:** usually amplifying and filtering the analog signal measured with the transducer.
3. **Analog-to-digital converter:** transforms the continuous-time signal into a digital signal that can be represented in a computer.`,keys:["goal: encode for computer with minimum loss","transduction: energy conversion to electrical","microphone example","analog conditioning: amplify + filter","ADC: continuous-time to digital"]}],thinking:[{kind:"draw",ref:"stages",title:"ارسم سلسلة المعالجة كاملة",q:"ارسم مخطط مراحل معالجة الإشارة الحيوية الأربع، وافتح المربع الأول (Data acquisition) لخطواته الثلاث، واكتب تحت كل مربع شنو يسوّي بكلمتين.",en:"Draw the stages of biomedical signal processing, expanding data acquisition.",hints:["أربع مربعات رئيسية بالترتيب، والسهم يدخل من اليسار.","المربع الأول بداخله ثلاث خطوات: تحويل، تكبير وفلترة، تحويل لرقمي.","المربع الأخير بالشكل اسمه Hypothesis testing."],steps:["أربع مربعات بأسهم: **Data acquisition ← Signal conditioning ← Feature extraction ← Hypothesis testing**.","تحت الأول افتح ثلاث خطوات: **Transduction ← Analog conditioning ← ADC**.","اكتب الوظيفة: «نلتقط ونرمّز» · «ننظّف» · «نلخّص بأرقام» · «نقرّر».","مثال تطبيقي على كل مربع من الـ ECG: إلكترود+مكبّر+ADC · فلتر 50 Hz · معدل القلب · بطء/تسرّع."],figure:'<svg viewBox="0 0 640 250"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="fl"/></marker></defs><g data-st="1"><path d="M6 60 H24" class="ln" marker-end="url(#ah)"/><rect x="26" y="30" width="120" height="60" rx="8" class="bx"/><text x="86" y="56" class="tx" text-anchor="middle">Data</text><text x="86" y="74" class="tx" text-anchor="middle">acquisition</text><path d="M146 60 H180" class="ln" marker-end="url(#ah)"/><rect x="182" y="30" width="120" height="60" rx="8" class="bx"/><text x="242" y="56" class="tx" text-anchor="middle">Signal</text><text x="242" y="74" class="tx" text-anchor="middle">conditioning</text><path d="M302 60 H336" class="ln" marker-end="url(#ah)"/><rect x="338" y="30" width="120" height="60" rx="8" class="bx"/><text x="398" y="56" class="tx" text-anchor="middle">Feature</text><text x="398" y="74" class="tx" text-anchor="middle">extraction</text><path d="M458 60 H492" class="ln" marker-end="url(#ah)"/><rect x="494" y="30" width="130" height="60" rx="8" class="bx"/><text x="559" y="56" class="tx" text-anchor="middle">Hypothesis</text><text x="559" y="74" class="tx" text-anchor="middle">testing</text></g><g data-st="2"><path d="M86 90 V120" class="ln mut-s"/><rect x="6" y="122" width="62" height="40" rx="6" class="bx"/><text x="37" y="146" class="sm" text-anchor="middle">Transduction</text><path d="M68 142 H80" class="ln" marker-end="url(#ah)"/><rect x="82" y="122" width="70" height="40" rx="6" class="bx"/><text x="117" y="139" class="sm" text-anchor="middle">Amplify +</text><text x="117" y="153" class="sm" text-anchor="middle">filter</text><path d="M152 142 H164" class="ln" marker-end="url(#ah)"/><rect x="166" y="122" width="44" height="40" rx="6" class="bx"/><text x="188" y="146" class="sm" text-anchor="middle">ADC</text></g><g data-st="3"><text x="86" y="185" class="ta" text-anchor="middle">نلتقط ونرمّز</text><text x="242" y="110" class="ta" text-anchor="middle">ننظّف</text><text x="398" y="110" class="ta" text-anchor="middle">نلخّص بأرقام</text><text x="559" y="110" class="ta" text-anchor="middle">نقرّر</text></g><g data-st="4"><text x="86" y="210" class="sm" text-anchor="middle">ECG: electrodes + amp + ADC</text><text x="242" y="134" class="sm" text-anchor="middle">50 Hz notch, LP</text><text x="398" y="134" class="sm" text-anchor="middle">R peaks, heart rate</text><text x="559" y="134" class="sm" text-anchor="middle">normal / tachy / brady</text></g></svg>',answer:"Data acquisition (Transduction ← Analog conditioning: تكبير وفلترة ← ADC) ← Signal conditioning (فلاتر تشيل الضوضاء) ← Feature extraction (أرقام قليلة تلخّص) ← Hypothesis testing / Decision making (سؤال سريري نعم أو لا).",answerEn:"Data acquisition (transduction → analog conditioning: amplification and filtering → ADC) → signal conditioning (noise removal, linear filters) → feature extraction (a few parameters) → hypothesis testing / decision making."},{kind:"fault",ref:"acquisition",sim:"pipeline",title:"إلكترود مرتخي",q:"أثناء تسجيل ECG، إلكترود صار مرتخي على الجلد. أي مرحلة تأثرت أول؟ وشلون العطل ينتقل للمراحل اللي بعدها لحد القرار؟",en:"A loose electrode during ECG recording: what happens along the processing chain?",hints:["الإلكترود جزء من أي خطوة بمرحلة اكتساب البيانات؟","إذا الإشارة الداخلة خربانة، هل الفلتر يگدر يرجّعها؟","استخراج الخصائص يدوّر على قمم R. شنو يصير إذا الضوضاء أكبر منها؟"],answer:"أول مرحلة تتأثر هي **Transduction** (داخل **Data acquisition**): الإشارة تضعف وتدخل ضوضاء كبيرة (همهمة 50 Hz وقفزات بالخط القاعدي). **Signal conditioning** يحسّن شوية بس ما يرجّع المعلومة اللي ضاعت. بعدها **Feature extraction** يغلط بكشف قمم R، فمعدل القلب يطلع غلط، و**Decision making** يعطي قرار غلط (مثلاً تسرّع وهمي). الدرس: **الخطأ بأول السلسلة يمشي لآخرها**. جرّبه بمحاكاة خط المعالجة («عطّل شي»).",answerEn:"The fault starts at transduction (data acquisition): weak signal with large interference and baseline jumps. Conditioning cannot fully recover lost information, so feature extraction detects wrong R peaks and the decision (e.g., heart-rate classification) becomes wrong — an error at the start propagates through every stage."},{kind:"whatif",ref:"stages",sim:"pipeline",title:"نشيل مرحلة التهيئة",q:"لو حذفنا مرحلة **Signal conditioning** ورحنا مباشرة من الـ ADC لاستخراج الخصائص، شنو أول شي يخرب؟",en:"What if we skip signal conditioning?",hints:["منو يشيل الضوضاء بالمرحلة 2؟","كشف قمم R يعتمد على شنو؟"],answer:"الضوضاء (50 Hz، الانجراف، الوشوشة) توصل لـ **Feature extraction**، فممكن قمة ضوضاء **تنحسب R** أو R حقيقية **تضيع**. النتيجة: معدل القلب والانتظام يطلعون غلط، والقرار يغلط. لهذا الترتيب مهم: **ننظّف قبل لا نقيس**.",answerEn:"Noise would reach feature extraction, producing false or missed R-peak detections, wrong heart rate and wrong decisions; the signal must be cleaned before measuring features."},{kind:"whatif",ref:"acquisition",sim:"pipeline",title:"ADC بعدد بتات قليل",q:"لو الـ ADC بس **2 بت** (أربع مستويات)، شنو يصير بموجات ECG الصغيرة مثل P و T؟",en:"What if the ADC has only 2 bits?",hints:["كم مستوى عدنا؟ وشكد كبيرة الخطوة بين مستوى ومستوى؟","موجة P أصغر بكثير من R."],answer:"بـ 2 بت عدنا **4 مستويات** بس، فالخطوة كبيرة جداً. الموجات الصغيرة مثل **P و T** أصغر من خطوة التكميم فـ **تضيع** (تصير خط مستوي)، وحتى R تصير درجات. هذا **خطأ التكميم** {Quantization error} من قائمة أنواع الضوضاء، والحل: بتات أكثر.",answerEn:"With 2 bits there are only 4 levels; the quantization step is larger than small waves such as P and T, so they disappear and the waveform becomes staircase-like (quantization error)."},{kind:"whatif",ref:"acquisition",sim:"pipeline",title:"مكبّر مشبّع",q:"لو كسب المكبّر كان كبير أكثر من اللازم وصارت قمم R أعلى من أقصى فولتية يتحملها المكبّر، شنو يصير؟ وهل الفلتر يصلّح الموضوع؟",en:"What if the amplifier saturates?",hints:["شنو يصير بأي فولتية أكبر من الحد الأقصى؟","المعلومة اللي انقطعت، هل موجودة بأي مكان بعدين؟"],answer:"القمم **تنقطع** وتصير مسطّحة {Clipping}. المعلومة اللي فوق الحد **ضاعت نهائياً**، فلا الفلتر ولا أي معالجة بعدين تگدر ترجّعها. هذا يخالف هدف اكتساب البيانات: **«بأقل فقدان للمعلومات»**. الحل: الكسب لازم يتناسب مع مدى المكبّر والـ ADC.",answerEn:'The peaks are clipped (flattened); the information above the limit is lost permanently and no later processing can restore it, violating the "minimum loss of information" goal of data acquisition.'},{kind:"deduce",ref:"noise-sources",title:"ليش الضوضاء الحرارية ما تنحذف؟",q:"المحاضرة تگول الضوضاء الداخلية «تنقل بس ما تنحذف أبداً». استنتج ليش، وليش الخارجية ممكن تنحذف تقريباً بالكامل.",en:"Why can intrinsic noise never be eliminated?",hints:["من وين تجي الضوضاء الحرارية؟","الخارجية جاية من برّه الجهاز؛ شنو نگدر نسوي ضد شي جاي من برّه؟"],answer:"الضوضاء الداخلية جاية من **حركة عشوائية مجهرية داخل القطع نفسها** (الإلكترونات بالمقاومات تتحرك بسبب الحرارة)، فطول ما الجهاز موجود وشغّال وبيه حرارة، هي موجودة. نگدر نقللها (تبريد، قطع أحسن، عرض نطاق أضيق) بس ما نلغيها. أما الخارجية فجاية من **برّه** (خطوط الكهرباء، أجهزة ثانية)، فنگدر نمنعها بالتصميم: تحجيب، تأريض، أسلاك ملفوفة، فلاتر.",answerEn:"Intrinsic noise comes from random microscopic events inside the circuit devices themselves (e.g., thermal motion of electrons), so it exists whenever the device operates; it can be reduced but not removed. External noise comes from outside coupling, which careful design (shielding, grounding, filtering) can virtually eliminate."},{kind:"deduce",ref:"types",sim:"signal-types",title:"حتمية بس تبيّن عشوائية؟",q:"زميلك گال: «الـ ECG شكله ما ينتنبأ، يعني هو إشارة عشوائية». شلون ترد عليه بالدليل؟",en:"Is the ECG random? Argue.",hints:["هل وراء الـ ECG قانون فسيولوجي؟","شنو الفرق بين «ما نگدر نتنبأ» و «عشوائي»؟"],answer:"غلط. الـ ECG **فوضوي** مو عشوائي: وراه **قانون** (نظام التوصيل وجهد الفعل وتنظيم الجهاز العصبي) يعني **حتمي**، بس **ما نتنبأ بيه بالضبط** لأن تغيّرات صغيرة جداً تكبر. المحاضرة صريحة: «chaotic signals are not random». جرّبها بمحاكاة «تنبّأ بالمستقبل»: الفوضوي ينطبق التنبؤ عليه لكم خطوة وبعدين ينهار، أما العشوائي ما ينطبق من أول خطوة.",answerEn:"No: the ECG is chaotic, not random. It is generated by deterministic physiology but cannot be predicted exactly because tiny differences grow; as the lecture says, chaotic signals are not random."},{kind:"discover",ref:"noise-sources",sim:"ecg-noise-lab",title:"اكتشف: الفلتر الصح يعتمد على هدفك",q:"بمختبر الضوضاء: خلّي «هدفي» = ECG ولاگي أحسن مجموعة فلاتر (أعلى dB). بعدين بدّل الهدف لـ EMG وشوف هل نفس الفلاتر تنفع. شنو تستنتج؟",en:"Find the best filters for each goal in the noise lab.",hints:["راقب رقم «بعد الفلاتر» بالـ dB.","الـ ECG طاقته بالترددات الواطئة، والـ EMG بالعالية."],answer:"هدف ECG: **Notch 50 + High-pass 0.5 + Low-pass 40** تعطي أحسن نتيجة. هدف EMG: **Low-pass 40 يمسح الـ EMG نفسه!** والأحسن **High-pass 30 Hz** (يشيل الـ ECG) + Notch. الاستنتاج: **الفلتر يتصمّم حسب خصائص الإشارة والضوضاء**، ونفس الإشارة (ECG) ممكن تكون هدف أو ضوضاء.",answerEn:"For the ECG goal, notch 50 Hz + high-pass 0.5 Hz + low-pass 40 Hz work best; for the EMG goal a low-pass at 40 Hz destroys the EMG, while a 30 Hz high-pass removes the ECG. Filter design depends on the properties of signal and noise."},{kind:"design",ref:"noise-sources",title:"صمّم طريقة تشيل الـ ECG من الـ EMG",q:"تسجّل EMG من عضلة بالصدر والـ ECG دائماً موجود. اقترح طريقتين (على الأقل) تقلل بيها الـ ECG، وحدة قبل التسجيل ووحدة بالمعالجة.",en:"Propose ways to remove ECG contamination from a chest EMG.",hints:["شنو يميّز الـ ECG عن الـ EMG حسب الشكل 3؟ (الشكل، التوقيت، السعة)","هل مكان الإلكترودين يأثر؟","التوقيت المنتظم: نگدر نعرف وين تجي كل نبضة؟"],answer:`**قبل التسجيل:** نقرّب الإلكترودين من بعض وعلى العضلة، ونبعدهم عن خط القلب، حتى فرق الجهد اللي يجي من القلب يكون متشابه على الاثنين وينطرح (المكبّر يقيس الفرق).
**بالمعالجة:** (1) **High-pass filter** حوالي 20–30 Hz لأن طاقة الـ ECG بالترددات الواطئة. (2) لأن توقيت الـ ECG **منتظم**، نكشف قمم R ونطرح «قالب» نبضة ECG من كل مكان بيه نبضة (زيادة للفهم). هذه نفس الأدلة الثلاثة بالشكل 3: الشكل، التوقيت، السعة.`,answerEn:"Before recording: place the EMG electrodes close together over the muscle and away from the heart axis so the cardiac potential appears similar on both and is rejected by the differential amplifier. In processing: high-pass filter (~20–30 Hz) because the ECG energy is at low frequencies, or detect R peaks (regular timing) and subtract an averaged ECG template."},{kind:"deduce",ref:"acquisition",title:"اختار محوّل الطاقة",q:"لكل إشارة اختار **Transducer** يحوّلها لكهرباء: صوت القلب، حرارة الجسم، ضغط الدم، النشاط الكهربائي للقلب.",en:"Name a transducer for each signal.",hints:["المحاضرة أعطت مثال المايكروفون.","الـ ECG إشارته أصلاً كهربائية، بس بالجسم تيار أيوني."],answer:`- صوت القلب ← **مايكروفون** (طاقة صوتية ← كهربائية).
- الحرارة ← **ثرمستور أو مزدوجة حرارية** (حرارية ← كهربائية).
- ضغط الدم ← **محوّل ضغط** {Pressure transducer} (ميكانيكية ← كهربائية).
- النشاط الكهربائي للقلب ← **إلكترود** يحوّل التيار **الأيوني** بالجسم لتيار **إلكتروني** بالسلك.
كلهم يحققون شرط المحاضرة: الطاقة الوحيدة اللي تنرمّز بالكمبيوتر هي الكهربائية.`,answerEn:"Heart sounds → microphone; temperature → thermistor/thermocouple; blood pressure → pressure transducer; cardiac electrical activity → electrodes converting ionic current into electronic current."}],diagrams:[]});
