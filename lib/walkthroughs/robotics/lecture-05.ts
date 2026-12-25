import { bi } from "@/components/widgets/types";
import { defineWalkthrough } from "@/lib/widgets/walkthrough";
import { DC, DC_FACTS, GEAR_FACTS, JOINT, PAIR, PWM, PWM_FACTS, STEP_FACTS, SUPPLY, TOOTHED } from "@/lib/widgets/rob-lecture-05";

/*
 * Robotics · Lecture 5 (content/subjects/robotics/lectures/05-actuators.mdx).
 * One walkthrough per heading; the scenes are in
 * components/widgets/walkthrough/scenes/robotics/lecture-05/. Every number the text quotes
 * is computed in lib/widgets/rob-lecture-05.ts, and the page's `expect` checks the facts.
 */

// ---------- What an actuator is ----------
export const actuators = defineWalkthrough({
  id: "rob5-actuators",
  title: bi("What touches the world, and what moves it", "ما يلمس العالم، وما يحرّكه"),
  analogy: bi("Your hand is the effector; the muscles in your forearm are the actuator.", "يدك هي المؤثِّر (effector)، وعضلات ساعدك هي المشغِّل (actuator)."),
  panels: [
    {
      id: "effector-actuator",
      pill: bi("Effector or actuator", "مؤثِّر أم مشغِّل"),
      heading: bi("The effector acts on the world; the actuator makes it move", "المؤثِّر يؤثّر في العالم، والمشغِّل هو ما يحرّكه"),
      points: [
        bi("An **effector** is any device that affects the environment: a wheel, a gripper.", "**المؤثِّر (effector)** هو أي جهاز يؤثّر في البيئة: عجلة أو قابض."),
        bi("An **actuator** is the mechanism that brings the action: the motor behind the wheel, the cylinder inside the gripper.", "**المشغِّل (actuator)** هو الآلية التي تُحدث الفعل: المحرك خلف العجلة، أو الأسطوانة داخل القابض."),
      ],
    },
    {
      id: "energy-source",
      pill: bi("Three energy sources", "ثلاثة مصادر للطاقة"),
      heading: bi("Air, fluid or current", "هواء أو سائل أو تيار"),
      points: [bi("An actuator turns supplied energy into motion, and it is named after that energy.", "يحوّل المشغِّل الطاقة المزوَّدة إلى حركة، ويُسمّى باسم تلك الطاقة.")],
      control: {
        label: bi("Energy", "الطاقة"),
        options: [
          { id: "pneumatic", label: bi("Pneumatic", "هوائي") },
          { id: "hydraulic", label: bi("Hydraulic", "هيدروليكي") },
          { id: "electric", label: bi("Electric", "كهربائي") },
        ],
        initial: "pneumatic",
      },
      pointsFor: {
        pneumatic: [bi("**Pneumatic**: air pressure pushes a piston. Cheap, fast, two-position motion, as in most grippers.", "**الهوائي (pneumatic)**: يدفع ضغط الهواء مكبسًا. حركة رخيصة وسريعة بين موضعين، كما في معظم القوابض.")],
        hydraulic: [bi("**Hydraulic**: fluid pressure pushes the piston. It survives where very large forces are needed in a small space.", "**الهيدروليكي (hydraulic)**: يدفع ضغط السائل المكبس. ويبقى مستخدمًا حيث نحتاج قوى كبيرة جدًا في حيّز صغير.")],
        electric: [bi("**Electric**: current turns a motor. Clean, quiet, efficient and easy to control precisely, so most robots use electric servomotors.", "**الكهربائي (electric)**: يدير التيار محركًا. نظيف وهادئ وكفء وسهل التحكم بدقة، لذلك تستخدم معظم الروبوتات محركات سيرفو كهربائية.")],
      },
    },
  ],
});

// ---------- DC motors ----------
export const dc = defineWalkthrough({
  id: "rob5-dc",
  title: bi("Inside a DC motor", "داخل محرك التيار المستمر"),
  analogy: bi("Pushing a merry-go-round: to keep it turning you must always push the side that is going past you, never the same bar all the way round.", "مثل دفع أرجوحة دوّارة: لتستمر في الدوران يجب أن تدفع دائمًا الجانب الذي يمرّ أمامك، لا القضيب نفسه طوال الدورة."),
  facts: DC_FACTS,
  panels: [
    {
      id: "parts",
      pill: bi("Parts", "الأجزاء"),
      heading: bi("Stator, rotor and commutation", "العضو الثابت والعضو الدوّار والتبديل"),
      points: [
        bi("The **stator** holds permanent magnets, which fill the air gap with a magnetic field.", "يحمل **العضو الثابت (stator)** مغانط دائمة تملأ الفجوة الهوائية بمجال مغناطيسي."),
        bi("The **rotor** carries windings around the shaft. Current reaches them through the **brushes** and the **commutator**.", "يحمل **العضو الدوّار (rotor)** ملفات حول العمود، ويصل التيار إليها عبر **الفُرَش (brushes)** و**المبدِّل (commutator)**."),
      ],
    },
    {
      id: "commutation",
      pill: bi("Commutation", "التبديل"),
      heading: bi("The current is flipped so the push never reverses", "ينعكس التيار كي لا ينعكس الدفع"),
      points: [
        bi("A wire carrying current in the field is pushed sideways: one side of the winding up, the other down. Together they turn the rotor.", "السلك الذي يحمل تيارًا داخل المجال يُدفع جانبيًا: أحد جانبي الملف إلى أعلى والآخر إلى أسفل، فيدور العضو الدوّار."),
        bi("Every half turn the commutator **reverses the current** in the winding, so whichever side is on the right is always pushed the same way.", "كل نصف دورة **يعكس المبدِّل التيار** في الملف، فيُدفع الجانب الموجود على اليمين في الاتجاه نفسه دائمًا."),
      ],
      control: {
        label: bi("Supply", "التغذية"),
        options: [
          { id: "normal", label: bi("Normal polarity", "قطبية عادية") },
          { id: "reversed", label: bi("Reversed polarity", "قطبية معكوسة") },
        ],
        initial: "normal",
      },
      pointsFor: {
        reversed: [bi("Swapping the two supply wires reverses both pushes, so the motor turns the **other way**. It changes the direction, not the speed.", "عكس سلكي التغذية يعكس الدفعتين معًا، فيدور المحرك في **الاتجاه الآخر**. وهذا يغيّر الاتجاه لا السرعة.")],
      },
    },
    {
      id: "torque",
      pill: bi("Torque from current", "العزم من التيار"),
      heading: bi("Twice the current, twice the torque", "ضعف التيار يعني ضعف العزم"),
      points: [
        bi("Torque is proportional to the rotor current: **τm = Kt · i**. Kt is the torque constant of that motor.", "يتناسب العزم مع تيار العضو الدوّار: **τm = Kt · i**، حيث Kt هو ثابت العزم لهذا المحرك."),
        bi(`With Kt = ${DC.kt} N·m/A and i = ${DC.amps} A, the torque is **${DC_FACTS.torque} N·m**.`, `عندما Kt = ${DC.kt} N·m/A و i = ${DC.amps} A يكون العزم **${DC_FACTS.torque} N·m**.`),
        bi(`At ${DC.rpm} rev/min (${DC_FACTS.omega} rad/s) the power is ${DC_FACTS.torque} × ${DC_FACTS.omega} = **${DC_FACTS.power} W**.`, `عند ${DC.rpm} rev/min (أي ${DC_FACTS.omega} rad/s) تكون القدرة ${DC_FACTS.torque} × ${DC_FACTS.omega} = **${DC_FACTS.power} W**.`),
      ],
    },
    {
      id: "load",
      pill: bi("Under load", "تحت الحمل"),
      heading: bi("More load draws more current", "كلما زاد الحمل زاد التيار"),
      points: [bi("At a given voltage the current follows the load. The motor slows a little and pulls more current to make the torque the load needs.", "عند جهد معيّن يتبع التيارُ الحملَ. يبطئ المحرك قليلًا ويسحب تيارًا أكبر ليُنتج العزم الذي يحتاجه الحمل.")],
      control: {
        label: bi("Load", "الحمل"),
        options: [
          { id: "free", label: bi("Free rotation", "دوران حر") },
          { id: "loaded", label: bi("Loaded", "محمَّل") },
          { id: "stall", label: bi("Jammed", "متوقف قسرًا") },
        ],
        initial: "free",
      },
      pointsFor: {
        free: [bi("**No load**: only a small current, enough to beat the motor's own friction, and nearly the top speed.", "**بلا حمل**: تيار صغير يكفي للتغلب على احتكاك المحرك نفسه، وسرعة تقارب القصوى.")],
        loaded: [bi("**Loaded**: slower, more current, more torque.", "**محمَّل**: أبطأ، وبتيار أكبر وعزم أكبر.")],
        stall: [bi("**Stall**: the shaft is stuck, the current is at its maximum and the power out is zero. All the input becomes heat.", "**التوقف القسري (stall)**: العمود عالق، والتيار في أقصاه، والقدرة الخارجة صفر، فتتحول الطاقة الداخلة كلها إلى حرارة.")],
      },
    },
  ],
});

// ---------- Gearing ----------
export const gears = defineWalkthrough({
  id: "rob5-gears",
  title: bi("Trading speed for force", "مقايضة السرعة بالقوة"),
  analogy: bi("Low gear on a bicycle: your legs spin fast, the wheel turns slowly, and the hill gets easier.", "السرعة المنخفضة في الدراجة: تدور ساقاك بسرعة وتدور العجلة ببطء، فيصبح صعود التل أسهل."),
  facts: GEAR_FACTS,
  panels: [
    {
      id: "lever",
      pill: bi("The idea", "الفكرة"),
      heading: bi("A gear is a lever that never runs out", "الترس رافعة لا تنتهي"),
      points: [
        bi("On a lever, force × length is the same on both sides: a small push on the long side lifts a heavy load on the short side.", "في الرافعة يكون حاصل القوة × الطول متساويًا على الجانبين: دفعة صغيرة على الجانب الطويل ترفع حملًا ثقيلًا على الجانب القصير."),
        bi("The price is distance. The long side has to move further than the load does.", "والثمن هو المسافة: على الجانب الطويل أن يتحرك مسافة أكبر من الحمل."),
      ],
    },
    {
      id: "pair",
      pill: bi("Two gears", "ترسان"),
      heading: bi(`${PAIR[0]} teeth driving ${PAIR[1]}: a ${GEAR_FACTS.pair}:1 reduction`, `${PAIR[0]} سنًّا تدير ${PAIR[1]}: تخفيض ${GEAR_FACTS.pair}:1`),
      points: [
        bi("Teeth pass the contact point at the same rate, so the bigger gear turns more slowly: **ω2 / ω1 = N1 / N2**.", "تمرّ الأسنان عند نقطة التلامس بالمعدل نفسه، فيدور الترس الأكبر أبطأ: **ω2 / ω1 = N1 / N2**."),
        bi(`Torque goes the other way: **τ2 / τ1 = N2 / N1**. Here the output has a third of the speed and about ${GEAR_FACTS.pair} times the torque.`, `والعزم عكس ذلك: **τ2 / τ1 = N2 / N1**. هنا يكون للخرج ثلث السرعة ونحو ${GEAR_FACTS.pair} أضعاف العزم.`),
        bi("Two meshed gears turn in **opposite directions**.", "الترسان المتعشّقان يدوران في **اتجاهين متعاكسين**."),
      ],
    },
    {
      id: "train",
      pill: bi("Gear train", "سلسلة تروس"),
      heading: bi(`8 → 24 → 40 → 8 → 24 is still only ${GEAR_FACTS.train}:1`, `8 → 24 → 40 → 8 → 24 تبقى ${GEAR_FACTS.train}:1 فقط`),
      points: [
        bi(`The three gears in the middle are **idlers**. Their teeth cancel, leaving driven / driver = 24 / 8 = **${GEAR_FACTS.train}:1**.`, `التروس الثلاثة في الوسط **تروس وسيطة (idlers)**. تُختصر أسنانها، فيبقى الترس المُدار / القائد = 24 / 8 = **${GEAR_FACTS.train}:1**.`),
        bi("Each contact flips the direction. Four contacts bring the driven gear back to the driver's direction.", "كل تلامس يعكس الاتجاه، وأربعة تلامسات تعيد الترس المُدار إلى اتجاه الترس القائد."),
      ],
    },
    {
      id: "backlash",
      pill: bi("Backlash", "الخلوص"),
      heading: bi("The gap between teeth is lost motion", "الفراغ بين الأسنان حركة ضائعة"),
      points: [bi("**Backlash** is the small free movement before the driven gear answers a change of direction.", "**الخلوص (backlash)** هو الحركة الحرة الصغيرة قبل أن يستجيب الترس المُدار لتغيّر الاتجاه.")],
      control: {
        label: bi("Meshing", "التعشيق"),
        options: [
          { id: "loose", label: bi("Loose", "رخو") },
          { id: "tight", label: bi("Tight", "محكم") },
        ],
        initial: "loose",
      },
      pointsFor: {
        loose: [bi("The driver moves back across the gap first, and only then does the driven tooth move.", "يتحرك السنّ القائد عائدًا عبر الفراغ أولًا، وبعدها فقط يتحرك السنّ المُدار.")],
        tight: [bi("**Tight meshing** shrinks the gap, but it adds friction, wear and heat, and the gears can bind.", "**التعشيق المحكم** يقلّص الفراغ، لكنه يزيد الاحتكاك والتآكل والحرارة، وقد تعلق التروس.")],
      },
    },
  ],
});

// ---------- Stepper motors ----------
export const stepper = defineWalkthrough({
  id: "rob5-stepper",
  title: bi("One pulse, one step", "نبضة واحدة، خطوة واحدة"),
  analogy: bi("Climbing stairs in the dark: you know the floor by counting steps, and you are lost if you trip on one.", "كصعود الدرج في الظلام: تعرف الطابق بعدّ الدرجات، وتضيع إن تعثّرت في واحدة."),
  facts: STEP_FACTS,
  panels: [
    {
      id: "four-coils",
      pill: bi("Four coils", "أربعة ملفات"),
      heading: bi("Coils switch on in turn and pull the magnet round", "تعمل الملفات بالتتابع فتجذب المغناطيس حول المحور"),
      points: [
        bi("A DC motor has one electromagnet; a stepper has **many**. Turning them on and off in sequence turns the shaft.", "لمحرك DC مغناطيس كهربائي واحد، أما المحرك الخطوي (stepper) فله **عدة** مغانط. وتشغيلها وإطفاؤها بالتتابع يدير العمود."),
        bi(`The angle per pulse is the **step angle**. With four coils and one magnet it is 90°, so ${STEP_FACTS.simple} pulses make a full turn.`, `الزاوية لكل نبضة هي **زاوية الخطوة (step angle)**. مع أربعة ملفات ومغناطيس واحد تساوي 90°، فتكمل ${STEP_FACTS.simple} نبضات دورة كاملة.`),
      ],
    },
    {
      id: "toothed",
      pill: bi("Toothed disc", "القرص المسنّن"),
      heading: bi("Teeth turn 90° jumps into small steps", "الأسنان تحوّل قفزات 90° إلى خطوات صغيرة"),
      points: [
        bi("A **gear-shaped toothed steel disc** replaces the magnet. Only one coil's teeth line up at a time, and the next coil is a quarter of a tooth away.", "يحلّ **قرص فولاذي مسنّن على شكل ترس** محل المغناطيس. تصطفّ أسنان ملف واحد فقط في كل مرة، ويبعد الملف التالي ربع سنّ."),
        bi(`${TOOTHED.teeth} teeth × ${TOOTHED.coils} steps = **${STEP_FACTS.toothed} steps** a turn, so each step is 360° / ${STEP_FACTS.toothed} = **${STEP_FACTS.toothedAngle}°**.`, `${TOOTHED.teeth} سنًّا × ${TOOTHED.coils} خطوات = **${STEP_FACTS.toothed} خطوة** في الدورة، فتكون كل خطوة 360° / ${STEP_FACTS.toothed} = **${STEP_FACTS.toothedAngle}°**.`),
      ],
    },
    {
      id: "open-loop",
      pill: bi("Open loop", "حلقة مفتوحة"),
      heading: bi("The controller counts pulses; nobody checks the shaft", "المتحكِّم يعدّ النبضات، ولا أحد يتحقق من العمود"),
      points: [bi("Position comes from the number of pulses sent, not from a sensor. That is **open-loop** control.", "يأتي الموضع من عدد النبضات المرسلة لا من مستشعر. وهذا هو التحكم **بحلقة مفتوحة (open loop)**.")],
      control: {
        label: bi("Load", "الحمل"),
        options: [
          { id: "known", label: bi("Within its torque", "ضمن عزمه") },
          { id: "heavy", label: bi("Too heavy", "أثقل من اللازم") },
        ],
        initial: "known",
      },
      pointsFor: {
        known: [bi("While no step is missed, the count and the shaft agree, with no sensor to buy or wire.", "ما دامت لا تضيع أي خطوة يتطابق العدّ والعمود، من دون مستشعر يُشترى أو يُوصَّل.")],
        heavy: [bi("Too much load makes the rotor **miss steps**. The controller doesn't know, and every later position is wrong by the same amount.", "الحمل الزائد يجعل العضو الدوّار **يفوّت خطوات**. لا يعلم المتحكِّم بذلك، فيصبح كل موضع لاحق خاطئًا بالمقدار نفسه.")],
      },
    },
  ],
});

// ---------- Servo motors ----------
export const servo = defineWalkthrough({
  id: "rob5-servo",
  title: bi("A motor that knows where it is", "محرك يعرف أين هو"),
  analogy: bi("Holding a tap with your hand in the water: you feel the temperature and keep correcting until it is right.", "كضبط الصنبور ويدك في الماء: تشعر بالحرارة وتواصل التصحيح حتى تصبح مناسبة."),
  panels: [
    {
      id: "inside",
      pill: bi("Inside", "من الداخل"),
      heading: bi("Motor, gears, sensor and control in one case", "محرك وتروس ومستشعر وتحكم في علبة واحدة"),
      points: [
        bi("A servo has three goals: **gear reduction**, a **position sensor** and **position control**.", "للسيرفو ثلاثة أهداف: **تخفيض بالتروس**، و**مستشعر موضع**، و**تحكم في الموضع**."),
        bi("The output shaft also turns a **potentiometer**. Its resistance tells the control circuit where the shaft is.", "يدير عمود الخرج أيضًا **مقياس جهد (potentiometer)**، وتخبر مقاومته دائرة التحكم بموضع العمود."),
      ],
    },
    {
      id: "correct",
      pill: bi("Closed loop", "حلقة مغلقة"),
      heading: bi("Knock it, and it comes back", "ادفعه فيعود"),
      points: [
        bi("The circuit compares the target with the potentiometer and drives the motor until the **error is zero**.", "تقارن الدائرة الهدف بقراءة مقياس الجهد، وتدير المحرك حتى يصبح **الخطأ صفرًا**."),
        bi("If something knocks the arm, the error is no longer zero, so the motor pushes back. This is **closed-loop** control.", "إذا دُفعت الذراع لم يعد الخطأ صفرًا، فيعيدها المحرك. وهذا هو التحكم **بحلقة مغلقة (closed loop)**."),
      ],
    },
    {
      id: "pulse",
      pill: bi("The signal wire", "سلك الإشارة"),
      heading: bi("The width of the pulse names the position", "عرض النبضة يحدد الموضع"),
      points: [bi("Two wires carry 0 V and 5 V. The third carries a **pulse about every 20 ms**, and only its width matters.", "يحمل سلكان 0 V و 5 V، ويحمل الثالث **نبضة كل 20 ms تقريبًا**، والمهم هو عرضها فقط.")],
      control: {
        label: bi("Pulse width", "عرض النبضة"),
        options: [
          { id: "1", label: bi("1 ms", "1 ms") },
          { id: "1.5", label: bi("1.5 ms", "1.5 ms") },
          { id: "2", label: bi("2 ms", "2 ms") },
        ],
        initial: "1.5",
      },
      pointsFor: {
        "1": [bi("About 1 ms sends the servo to **one end** of its travel.", "نحو 1 ms يرسل السيرفو إلى **أحد طرفي** مداه.")],
        "1.5": [bi("1.5 ms is the **centre** of travel.", "1.5 ms هو **منتصف** المدى.")],
        "2": [bi("About 2 ms sends it to **the other end**.", "نحو 2 ms يرسله إلى **الطرف الآخر**.")],
      },
    },
  ],
});

// ---------- PWM ----------
export const pwm = defineWalkthrough({
  id: "rob5-pwm",
  title: bi("A dimmer made of on and off", "التحكم في الجهد بالتشغيل والإطفاء"),
  analogy: bi("Flicking a light switch so fast that the room looks half as bright.", "كتشغيل مفتاح الإضاءة وإطفائه بسرعة تجعل الغرفة تبدو بنصف سطوعها."),
  facts: PWM_FACTS,
  panels: [
    {
      id: "duty",
      pill: bi("Duty cycle", "دورة التشغيل"),
      heading: bi("The share of time on sets the voltage", "نسبة زمن التشغيل تحدد الجهد"),
      points: [bi(`An output pin is only on or off. Switch it quickly and the motor sees the average: **duty cycle × supply**, here with ${SUPPLY} V.`, `مخرج المتحكِّم إما يعمل أو مطفأ. بدّله بسرعة فيرى المحرك المتوسط: **دورة التشغيل × جهد التغذية**، وهو هنا ${SUPPLY} V.`)],
      control: {
        label: bi("Duty cycle", "دورة التشغيل"),
        options: [
          { id: "10", label: bi("10%", "10%") },
          { id: "50", label: bi("50%", "50%") },
          { id: "90", label: bi("90%", "90%") },
        ],
        initial: "50",
      },
      pointsFor: {
        "10": [bi(`10% of ${SUPPLY} V is **${PWM_FACTS.v10} V**: the motor turns slowly.`, `10% من ${SUPPLY} V تساوي **${PWM_FACTS.v10} V**: يدور المحرك ببطء.`)],
        "50": [bi(`50% of ${SUPPLY} V is **${PWM_FACTS.v50} V**: half the supply.`, `50% من ${SUPPLY} V تساوي **${PWM_FACTS.v50} V**: نصف جهد التغذية.`)],
        "90": [bi(`90% of ${SUPPLY} V is **${PWM_FACTS.v90} V**: nearly full speed.`, `90% من ${SUPPLY} V تساوي **${PWM_FACTS.v90} V**: سرعة شبه كاملة.`)],
      },
    },
    {
      id: "on-time",
      pill: bi("Worked example", "مثال محلول"),
      heading: bi(`${PWM.want} V from a ${PWM.supply} V supply`, `${PWM.want} V من تغذية ${PWM.supply} V`),
      points: [
        bi(`Duty cycle = ${PWM.want} / ${PWM.supply} = **${PWM_FACTS.duty}%**.`, `دورة التشغيل = ${PWM.want} / ${PWM.supply} = **${PWM_FACTS.duty}%**.`),
        bi(`At ${PWM.khz} kHz one cycle lasts ${PWM_FACTS.period} µs, so the switch is on for ${PWM_FACTS.duty}% of it: **${PWM_FACTS.on} µs**.`, `عند ${PWM.khz} kHz تستغرق الدورة ${PWM_FACTS.period} µs، فيعمل المفتاح ${PWM_FACTS.duty}% منها: **${PWM_FACTS.on} µs**.`),
      ],
    },
  ],
});

// ---------- Choosing a motor ----------
export const choose = defineWalkthrough({
  id: "rob5-choose",
  title: bi("Which motor for which job", "أي محرك لأي مهمة"),
  panels: [
    {
      id: "loops",
      pill: bi("Who knows the angle?", "من يعرف الزاوية؟"),
      heading: bi("The feedback path is the whole difference", "مسار التغذية الراجعة هو الفرق كله"),
      points: [bi("Follow the command from the controller to the shaft, and look for an arrow coming back.", "تتبّع الأمر من المتحكِّم إلى العمود، وابحث عن سهم راجع.")],
      control: {
        label: bi("Motor", "المحرك"),
        options: [
          { id: "dc", label: bi("DC", "DC") },
          { id: "stepper", label: bi("Stepper", "خطوي") },
          { id: "servo", label: bi("Servo", "سيرفو") },
        ],
        initial: "dc",
      },
      pointsFor: {
        dc: [bi("**DC motor**: turns current into torque, and nothing tells it where it is. It can turn for ever.", "**محرك DC**: يحوّل التيار إلى عزم، ولا شيء يخبره بموضعه. ويمكنه الدوران بلا توقف.")],
        stepper: [bi("**Stepper**: open loop with many coils. The position is assumed from the pulses.", "**الخطوي (stepper)**: حلقة مفتوحة وملفات كثيرة. يُفترض الموضع من عدد النبضات.")],
        servo: [bi("**Servo**: a DC motor with position control. The feedback closes the loop.", "**السيرفو (servo)**: محرك DC مع تحكم في الموضع. والتغذية الراجعة تغلق الحلقة.")],
      },
    },
    {
      id: "axes",
      pill: bi("Four axes, one robot", "أربعة محاور وروبوت واحد"),
      heading: bi("A small arm on a wheeled base", "ذراع صغيرة على قاعدة بعجلات"),
      points: [bi(`Whatever the motor, a gearbox usually follows it. A ${JOINT.motorRpm} rev/min motor on a ${JOINT.jointRpm} rev/min joint needs ${GEAR_FACTS.joint}:1.`, `أيًا كان المحرك، يتبعه عادةً صندوق تروس. فمحرك بسرعة ${JOINT.motorRpm} rev/min على مفصل بسرعة ${JOINT.jointRpm} rev/min يحتاج ${GEAR_FACTS.joint}:1.`)],
      control: {
        label: bi("Axis", "المحور"),
        options: [
          { id: "wheels", label: bi("Wheels", "العجلات") },
          { id: "shoulder", label: bi("Shoulder", "الكتف") },
          { id: "gripper", label: bi("Gripper", "القابض") },
          { id: "turret", label: bi("Camera turret", "برج الكاميرا") },
        ],
        initial: "wheels",
      },
      pointsFor: {
        wheels: [bi("**Geared DC motor + PWM**: continuous rotation at a controlled speed. A hobby servo can't turn for ever.", "**محرك DC بتروس + PWM**: دوران مستمر بسرعة متحكَّم فيها. سيرفو الهواة لا يستطيع الدوران باستمرار.")],
        shoulder: [bi("**Servo**: a bounded angle that must be held against gravity and corrected when pushed.", "**سيرفو**: زاوية محدودة يجب تثبيتها ضد الجاذبية وتصحيحها عند الدفع.")],
        gripper: [bi("**Servo** with its torque limited, so the fingers hold the part without crushing it.", "**سيرفو** مع تحديد عزمه، فتمسك الأصابع القطعة دون سحقها.")],
        turret: [bi("**Stepper**: a light, known load that moves to exact angles, with holding torque to keep it still.", "**خطوي (stepper)**: حمل خفيف ومعروف ينتقل إلى زوايا دقيقة، مع عزم تثبيت يبقيه ساكنًا.")],
      },
    },
  ],
});

export const all = [actuators, dc, gears, stepper, servo, pwm, choose] as const;
