import { bi } from "@/components/widgets/types";
import { defineWalkthrough } from "@/lib/widgets/walkthrough";
import { MATRIX_FACTS, PLANAR_FACTS, REACH } from "@/lib/widgets/rob-lecture-07";

/*
 * Robotics · Lectures 7 & 8 (content/subjects/robotics/lectures/07-robot-kinematics-ii.mdx).
 * One walkthrough per heading; the scenes are in
 * components/widgets/walkthrough/scenes/robotics/lecture-07/. The arms are drawn from the
 * real D-H matrices in lib/widgets/rob-lecture-07.ts, and the page's `expect` checks the facts.
 */

// ---------- The forward kinematics problem ----------
export const fkp = defineWalkthrough({
  id: "rob7-fkp",
  title: bi("From joint values to the hand", "من قيم المفاصل إلى اليد"),
  analogy: bi("Directions passed along a line of people: each one only knows the way to the next, yet the chain leads from the first to the last.", "إرشادات تنتقل عبر صف من الناس: كل شخص يعرف الطريق إلى التالي فقط، ومع ذلك تقود السلسلة من الأول إلى الأخير."),
  panels: [
    {
      id: "given-find",
      pill: bi("Given and find", "المعطى والمطلوب"),
      heading: bi("Joint values in, one hand pose out", "تدخل قيم المفاصل فيخرج وضع واحد لليد"),
      points: [
        bi("**Given** the joint variables, **find** the position and orientation of the hand in the base frame.", "**المعطى** متغيرات المفاصل، و**المطلوب** موضع اليد واتجاهها في إطار القاعدة."),
        bi("Choose other joint values: the hand moves, but there is always exactly one answer.", "اختر قيمًا أخرى للمفاصل: تتحرك اليد، لكن هناك دائمًا إجابة واحدة بالضبط."),
      ],
      control: {
        label: bi("Joint values", "قيم المفاصل"),
        options: [
          { id: "one", label: bi("Set 1", "المجموعة 1") },
          { id: "two", label: bi("Set 2", "المجموعة 2") },
          { id: "three", label: bi("Set 3", "المجموعة 3") },
        ],
        initial: "one",
      },
    },
    {
      id: "cancel",
      pill: bi("Multiply along the chain", "اضرب على طول السلسلة"),
      heading: bi("The inner indices cancel", "الأدلة الداخلية تُختصر"),
      points: [
        bi("Each link contributes one matrix. Multiply them from the base outward: ⁰T₁ · ¹T₂ · … · ⁵T₆ = **⁰T₆**.", "تساهم كل وصلة بمصفوفة واحدة. اضربها من القاعدة إلى الخارج: ⁰T₁ · ¹T₂ · … · ⁵T₆ = **⁰T₆**."),
        bi("You may group them: ⁰T₆ = **⁰T₃ · ³T₆**. In a six-axis arm the first three joints position the wrist and the last three orient the tool.", "ويمكنك تجميعها: ⁰T₆ = **⁰T₃ · ³T₆**. في الذراع ذات المحاور الستة تضع المفاصل الثلاثة الأولى الرسغ في مكانه، وتوجّه الثلاثة الأخيرة الأداة."),
      ],
    },
    {
      id: "steps",
      pill: bi("Five steps", "خمس خطوات"),
      heading: bi("The same five steps for every arm", "الخطوات الخمس نفسها لكل ذراع"),
      points: [bi("Everything after step 2 is routine arithmetic. If the frames are placed wrongly, the rest is wrong too, so take your time there.", "كل ما بعد الخطوة 2 حساب روتيني. وإذا وُضعت الإطارات خطأً أخطأ كل ما بعدها، فخذ وقتك هناك.")],
    },
  ],
});

// ---------- Attaching the frames ----------
export const frames = defineWalkthrough({
  id: "rob7-frames",
  title: bi("Where each frame goes", "أين يوضع كل إطار"),
  analogy: bi("Everyone who draws a map puts north at the top. The rule is a convention, but because everyone follows it the maps can be compared.", "كل من يرسم خريطة يضع الشمال في الأعلى. القاعدة مجرد اصطلاح، لكن اتباع الجميع لها يجعل الخرائط قابلة للمقارنة."),
  panels: [
    {
      id: "rules",
      pill: bi("Three rules", "ثلاث قواعد"),
      heading: bi("Place z first, then x, and y follows", "ضع z أولًا ثم x، وتأتي y بعدهما"),
      points: [bi("Work through the rules in this order for every link.", "طبّق القواعد بهذا الترتيب لكل وصلة.")],
      control: {
        label: bi("Rule", "القاعدة"),
        options: [
          { id: "z", label: bi("1. z axis", "1. المحور z") },
          { id: "x", label: bi("2. x axis", "2. المحور x") },
          { id: "y", label: bi("3. y axis", "3. المحور y") },
        ],
        initial: "z",
      },
      pointsFor: {
        z: [bi("**zᵢ₋₁ lies along the axis of joint i.** The numbers are one apart: joint 1 has z₀, joint 2 has z₁.", "**يقع zᵢ₋₁ على محور المفصل i.** الفرق بين الرقمين واحد: للمفصل 1 المحور z₀ وللمفصل 2 المحور z₁.")],
        x: [bi("**xᵢ is normal to zᵢ₋₁** and points away from it, along the link.", "**xᵢ عمودي على zᵢ₋₁** ويشير بعيدًا عنه على امتداد الوصلة.")],
        y: [bi("**yᵢ completes the right-handed frame.** No D-H parameter uses it, so many drawings leave it out.", "**yᵢ يكمل الإطار بقاعدة اليد اليمنى.** لا يستخدمه أي من معاملات D-H، لذلك تحذفه رسوم كثيرة.")],
      },
    },
    {
      id: "cases",
      pill: bi("Three cases for x", "ثلاث حالات للمحور x"),
      heading: bi("How the two z axes lie decides where x goes", "وضع محوري z يحدد مكان x"),
      points: [bi("Look at zᵢ₋₁ and zᵢ together before you draw xᵢ.", "انظر إلى zᵢ₋₁ و zᵢ معًا قبل رسم xᵢ.")],
      control: {
        label: bi("The z axes are", "محورا z"),
        options: [
          { id: "skew", label: bi("Not coplanar", "غير مستويين") },
          { id: "parallel", label: bi("Parallel", "متوازيان") },
          { id: "intersecting", label: bi("Intersecting", "متقاطعان") },
        ],
        initial: "skew",
      },
      pointsFor: {
        skew: [bi("There is exactly **one common normal**. xᵢ lies along it, and Oᵢ is where it meets zᵢ.", "يوجد **عمود مشترك واحد** بالضبط. يقع xᵢ عليه، و Oᵢ هي نقطة التقائه مع zᵢ.")],
        parallel: [bi("There are **many common normals**. Choose the one through Oᵢ₋₁, and then **d = 0**.", "توجد **أعمدة مشتركة كثيرة**. اختر العمود المار بـ Oᵢ₋₁، فيصبح **d = 0**.")],
        intersecting: [bi("xᵢ is normal to the **plane of the two axes**, and Oᵢ is at their intersection, so **a = 0**.", "يكون xᵢ عموديًا على **مستوى المحورين**، و Oᵢ عند تقاطعهما، فيصبح **a = 0**.")],
      },
    },
    {
      id: "ends",
      pill: bi("First and last", "الأول والأخير"),
      heading: bi("The two ends leave you some choice", "الطرفان يتركان لك بعض الاختيار"),
      points: [
        bi("**Frame 0**: only z₀ is fixed, along joint 1. Choose x₀ and y₀ so that the numbers come out simple.", "**الإطار 0**: المحور z₀ وحده محدد، على المفصل 1. اختر x₀ و y₀ بحيث تكون الأرقام بسيطة."),
        bi("**Frame n**: there is no joint after it. Take zₙ parallel to zₙ₋₁ and put Oₙ at the centre of the end effector.", "**الإطار n**: لا مفصل بعده. اجعل zₙ موازيًا لـ zₙ₋₁ وضع Oₙ في مركز المؤثِّر النهائي."),
      ],
    },
  ],
});

// ---------- The four parameters ----------
export const parameters = defineWalkthrough({
  id: "rob7-parameters",
  title: bi("Four numbers per joint", "أربعة أرقام لكل مفصل"),
  analogy: bi("Reaching a flat in a tower: face the right way, take the lift, walk down the corridor, then turn to face the door.", "مثل الوصول إلى شقة في برج: توجّه إلى الجهة الصحيحة، اصعد بالمصعد، امشِ في الممر، ثم استدر نحو الباب."),
  panels: [
    {
      id: "moves",
      pill: bi("Four moves", "أربع حركات"),
      heading: bi("Carry frame i−1 onto frame i", "انقل الإطار i−1 حتى ينطبق على الإطار i"),
      points: [bi("Two moves are made about and along **z**, then two about and along **x**.", "حركتان حول **z** وعلى امتداده، ثم حركتان حول **x** وعلى امتداده.")],
      control: {
        label: bi("Move", "الحركة"),
        options: [
          { id: "theta", label: bi("1. θ", "1. θ") },
          { id: "d", label: bi("2. d", "2. d") },
          { id: "a", label: bi("3. a", "3. a") },
          { id: "alpha", label: bi("4. α", "4. α") },
        ],
        initial: "theta",
      },
      pointsFor: {
        theta: [bi("**θᵢ, joint angle**: turn about zᵢ₋₁ until xᵢ₋₁ points the same way as xᵢ.", "**θᵢ زاوية المفصل**: دوران حول zᵢ₋₁ حتى يصبح xᵢ₋₁ في اتجاه xᵢ.")],
        d: [bi("**dᵢ, link offset**: slide along zᵢ₋₁ up to the common normal.", "**dᵢ إزاحة الوصلة**: انزلاق على امتداد zᵢ₋₁ حتى العمود المشترك.")],
        a: [bi("**aᵢ, link length**: slide along xᵢ to the origin of frame i.", "**aᵢ طول الوصلة**: انزلاق على امتداد xᵢ حتى نقطة أصل الإطار i.")],
        alpha: [bi("**αᵢ, link twist**: turn about xᵢ until zᵢ₋₁ points the same way as zᵢ.", "**αᵢ التواء الوصلة**: دوران حول xᵢ حتى يصبح zᵢ₋₁ في اتجاه zᵢ.")],
      },
    },
    {
      id: "variable",
      pill: bi("Which one varies", "أيها يتغير"),
      heading: bi("Exactly one of the four changes when the joint moves", "يتغير واحد فقط من الأربعة عندما يتحرك المفصل"),
      points: [bi("a and α are built into the metal of the link. They **never** change.", "a و α جزء من تصميم الوصلة المعدني، ولا يتغيران **أبدًا**.")],
      control: {
        label: bi("Joint", "المفصل"),
        options: [
          { id: "revolute", label: bi("Revolute", "دوّار") },
          { id: "prismatic", label: bi("Prismatic", "منزلق") },
        ],
        initial: "revolute",
      },
      pointsFor: {
        revolute: [bi("**Revolute**: θ is the joint variable, and d is constant.", "**الدوّار (revolute)**: θ هو متغير المفصل، و d ثابت.")],
        prismatic: [bi("**Prismatic**: d is the joint variable, and θ is constant.", "**المنزلق (prismatic)**: d هو متغير المفصل، و θ ثابت.")],
      },
    },
  ],
});

// ---------- The matrix ----------
export const matrix = defineWalkthrough({
  id: "rob7-matrix",
  title: bi("One row becomes one matrix", "كل صف يصبح مصفوفة"),
  analogy: bi("A recipe card: the steps never change, and you only fill in the four quantities.", "مثل بطاقة وصفة: الخطوات لا تتغير، وأنت تملأ الكميات الأربع فقط."),
  facts: MATRIX_FACTS,
  panels: [
    {
      id: "build",
      pill: bi("Built from four moves", "مبنية من أربع حركات"),
      heading: bi("The D-H matrix is the four moves multiplied", "مصفوفة D-H هي حاصل ضرب الحركات الأربع"),
      points: [
        bi("Rot(z, θ) · Trans(0, 0, d) · Trans(a, 0, 0) · Rot(x, α) gives this single matrix.", "ناتج Rot(z, θ) · Trans(0, 0, d) · Trans(a, 0, 0) · Rot(x, α) هو هذه المصفوفة الواحدة."),
        bi("Substitute one row of the table to get one matrix. C is cosine and S is sine.", "عوّض بصف واحد من الجدول لتحصل على مصفوفة واحدة. C هو جيب التمام و S هو الجيب."),
      ],
    },
    {
      id: "read",
      pill: bi("Read the answer", "قراءة الناتج"),
      heading: bi("What the final matrix tells you", "ماذا تخبرك المصفوفة النهائية"),
      points: [bi("This is ⁰T₃ of an arm that turns, lifts and reaches out, at θ₁ = 30°.", "هذه ⁰T₃ لذراع تدور وترتفع وتمتد، عند θ₁ = 30°.")],
      control: {
        label: bi("Read", "اقرأ"),
        options: [
          { id: "position", label: bi("Column 4", "العمود 4") },
          { id: "approach", label: bi("Column 3", "العمود 3") },
        ],
        initial: "position",
      },
      pointsFor: {
        position: [bi(`**Column 4 is the position** of the hand in the base frame: ${MATRIX_FACTS.position}.`, `**العمود 4 هو موضع** اليد في إطار القاعدة: ${MATRIX_FACTS.position}.`)],
        approach: [bi("**Column 3 is the hand's z axis**, the approach direction. Here it is horizontal: the hand reaches sideways.", "**العمود 3 هو المحور z لليد**، أي اتجاه الاقتراب. وهو هنا أفقي: تمتد اليد جانبيًا.")],
      },
    },
  ],
});

// ---------- The planar arm ----------
export const planarArm = defineWalkthrough({
  id: "rob7-planar",
  title: bi("A two-link arm from start to finish", "ذراع بوصلتين من البداية إلى النهاية"),
  analogy: bi("Your upper arm and forearm on a table top: bending the elbow swings the hand, but turning the shoulder swings everything.", "مثل العضد والساعد على سطح طاولة: ثني المرفق يحرّك اليد، أما تدوير الكتف فيحرّك كل شيء."),
  facts: PLANAR_FACTS,
  panels: [
    {
      id: "table",
      pill: bi("Frames and table", "الإطارات والجدول"),
      heading: bi("Two joints, two rows", "مفصلان وصفّان"),
      points: [
        bi("Both z axes point out of the page, so they are parallel: **α = 0** and **d = 0**.", "محورا z يخرجان من الصفحة، فهما متوازيان: **α = 0** و **d = 0**."),
        bi("Each x runs along its link, so **a** is the link length. Only θ₁ and θ₂ vary.", "يمتد كل x على وصلته، فيكون **a** هو طول الوصلة. ولا يتغير إلا θ₁ و θ₂."),
      ],
    },
    {
      id: "multiply",
      pill: bi("Multiply", "الضرب"),
      heading: bi("The angles add up along the arm", "تُجمع الزوايا على طول الذراع"),
      points: [
        bi("⁰T₂ = ¹T₂ placed on the end of ⁰T₁. The second link points at **θ₁ + θ₂**, measured from the base.", "⁰T₂ هي ¹T₂ مضافة عند نهاية ⁰T₁. تشير الوصلة الثانية إلى الزاوية **θ₁ + θ₂** مقيسة من القاعدة."),
        bi("So x = L₁C₁ + L₂C₁₂ and y = L₁S₁ + L₂S₁₂.", "إذن x = L₁C₁ + L₂C₁₂ و y = L₁S₁ + L₂S₁₂."),
      ],
    },
    {
      id: "numbers",
      pill: bi("With numbers", "بالأرقام"),
      heading: bi(`L₁ = ${REACH.l1} mm, L₂ = ${REACH.l2} mm, θ₁ = ${REACH.t1}°`, `L₁ = ${REACH.l1} mm و L₂ = ${REACH.l2} mm و θ₁ = ${REACH.t1}°`),
      points: [bi(`The hand can only be between ${PLANAR_FACTS.nearest} and ${PLANAR_FACTS.farthest} mm from the base.`, `لا يمكن أن تبعد اليد عن القاعدة إلا بين ${PLANAR_FACTS.nearest} و ${PLANAR_FACTS.farthest} mm.`)],
      control: {
        label: bi("θ₂", "θ₂"),
        options: [
          { id: "45", label: bi("45°", "45°") },
          { id: "0", label: bi("0°, straight", "0°، ممدودة") },
          { id: "180", label: bi("180°, folded", "180°، مطوية") },
        ],
        initial: "45",
      },
      pointsFor: {
        "45": [bi(`The hand is at (${PLANAR_FACTS.x}, ${PLANAR_FACTS.y}) mm, pointing at ${PLANAR_FACTS.angle}°, and ${PLANAR_FACTS.distance} mm away.`, `اليد عند (${PLANAR_FACTS.x}, ${PLANAR_FACTS.y}) mm وتشير إلى ${PLANAR_FACTS.angle}° وعلى بعد ${PLANAR_FACTS.distance} mm.`)],
        "0": [bi("Fully stretched. This is a **singularity**: for a moment no joint can move the hand straight outward.", "ممدودة بالكامل. هذه **نقطة تفرّد (singularity)**: لا يستطيع أي مفصل في هذه اللحظة تحريك اليد إلى الخارج مباشرةً.")],
        "180": [bi("Folded back on itself: the nearest the hand can get.", "مطوية على نفسها: أقرب ما يمكن أن تصل إليه اليد.")],
      },
    },
  ],
});

// ---------- Three more arms ----------
export const arms = defineWalkthrough({
  id: "rob7-arms",
  title: bi("Read the table off the drawing", "استخرج الجدول من الرسم"),
  analogy: bi("Three different buildings, one kind of floor plan.", "ثلاثة مبانٍ مختلفة ونوع واحد من المخططات."),
  panels: [
    {
      id: "rrr",
      pill: bi("Three revolute", "ثلاثة مفاصل دوّارة"),
      heading: bi("Base, shoulder and elbow", "القاعدة والكتف والمرفق"),
      points: [
        bi("z₀ is vertical and z₁ is horizontal, and they meet: **α₁ = 90°** and **a = 0** in the first row.", "z₀ رأسي و z₁ أفقي ويتقاطعان: **α₁ = 90°** و **a = 0** في الصف الأول."),
        bi("z₁, z₂ and z₃ are parallel, so the last two rows look exactly like the planar arm.", "z₁ و z₂ و z₃ متوازية، فيشبه الصفان الأخيران الذراع المستوية تمامًا."),
      ],
    },
    {
      id: "rpp",
      pill: bi("Turn, lift, reach", "دوران ورفع وامتداد"),
      heading: bi("One revolute and two prismatic joints", "مفصل دوّار ومفصلان منزلقان"),
      points: [
        bi("Joints 2 and 3 slide, so the variables are **θ₁, d₂ and d₃**.", "المفصلان 2 و 3 ينزلقان، فالمتغيرات هي **θ₁ و d₂ و d₃**."),
        bi("The lift is along z₁ and the reach along z₂. The −90° twist turns one into the other.", "الرفع على امتداد z₁ والامتداد على z₂. والالتواء −90° يحوّل أحدهما إلى الآخر."),
      ],
    },
    {
      id: "rrp",
      pill: bi("Turn, turn, slide", "دوران ودوران وانزلاق"),
      heading: bi("Two revolute joints and a sliding hand", "مفصلان دوّاران ويد منزلقة"),
      points: [
        bi("z₂ must lie along the slide, so x₂ stands **across** the second link, not along it.", "يجب أن يقع z₂ على امتداد الانزلاق، لذلك يكون x₂ **عموديًا** على الوصلة الثانية لا على امتدادها."),
        bi("That puts θ₂ in the table **90° ahead** of the angle at which the link itself points.", "وهذا يجعل θ₂ في الجدول **متقدمة 90°** على الزاوية التي تشير إليها الوصلة نفسها."),
      ],
    },
  ],
});

export const all = [fkp, frames, parameters, matrix, planarArm, arms] as const;
