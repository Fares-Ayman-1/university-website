import { bi } from "@/components/widgets/types";
import { defineWalkthrough } from "@/lib/widgets/walkthrough";
import { FRAME_FACTS, HOMOGENEOUS_FACTS, INVERSE_FACTS, ROTATION_FACTS, SHIFT, TURN, vec, INV } from "@/lib/widgets/rob-lecture-06";

/*
 * Robotics · Lecture 6 (content/subjects/robotics/lectures/06-robot-kinematics-i.mdx).
 * One walkthrough per heading; the scenes are in
 * components/widgets/walkthrough/scenes/robotics/lecture-06/. Every number is computed in
 * lib/widgets/rob-lecture-06.ts, and the page's `expect` checks the facts.
 */

// ---------- What kinematics is ----------
export const kinematics = defineWalkthrough({
  id: "rob6-kinematics",
  title: bi("Motion as pure geometry", "الحركة كهندسة خالصة"),
  analogy: bi("A map tells you where the road goes and never asks how heavy your car is.", "الخريطة تخبرك إلى أين يذهب الطريق، ولا تسألك أبدًا عن وزن سيارتك."),
  panels: [
    {
      id: "geometry",
      pill: bi("No forces", "بلا قوى"),
      heading: bi("Where and how fast, never how hard", "أين وبأي سرعة، لا بأي قوة"),
      points: [bi("The same motion can be studied in two ways.", "يمكن دراسة الحركة نفسها بطريقتين.")],
      control: {
        label: bi("Study", "الدراسة"),
        options: [
          { id: "kinematics", label: bi("Kinematics", "علم الحركة") },
          { id: "dynamics", label: bi("Dynamics", "الديناميكا") },
        ],
        initial: "kinematics",
      },
      pointsFor: {
        kinematics: [bi("**Kinematics** treats motion without regard to the forces that cause it: position, velocity, acceleration.", "**علم الحركة (kinematics)** يدرس الحركة دون النظر إلى القوى المسبِّبة لها: الموضع والسرعة والتسارع.")],
        dynamics: [bi("**Dynamics** adds the causes: forces, torques, masses and inertias. This lecture leaves them out.", "**الديناميكا (dynamics)** تضيف الأسباب: القوى والعزوم والكتل والقصور الذاتي. وهذه المحاضرة لا تتناولها.")],
      },
    },
    {
      id: "chain",
      pill: bi("Links and joints", "الوصلات والمفاصل"),
      heading: bi("Each joint adds one degree of freedom", "كل مفصل يضيف درجة حرية واحدة"),
      points: [
        bi("A manipulator is a **kinematic chain**: rigid links connected by joints.", "ذراع الروبوت **سلسلة حركية (kinematic chain)**: وصلات صلبة تربطها مفاصل."),
        bi("A **revolute** joint turns. A **prismatic** joint slides. Each allows a single degree of freedom between its two links.", "المفصل **الدوّار (revolute)** يدور، والمفصل **المنزلق (prismatic)** ينزلق. وكل منهما يسمح بدرجة حرية واحدة بين وصلتيه."),
      ],
    },
    {
      id: "problems",
      pill: bi("Forward and inverse", "الأمامية والعكسية"),
      heading: bi("Two questions, asked in opposite directions", "سؤالان في اتجاهين متعاكسين"),
      points: [bi("A robot controller answers both, continuously.", "يجيب متحكِّم الروبوت عن السؤالين باستمرار.")],
      control: {
        label: bi("Question", "السؤال"),
        options: [
          { id: "forward", label: bi("Forward", "أمامية") },
          { id: "inverse", label: bi("Inverse", "عكسية") },
          { id: "far", label: bi("Inverse, too far", "عكسية، بعيد جدًا") },
        ],
        initial: "forward",
      },
      pointsFor: {
        forward: [bi("**Forward**: the joint values are given. Where is the hand? There is always exactly one answer.", "**الأمامية (forward)**: قيم المفاصل معطاة. أين اليد؟ هناك دائمًا إجابة واحدة بالضبط.")],
        inverse: [bi("**Inverse**: the hand position is given. What are the joint values? Here two different arm shapes reach the same point.", "**العكسية (inverse)**: موضع اليد معطى. ما قيم المفاصل؟ هنا يصل شكلان مختلفان للذراع إلى النقطة نفسها.")],
        far: [bi("The inverse problem may also have **no answer**: this point lies outside the workspace.", "وقد **لا يكون للمسألة العكسية حل** أصلًا: هذه النقطة خارج مساحة العمل.")],
      },
    },
  ],
});

// ---------- Position, orientation and frames ----------
export const frames = defineWalkthrough({
  id: "rob6-frames",
  title: bi("Describing where something is", "وصف مكان الشيء"),
  analogy: bi("“Second door on the left” is correct only if you also know where the speaker is standing and which way they face.", "«الباب الثاني على اليسار» صحيحة فقط إذا عرفت أين يقف المتحدث وإلى أي جهة ينظر."),
  facts: FRAME_FACTS,
  panels: [
    {
      id: "six-numbers",
      pill: bi("Six numbers", "ستة أرقام"),
      heading: bi("Position is only half the answer", "الموضع نصف الإجابة فقط"),
      points: [bi("An object in space is described by its **position** (three numbers) and its **orientation** (three more).", "يوصف الجسم في الفراغ **بموضعه** (ثلاثة أرقام) و**اتجاهه** (ثلاثة أخرى).")],
      control: {
        label: bi("Gripper told", "ما أُعطي للقابض"),
        options: [
          { id: "position", label: bi("Position only", "الموضع فقط") },
          { id: "both", label: bi("Position and orientation", "الموضع والاتجاه") },
        ],
        initial: "position",
      },
      pointsFor: {
        position: [bi("The jaws are centred on the right point but turned the wrong way, so they come down on the part.", "الفكّان متمركزان عند النقطة الصحيحة لكنهما في الاتجاه الخطأ، فينزلان على القطعة نفسها.")],
        both: [bi("Same centre, correct orientation: the jaws pass on either side and close on the part.", "المركز نفسه والاتجاه صحيح: يمر الفكّان على جانبي القطعة ثم يطبقان عليها.")],
      },
    },
    {
      id: "cell-frames",
      pill: bi("Frames in a cell", "الإطارات في الخلية"),
      heading: bi("Fix a frame to everything that matters", "ثبّت إطارًا على كل ما يهمّ"),
      points: [
        bi("A **frame** is a set of axes attached **rigidly** to a body, so it moves and turns with it.", "**الإطار (frame)** مجموعة محاور مثبّتة **بإحكام** على الجسم، فتتحرك وتدور معه."),
        bi("Common ones: the **world** frame of the cell, the robot's **base** frame, the **tool** frame on the hand, an **object** frame on the workpiece.", "أشهرها: إطار **العالم (world)** للخلية، وإطار **القاعدة (base)** للروبوت، وإطار **الأداة (tool)** على اليد، وإطار **الجسم (object)** على القطعة."),
      ],
    },
    {
      id: "two-descriptions",
      pill: bi("One point, two answers", "نقطة واحدة وإجابتان"),
      heading: bi("The point stays; only its numbers change", "النقطة ثابتة، وأرقامها فقط تتغير"),
      points: [bi("P never moves. Its coordinates depend on the frame you measure from.", "النقطة P لا تتحرك أبدًا. إحداثياتها تعتمد على الإطار الذي تقيس منه.")],
      control: {
        label: bi("Measured from", "القياس من"),
        options: [
          { id: "b", label: bi("Frame B", "الإطار B") },
          { id: "a", label: bi("Frame A", "الإطار A") },
        ],
        initial: "b",
      },
      pointsFor: {
        b: [bi("From B, P is 3 along x and 7 along y.", "من B تبعد P مسافة 3 على x و7 على y.")],
        a: [bi("From A, the same P is 13 along x and 12 along y. A **transformation** turns one description into the other.", "من A تبعد النقطة P نفسها 13 على x و12 على y. و**التحويل (transformation)** يحوّل أحد الوصفين إلى الآخر.")],
      },
    },
  ],
});

// ---------- Rotation matrices ----------
export const rotation = defineWalkthrough({
  id: "rob6-rotation",
  title: bi("How a matrix stores a turn", "كيف تخزّن المصفوفة دورانًا"),
  analogy: bi("To describe how a book lies on a desk, say which way its spine, its lines of text and its cover point. A rotation matrix is those three arrows, written side by side.", "لتصف وضع كتاب على المكتب، قل إلى أين يشير كعبه وأسطره وغلافه. مصفوفة الدوران هي هذه الأسهم الثلاثة مكتوبة جنبًا إلى جنب."),
  facts: ROTATION_FACTS,
  panels: [
    {
      id: "axis",
      pill: bi("The three basic turns", "الدورانات الثلاثة الأساسية"),
      heading: bi("The axis you turn about stays where it is", "المحور الذي تدور حوله يبقى مكانه"),
      points: [bi("Write **1** where the row and column of that axis meet and 0 in the rest of them. The other four cells hold the turn itself.", "اكتب **1** عند تقاطع صف ذلك المحور وعموده، و0 في باقيهما. أما الخانات الأربع الأخرى فتحمل الدوران نفسه.")],
      control: {
        label: bi("Turn about", "الدوران حول"),
        options: [
          { id: "z", label: bi("z axis", "المحور z") },
          { id: "x", label: bi("x axis", "المحور x") },
          { id: "y", label: bi("y axis", "المحور y") },
        ],
        initial: "z",
      },
      pointsFor: {
        z: [bi("About z, the x axis turns toward y.", "حول z يدور المحور x نحو y.")],
        x: [bi("About x, the y axis turns toward z.", "حول x يدور المحور y نحو z.")],
        y: [bi("About y, the z axis turns toward x. That is why the minus sign moves to the **lower left**.", "حول y يدور المحور z نحو x. لهذا تنتقل إشارة السالب إلى **أسفل اليسار**.")],
      },
    },
    {
      id: "columns",
      pill: bi("Read the columns", "اقرأ الأعمدة"),
      heading: bi("Each column is one axis of the turned frame", "كل عمود هو أحد محاور الإطار الدائر"),
      points: [
        bi("Column 1 says where x′ points, measured in the fixed frame. Column 2 does the same for y′, column 3 for z′.", "العمود 1 يبيّن إلى أين يشير x′ مقيسًا في الإطار الثابت، والعمود 2 لـ y′، والعمود 3 لـ z′."),
        bi("The columns have length 1 and are perpendicular, so undoing the turn needs no real inversion: **R⁻¹ = Rᵀ**.", "طول كل عمود 1 والأعمدة متعامدة، فإلغاء الدوران لا يحتاج إلى عكس حقيقي للمصفوفة: **R⁻¹ = Rᵀ**."),
      ],
    },
    {
      id: "example",
      pill: bi("Turn a point", "تدوير نقطة"),
      heading: bi(`${vec(TURN.p)} turned ${TURN.deg}° about z`, `تدوير النقطة ${vec(TURN.p)} بزاوية ${TURN.deg}° حول z`),
      points: [
        bi("Multiply the matrix by the point. Seen from above, the point swings round the z axis and keeps its distance from it.", "اضرب المصفوفة في النقطة. من الأعلى، تدور النقطة حول المحور z وتحافظ على بعدها عنه."),
        bi(`The result is **${ROTATION_FACTS.turned}**. z does not change, because the turn is about z.`, `الناتج **${ROTATION_FACTS.turned}**. لا يتغير z لأن الدوران حول z.`),
      ],
    },
  ],
});

// ---------- Homogeneous transformations ----------
export const homogeneous = defineWalkthrough({
  id: "rob6-homogeneous",
  title: bi("Turning and moving in one matrix", "الدوران والإزاحة في مصفوفة واحدة"),
  analogy: bi("An address label that carries both the street and which way the house faces, so nothing has to be sent separately.", "مثل بطاقة عنوان تحمل الشارع واتجاه واجهة البيت معًا، فلا حاجة لإرسال أي منهما وحده."),
  facts: HOMOGENEOUS_FACTS,
  panels: [
    {
      id: "blocks",
      pill: bi("Four blocks", "أربع كتل"),
      heading: bi("What each part of the 4×4 matrix holds", "ما يحمله كل جزء من مصفوفة 4×4"),
      points: [
        bi("**Rotation** (3×3) and **position** (3×1) carry the information.", "كتلة **الدوران** (3×3) وكتلة **الموضع** (3×1) هما ما يحمل المعلومات."),
        bi("The bottom row is always **[0 0 0 1]**: the perspective part is 0 and the scale is 1. It is what lets a multiplication add the translation.", "الصف الأخير دائمًا **[0 0 0 1]**: جزء المنظور 0 والمقياس 1. وهو ما يجعل الضرب يضيف الإزاحة."),
      ],
    },
    {
      id: "translate",
      pill: bi("Move only", "إزاحة فقط"),
      heading: bi("Frame B is moved by (10, 5)", "الإطار B مُزاح بمقدار (10, 5)"),
      points: [
        bi(`In B the point is ${vec(SHIFT.p)}. B's origin is at (10, 5) in A, and the axes are parallel.`, `النقطة في B هي ${vec(SHIFT.p)}. ونقطة أصل B عند (10, 5) في A، والمحاور متوازية.`),
        bi(`So in A the point is **${HOMOGENEOUS_FACTS.shifted}**: just add.`, `إذن النقطة في A هي **${HOMOGENEOUS_FACTS.shifted}**: مجرد جمع.`),
      ],
    },
    {
      id: "both",
      pill: bi("Turn and move", "دوران وإزاحة"),
      heading: bi("Frame B is also turned by 30°", "الإطار B مُدار أيضًا 30°"),
      points: [
        bi("The rotation block first turns the point's numbers into A's directions. Then the position column is added.", "تحوّل كتلة الدوران أولًا أرقام النقطة إلى اتجاهات A، ثم يُضاف عمود الموضع."),
        bi(`The same point of B is now at **${HOMOGENEOUS_FACTS.both}** in A.`, `النقطة نفسها في B أصبحت الآن عند **${HOMOGENEOUS_FACTS.both}** في A.`),
      ],
    },
    {
      id: "order",
      pill: bi("Order matters", "الترتيب مهم"),
      heading: bi("Swap the two moves and you end up somewhere else", "بدّل الحركتين فتصل إلى مكان آخر"),
      points: [bi("Each move is made in the frame left by the one before it. The point is 3 along the final x axis.", "كل حركة تتم في الإطار الذي تركته الحركة السابقة. والنقطة على بعد 3 من المحور x الأخير.")],
      control: {
        label: bi("Order", "الترتيب"),
        options: [
          { id: "move-turn", label: bi("Move 10, then turn 90°", "إزاحة 10 ثم دوران 90°") },
          { id: "turn-move", label: bi("Turn 90°, then move 10", "دوران 90° ثم إزاحة 10") },
        ],
        initial: "move-turn",
      },
      pointsFor: {
        "move-turn": [bi(`Trans · Rot puts the point at **${HOMOGENEOUS_FACTS.moveThenTurn}**.`, `Trans · Rot يضع النقطة عند **${HOMOGENEOUS_FACTS.moveThenTurn}**.`)],
        "turn-move": [bi(`Rot · Trans puts it at **${HOMOGENEOUS_FACTS.turnThenMove}**: after the turn, "10 along x" points up.`, `Rot · Trans يضعها عند **${HOMOGENEOUS_FACTS.turnThenMove}**: بعد الدوران أصبحت «10 على x» تشير إلى أعلى.`)],
      },
    },
  ],
});

// ---------- The inverse ----------
export const inverseWalk = defineWalkthrough({
  id: "rob6-inverse",
  title: bi("Going back the other way", "العودة في الاتجاه الآخر"),
  analogy: bi("Walking home by the route you came: you do not only reverse the distances, you also turn round before you start.", "مثل العودة إلى البيت من الطريق نفسه: لا يكفي عكس المسافات، بل عليك أن تستدير أولًا."),
  facts: INVERSE_FACTS,
  panels: [
    {
      id: "formula",
      pill: bi("The shortcut", "الطريقة المختصرة"),
      heading: bi("Flip the rotation, then fix the position", "اقلب الدوران ثم صحّح الموضع"),
      points: [
        bi("The rotation block becomes its **transpose**: rows and columns swap across the diagonal.", "تصبح كتلة الدوران **منقولها (transpose)**: تتبادل الصفوف والأعمدة حول القطر."),
        bi("The position becomes **−RᵀP**. The bottom row stays [0 0 0 1].", "يصبح الموضع **−RᵀP**. ويبقى الصف الأخير [0 0 0 1]."),
      ],
    },
    {
      id: "why",
      pill: bi("Not just −P", "ليس −P فقط"),
      heading: bi("Where is A, seen from B?", "أين يقع A عند النظر من B؟"),
      points: [bi(`B sits at ${vec(INV.p)} in A and is turned by ${INV.deg}°. The inverse must give A's origin measured along **B's** axes.`, `يقع B عند ${vec(INV.p)} في A وهو مُدار ${INV.deg}°. ويجب أن يعطي المعكوس نقطة أصل A مقيسةً على محاور **B**.`)],
      control: {
        label: bi("Walk from B by", "السير من B بمقدار"),
        options: [
          { id: "negate", label: bi("−P", "−P") },
          { id: "right", label: bi("−RᵀP", "−RᵀP") },
        ],
        initial: "negate",
      },
      pointsFor: {
        negate: [bi("Walking (−4, −3) along B's axes **misses** A. Those numbers were measured along A's axes.", "السير (−4, −3) على محاور B **يخطئ** A، لأن هذه الأرقام قيست على محاور A.")],
        right: [bi(`−RᵀP = **${INVERSE_FACTS.column}** lands exactly on A.`, `−RᵀP = **${INVERSE_FACTS.column}** يصل إلى A بالضبط.`)],
      },
    },
    {
      id: "round-trip",
      pill: bi("Round trip", "ذهاب وعودة"),
      heading: bi("T takes you there, T⁻¹ brings you back", "T تأخذك و T⁻¹ تعيدك"),
      points: [
        bi(`T turned ${vec(SHIFT.p)} in B into ${HOMOGENEOUS_FACTS.shifted} in A. T⁻¹ turns it back into **${INVERSE_FACTS.back}**.`, `حوّلت T النقطة ${vec(SHIFT.p)} في B إلى ${HOMOGENEOUS_FACTS.shifted} في A. وتعيدها T⁻¹ إلى **${INVERSE_FACTS.back}**.`),
        bi("Check every inverse this way: **T · T⁻¹** must be the identity matrix.", "تحقق من كل معكوس هكذا: يجب أن يكون **T · T⁻¹** مصفوفة الوحدة."),
      ],
    },
  ],
});

export const all = [kinematics, frames, rotation, homogeneous, inverseWalk] as const;
