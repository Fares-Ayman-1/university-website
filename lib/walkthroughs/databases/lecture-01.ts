import { bi } from "@/components/widgets/types";
import { defineWalkthrough } from "@/lib/widgets/walkthrough";
import { AMOUNT, START, deposits, total, transfer } from "@/lib/widgets/transactions";

/*
 * Databases · Lecture 1 (content/subjects/databases/lectures/01-introduction.mdx), which
 * follows Chapter 1 of the course book. Facts come from the book only (Chapter 1, and the
 * Dictionary in Chapter 5 for the data models and for commit and rollback); the names and
 * numbers in the scenes are made-up sample data. The scenes are in
 * components/widgets/walkthrough/scenes/databases/.
 */

// ---------- Why not the operating system? ----------
export const files = defineWalkthrough({
  id: "db-files",
  title: bi("Why the operating system isn't enough", "لماذا لا يكفي نظام التشغيل"),
  analogy: bi(
    "Looking up one word in a dictionary. The operating system hands you the whole shelf; the DBMS opens the right page.",
    "البحث عن كلمة واحدة في معجم: يسلّمك نظام التشغيل الرف كله، أما نظام إدارة قواعد البيانات فيفتح لك الصفحة المطلوبة.",
  ),
  panels: [
    {
      id: "os",
      pill: bi("Files and security", "الملفات والأمان"),
      heading: bi("Two views of the same file", "نظرتان إلى الملف نفسه"),
      control: {
        label: bi("Compare", "قارن"),
        options: [
          { id: "load", label: bi("Reading a file", "قراءة ملف") },
          { id: "security", label: bi("Security", "الأمان") },
        ],
        initial: "load",
      },
      points: [
        bi(
          "To the OS a file is a **string of characters**. To a DBMS it is a **collection of pages**, and each page is a collection of records.",
          "الملف بالنسبة إلى نظام التشغيل **سلسلة من الحروف**، أما بالنسبة إلى نظام إدارة قواعد البيانات فهو **مجموعة من الصفحات (pages)**، وكل صفحة مجموعة من السجلات (records).",
        ),
      ],
      pointsFor: {
        load: [
          bi(
            "The OS moves the **entire file** to main memory, even for a small part of it. A DBMS moves only the **appropriate pages**, and an index helps it find them.",
            "ينقل نظام التشغيل **الملف كاملًا** إلى الذاكرة الرئيسية حتى لو أردت جزءًا صغيرًا منه. أما نظام إدارة قواعد البيانات فينقل **الصفحات المطلوبة** فقط، ويساعده الفهرس (index) على العثور عليها.",
          ),
        ],
        security: [
          bi(
            "The OS secures data with a **password**, which isn't flexible enough. A DBMS gives each group of users the data its permissions allow.",
            "يؤمّن نظام التشغيل البيانات **بكلمة مرور**، وهذا لا يوفر مرونة كافية. أما نظام إدارة قواعد البيانات فيعطي كل مجموعة من المستخدمين البيانات التي تسمح بها صلاحياتها.",
          ),
        ],
      },
    },
    {
      id: "sql",
      pill: bi("A script per question", "برنامج لكل سؤال"),
      heading: bi("One query language instead of a script per question", "لغة استعلام واحدة بدلًا من برنامج لكل سؤال"),
      control: {
        label: bi("Answer questions with", "أجب عن الأسئلة باستخدام"),
        options: [
          { id: "programs", label: bi("Scripts (OS)", "برامج (نظام التشغيل)") },
          { id: "sql", label: bi("SQL (DBMS)", "لغة SQL (نظام DBMS)") },
        ],
        initial: "programs",
      },
      points: [
        bi(
          "In an OS, a special program (**script**) must be written for each question, and it is complex because the data is so large.",
          "في نظام التشغيل يجب كتابة برنامج خاص (**script**) لكل سؤال، وهو برنامج معقد بسبب ضخامة البيانات.",
        ),
        bi("DBMSs solve this with one language, **SQL**, which lets the user ask the database directly.", "تحل أنظمة إدارة قواعد البيانات هذه المشكلة بلغة واحدة هي **SQL** تتيح للمستخدم أن يسأل قاعدة البيانات مباشرة."),
      ],
    },
  ],
});

// ---------- Data models ----------
export const evolution = defineWalkthrough({
  id: "db-evolution",
  title: bi("Data models, from the 1960s to today", "نماذج البيانات من الستينيات إلى اليوم"),
  analogy: bi(
    "A data model is a template: like the empty form you fill in, it fixes the shape of the data before any data exists.",
    "نموذج البيانات قالب: مثل الاستمارة الفارغة التي تملؤها، يحدد شكل البيانات قبل أن توجد أي بيانات.",
  ),
  panels: [
    {
      id: "timeline",
      pill: bi("Timeline", "الخط الزمني"),
      heading: bi("When each data model appeared", "متى ظهر كل نموذج بيانات"),
      points: [
        bi("A **data model** is a collection of high-level constructs for describing data that hide many low-level storage details.", "**نموذج البيانات (data model)** مجموعة من التراكيب عالية المستوى لوصف البيانات تُخفي كثيرًا من تفاصيل التخزين منخفضة المستوى."),
        bi("Eight models appeared over the years. The **relational** model is still the dominant one.", "ظهرت ثمانية نماذج على مر السنين، وما زال النموذج **العلائقي** هو السائد."),
      ],
    },
    {
      id: "tree-graph",
      pill: bi("Hierarchical, network", "الهرمي والشبكي"),
      heading: bi("A tree, then a graph", "شجرة ثم رسم بياني"),
      control: {
        label: bi("Model", "النموذج"),
        options: [
          { id: "hierarchical", label: bi("Hierarchical", "الهرمي") },
          { id: "network", label: bi("Network", "الشبكي") },
        ],
        initial: "hierarchical",
      },
      points: [bi("Both are from the **1960s**: the hierarchical model early in the decade, the network model late in it.", "كلاهما من **ستينيات القرن العشرين**: النموذج الهرمي في أولها، والشبكي في أواخرها.")],
      pointsFor: {
        hierarchical: [
          bi(
            "**Hierarchical**: a tree with a single **root** at the top that branches into parent and child nodes.",
            "**الهرمي (Hierarchical)**: شجرة لها **جذر (root)** واحد في الأعلى يتفرع إلى عقد أب وعقد ابن.",
          ),
        ],
        network: [
          bi(
            "**Network**: a graph. Records are nodes and relationships are edges, so it also allows complex **many-to-many** relationships.",
            "**الشبكي (Network)**: رسم بياني (graph) عقده السجلات وحوافه العلاقات، ولذلك يسمح أيضًا بعلاقات معقدة من نوع **متعدد إلى متعدد (many-to-many)**.",
          ),
        ],
      },
    },
    {
      id: "relational",
      pill: bi("Relational", "العلائقي"),
      heading: bi("Relational: data in tables", "العلائقي: البيانات في جداول"),
      points: [
        bi("The **relational** model (**1970**) stores data in relations, which look like tables.", "يخزّن النموذج **العلائقي** (**1970**) البيانات في علاقات (relations) تشبه الجداول."),
        bi("Most DBMSs today, including Oracle and IBM's DB2, are based on it, and it is the focus of this course.", "معظم أنظمة إدارة قواعد البيانات اليوم، ومنها Oracle و DB2 من IBM، مبنية عليه، وهو محور هذا المقرر."),
      ],
    },
    {
      id: "object",
      pill: bi("Object models", "النماذج الكائنية"),
      heading: bi("Objects: data and behaviour together", "الكائنات: البيانات والسلوك معًا"),
      points: [
        bi("**Object-oriented** (1990s): an object combines attributes (data) and methods (behaviour) in a single unit.", "**الكائني (Object-oriented)** في التسعينيات: يجمع الكائن السمات (البيانات) والدوال methods (السلوك) في وحدة واحدة."),
        bi("**Object-relational** (late 1990s): tries to combine the best features of the object-oriented and relational models.", "**الكائني العلائقي (Object-relational)** في أواخر التسعينيات: يحاول الجمع بين أفضل خصائص النموذجين الكائني والعلائقي."),
      ],
    },
    {
      id: "semi",
      pill: bi("XML, RDF", "XML و RDF"),
      heading: bi("Semi-structured data", "البيانات شبه المهيكلة"),
      control: {
        label: bi("Format", "الصيغة"),
        options: [
          { id: "xml", label: bi("XML", "XML") },
          { id: "rdf", label: bi("RDF", "RDF") },
        ],
        initial: "xml",
      },
      points: [bi("In **semi-structured** data (early 2000s), items of the same type may have **different sets of attributes**.", "في البيانات **شبه المهيكلة (semi-structured)** (أوائل الألفينيات) قد تكون لعناصر النوع نفسه **مجموعات مختلفة من السمات**.")],
      pointsFor: {
        xml: [bi("**XML** is widely used to represent it: one student lists two phones, another lists an email instead.", "وتُستخدم **XML** على نطاق واسع لتمثيلها: طالب له رقما هاتف، وآخر له بريد إلكتروني بدلًا منهما.")],
        rdf: [
          bi(
            "**RDF** stores subject–predicate–object **triples** that form a directed graph. It gives a standard, machine-readable way to publish and share data on the web, and is the basis of the Semantic Web and knowledge graphs.",
            "تخزّن **RDF** **ثلاثيات (triples)** من فاعل ومسند ومفعول (subject–predicate–object) تشكّل رسمًا بيانيًا موجَّهًا. وتوفّر طريقة قياسية تقرؤها الآلات لنشر البيانات ومشاركتها على الويب، وهي أساس الويب الدلالي (Semantic Web) ورسوم المعرفة البيانية (knowledge graphs).",
          ),
        ],
      },
    },
  ],
});

// ---------- Levels of abstraction and data independence ----------
export const levels = defineWalkthrough({
  id: "db-levels",
  title: bi("Three levels, and data independence", "ثلاثة مستويات واستقلالية البيانات"),
  analogy: bi(
    "A restaurant menu. Guests order from the menu (external level) and never notice when the kitchen moves its shelves (physical level).",
    "قائمة طعام في مطعم: يطلب الزبائن منها (المستوى الخارجي) ولا يلاحظون أبدًا أن المطبخ أعاد ترتيب رفوفه (المستوى الفيزيائي).",
  ),
  panels: [
    {
      id: "levels",
      pill: bi("Three levels", "ثلاثة مستويات"),
      heading: bi("External, conceptual and physical", "الخارجي والمفاهيمي والفيزيائي"),
      points: [
        bi("**Conceptual** schema: the stored data in terms of the data model. **Physical** schema: how it is actually stored on disk.", "المخطط **المفاهيمي (conceptual)**: البيانات المخزَّنة بدلالة نموذج البيانات. والمخطط **الفيزيائي (physical)**: كيف تُخزَّن فعلًا على القرص."),
        bi("A database has exactly **one** conceptual and **one** physical schema, but it may have **several external** schemas.", "لقاعدة البيانات مخطط مفاهيمي **واحد** ومخطط فيزيائي **واحد** بالضبط، لكن قد تكون لها **عدة** مخططات **خارجية (external)**."),
      ],
    },
    {
      id: "independence",
      pill: bi("Data independence", "استقلالية البيانات"),
      heading: bi("Storage changes, programs don't", "يتغير التخزين ولا تتغير البرامج"),
      control: {
        label: bi("Physical schema", "المخطط الفيزيائي"),
        options: [
          { id: "before", label: bi("Original", "الأصلي") },
          { id: "after", label: bi("Reorganized", "بعد إعادة التنظيم") },
        ],
        initial: "before",
      },
      points: [
        bi("The program asks the DBMS for a student by name. It is far from the details of how the records are stored.", "يطلب البرنامج من نظام إدارة قواعد البيانات طالبًا باسمه، وهو بعيد عن تفاصيل تخزين السجلات."),
        bi("**Data independence**: application programs are isolated from changes in how the data is structured and stored.", "**استقلالية البيانات (data independence)**: برامج التطبيقات معزولة عن التغييرات في بنية البيانات وطريقة تخزينها."),
      ],
      pointsFor: {
        after: [bi("The DBA sorts the records and adds an **index**. The program runs unchanged.", "يرتّب مدير قاعدة البيانات (DBA) السجلات ويضيف **فهرسًا (index)**، ويعمل البرنامج دون تغيير.")],
      },
    },
    {
      id: "views",
      pill: bi("External schemas", "المخططات الخارجية"),
      heading: bi("Each group of users sees its own part", "كل مجموعة من المستخدمين ترى الجزء الخاص بها"),
      control: {
        label: bi("Signed in as", "المستخدم الحالي"),
        options: [
          { id: "registrar", label: bi("Registrar", "شؤون الطلاب") },
          { id: "library", label: bi("Library", "المكتبة") },
        ],
        initial: "registrar",
      },
      points: [
        bi("The student table is stored once. An **external schema** customizes and authorizes access for one user or one group.", "يُخزَّن جدول الطلاب مرة واحدة. ويخصّص **المخطط الخارجي (external schema)** الوصول ويمنح صلاحياته لمستخدم واحد أو مجموعة واحدة."),
      ],
      pointsFor: {
        registrar: [bi("The registrar sees names, majors and GPAs, but not addresses.", "ترى شؤون الطلاب الأسماء والتخصصات والمعدلات، ولا ترى العناوين.")],
        library: [bi("The library sees names and addresses, but not grades.", "وترى المكتبة الأسماء والعناوين، ولا ترى الدرجات.")],
      },
    },
  ],
});

// ---------- Inside a DBMS: query answering ----------
export const queryPath = defineWalkthrough({
  id: "db-query-path",
  title: bi("How a DBMS answers a command", "كيف يجيب نظام إدارة قواعد البيانات عن أمر"),
  analogy: bi(
    "A restaurant kitchen. The order is read and planned, the cook works from the shelf beside the stove (the buffer), and only what's missing is fetched from the storeroom (the disk).",
    "مطبخ مطعم: يُقرأ الطلب وتوضع خطته، ويعمل الطاهي من الرف المجاور للموقد (المخزن المؤقت)، ولا يُجلب من المخزن الكبير (القرص) إلا ما ينقص.",
  ),
  panels: [
    {
      id: "ddl-dml",
      pill: bi("DDL and DML", "DDL و DML"),
      heading: bi("Two sources of commands, two paths", "مصدران للأوامر ومساران"),
      control: {
        label: bi("Command", "الأمر"),
        options: [
          { id: "ddl", label: bi("DDL, from the DBA", "DDL من مدير القاعدة") },
          { id: "dml", label: bi("DML, from users", "DML من المستخدمين") },
        ],
        initial: "dml",
      },
      points: [bi("Commands reach the DBMS from **two distinct sources**, and they take different paths inside it.", "تصل الأوامر إلى نظام إدارة قواعد البيانات من **مصدرين مختلفين**، وتسلك داخله مسارين مختلفين.")],
      pointsFor: {
        ddl: [
          bi(
            "**DDL** comes from the DBA, who needs special authority because it alters the **schema**. The DDL processor parses it, and the execution engine alters the **metadata**.",
            "تأتي أوامر **DDL** من مدير قاعدة البيانات (DBA)، وتحتاج إلى صلاحية خاصة لأنها تغيّر **المخطط (schema)**. يحلّلها معالج DDL، ويعدّل محرك التنفيذ (execution engine) **البيانات الوصفية (metadata)**.",
          ),
        ],
        dml: [
          bi(
            "**DML** comes from users and application programs. It doesn't affect the schema: it extracts or modifies the **content**.",
            "تأتي أوامر **DML** من المستخدمين وبرامج التطبيقات، ولا تؤثر في المخطط، بل تستخرج **المحتوى** أو تعدّله.",
          ),
        ],
      },
    },
    {
      id: "query",
      pill: bi("Query answering", "الإجابة عن الاستعلام"),
      heading: bi("A query's trip through the DBMS", "رحلة الاستعلام داخل نظام إدارة قواعد البيانات"),
      control: {
        label: bi("The page it needs is", "الصفحة المطلوبة"),
        options: [
          { id: "hit", label: bi("Already in a buffer", "في مخزن مؤقت") },
          { id: "miss", label: bi("Only on disk", "على القرص فقط") },
        ],
        initial: "miss",
      },
      points: [
        bi("The **query compiler** parses and optimizes the query into a **query plan**, a sequence of actions.", "يحلّل **مترجم الاستعلامات (query compiler)** الاستعلام ويحسّنه ليحوّله إلى **خطة استعلام (query plan)**، أي سلسلة من الإجراءات."),
        bi("The **execution engine** follows the plan and asks the **index/file/record manager** for small pieces of data.", "يتبع **محرك التنفيذ (execution engine)** الخطة، ويطلب أجزاءً صغيرة من البيانات من **مدير الفهارس والملفات والسجلات (index/file/record manager)**."),
      ],
      pointsFor: {
        hit: [bi("The page is already in a main-memory **buffer**, so nothing has to be read from disk.", "الصفحة موجودة بالفعل في **مخزن مؤقت (buffer)** في الذاكرة الرئيسية، فلا حاجة إلى القراءة من القرص.")],
        miss: [
          bi(
            "The **buffer manager** asks the **storage manager** to get the data from disk into a buffer.",
            "يطلب **مدير المخازن المؤقتة (buffer manager)** من **مدير التخزين (storage manager)** أن يجلب البيانات من القرص إلى مخزن مؤقت.",
          ),
        ],
      },
    },
    {
      id: "info",
      pill: bi("Five kinds of information", "خمسة أنواع من المعلومات"),
      heading: bi("What the components need along the way", "ما تحتاجه المكوّنات في الطريق"),
      points: [
        bi("**Data**: the contents of the database. **Metadata**: the schema, which describes its structure and constraints.", "**البيانات**: محتويات قاعدة البيانات. و**البيانات الوصفية (metadata)**: المخطط الذي يصف بنيتها وقيودها."),
        bi("**Statistics** describe properties such as sizes and values, and **indexes** support efficient access.", "تصف **الإحصاءات (statistics)** خصائص مثل الأحجام والقيم، وتدعم **الفهارس (indexes)** الوصول الفعّال."),
        bi("The **log** holds recent changes, which supports durability.", "ويحتفظ **السجل (log)** بالتغييرات الأخيرة، وهذا يدعم الديمومة (durability)."),
      ],
    },
  ],
});

// ---------- Inside a DBMS: transaction processing ----------
const ok = transfer(START, AMOUNT);
const crashed = transfer(START, AMOUNT, true);
const noLock = deposits(START.A, AMOUNT, AMOUNT, false);
const withLock = deposits(START.A, AMOUNT, AMOUNT, true);

export const transactions = defineWalkthrough({
  id: "db-transactions",
  title: bi("Transactions: all or nothing, as if alone", "المعاملات: كلها أو لا شيء، وكأن كلًّا منها وحدها"),
  analogy: bi(
    "A vending machine: either you get the snack and it keeps your coin, or the coin comes back. It never keeps the coin and leaves the snack stuck halfway.",
    "آلة بيع: إما أن تحصل على الوجبة وتحتفظ الآلة بعملتك، وإما أن تعود إليك العملة؛ ولا تحتفظ أبدًا بالعملة وتترك الوجبة عالقة في منتصف الطريق.",
  ),
  facts: {
    transfer: AMOUNT,
    total: total(START),
    drop: total(START) - total(crashed.beforeRecovery),
  },
  panels: [
    {
      id: "transfer",
      pill: bi("A funds transfer", "تحويل الأموال"),
      heading: bi("One unit of work", "وحدة عمل واحدة"),
      points: [
        bi(`Moving ${AMOUNT} from account A to account B is a debit and a credit. Together they form one **transaction**.`, `نقل ${AMOUNT} من الحساب A إلى الحساب B خصم وإيداع، ويشكّلان معًا **معاملة (transaction)** واحدة.`),
        bi(`**Atomicity**: both occur or neither does. **Consistency**: the sum A + B stays ${total(START)}.`, `**الذرّية (Atomicity)**: يحدث الاثنان أو لا يحدث أي منهما. **الاتساق (Consistency)**: يبقى مجموع A + B مساويًا ${total(START)}.`),
        bi("**Isolation**: it appears to run alone. **Durability**: once it succeeds, the new balances persist even if the system fails.", "**العزل (Isolation)**: تبدو المعاملة كأنها تُنفَّذ وحدها. **الديمومة (Durability)**: بمجرد نجاحها تبقى الأرصدة الجديدة حتى لو تعطّل النظام."),
      ],
    },
    {
      id: "crash",
      pill: bi("Logging", "التسجيل"),
      heading: bi("The log restores a consistent state", "السجل يعيد حالة متسقة"),
      control: {
        label: bi("The system", "النظام"),
        options: [
          { id: "ok", label: bi("Runs normally", "يعمل طبيعيًا") },
          { id: "crash", label: bi("Crashes after the debit", "يتعطل بعد الخصم") },
        ],
        initial: "crash",
      },
      points: [bi("Every change in the database is **logged** separately on disk.", "يُسجَّل كل تغيير في قاعدة البيانات على حدة في **السجل (log)** على القرص.")],
      pointsFor: {
        ok: [bi(`Both steps succeed and the transaction **commits**: A = ${ok.final.A}, B = ${ok.final.B}.`, `تنجح الخطوتان وتُؤكَّد المعاملة (**commit**): A = ${ok.final.A} و B = ${ok.final.B}.`)],
        crash: [
          bi(
            `A crash after the debit leaves A = ${crashed.beforeRecovery.A} and B = ${crashed.beforeRecovery.B}. The **recovery manager** examines the log and restores a consistent state by rolling the debit back.`,
            `يترك التعطل بعد الخصم A = ${crashed.beforeRecovery.A} و B = ${crashed.beforeRecovery.B}. فيفحص **مدير الاسترداد (recovery manager)** السجل ويعيد حالة متسقة بالتراجع عن الخصم (rollback).`,
          ),
        ],
      },
    },
    {
      id: "locks",
      pill: bi("Locks", "الأقفال"),
      heading: bi("Two transactions on the same account", "معاملتان على الحساب نفسه"),
      control: {
        label: bi("Concurrency control", "التحكم في التزامن"),
        options: [
          { id: "none", label: bi("No lock", "بلا قفل") },
          { id: "lock", label: bi("With a lock", "مع قفل") },
        ],
        initial: "none",
      },
      points: [bi(`T1 and T2 each add ${AMOUNT} to account A, which holds ${START.A}, at the same time.`, `تضيف المعاملتان T1 و T2 كلٌّ منهما ${AMOUNT} إلى الحساب A، الذي يحتوي على ${START.A}، في الوقت نفسه.`)],
      pointsFor: {
        none: [
          bi(
            `They interact badly: both read ${START.A} and both write ${noLock.final}, so A ends at ${noLock.final} instead of ${noLock.correct}.`,
            `تتداخلان تداخلًا سيئًا: تقرأ كلتاهما ${START.A} وتكتب كلتاهما ${noLock.final}، فينتهي A عند ${noLock.final} بدلًا من ${noLock.correct}.`,
          ),
        ],
        lock: [
          bi(
            `T1 **locks** A, so T2 has to wait. A ends at ${withLock.final}, the same as running the transactions one at a time. Locks are kept in a main-memory **lock table**.`,
            `تقفل T1 الحساب A (**lock**)، فتضطر T2 إلى الانتظار. وينتهي A عند ${withLock.final}، كما لو نُفِّذت المعاملتان واحدة بعد الأخرى. وتُحفظ الأقفال في **جدول أقفال (lock table)** في الذاكرة الرئيسية.`,
          ),
        ],
      },
    },
    {
      id: "deadlock",
      pill: bi("Deadlock", "الجمود"),
      heading: bi("None can proceed", "لا تستطيع أي منهما المتابعة"),
      control: {
        label: bi("Stage", "المرحلة"),
        options: [
          { id: "stuck", label: bi("Both waiting", "كلتاهما تنتظر") },
          { id: "resolved", label: bi("One rolled back", "التراجع عن إحداهما") },
        ],
        initial: "stuck",
      },
      points: [bi("T1 (A → B) has locked A, and T2 (B → A) has locked B. Each now needs something the other one has.", "قفلت T1 (من A إلى B) الحساب A، وقفلت T2 (من B إلى A) الحساب B؛ والآن تحتاج كل منهما إلى شيء تملكه الأخرى.")],
      pointsFor: {
        stuck: [bi("Neither can proceed. This is a **deadlock**.", "لا تستطيع أي منهما المتابعة، وهذا هو **الجمود (deadlock)**.")],
        resolved: [
          bi(
            "The **transaction manager** intervenes and cancels (rolls back, aborts) one of them, here T2, so the other can proceed.",
            "يتدخل **مدير المعاملات (transaction manager)** ويُلغي إحداهما (roll back أو abort)، وهي هنا T2، لتتمكن الأخرى من المتابعة.",
          ),
        ],
      },
    },
  ],
});

// ---------- Accessing a database from programs ----------
export const programs = defineWalkthrough({
  id: "db-programs",
  title: bi("Reaching a database from a program", "الوصول إلى قاعدة البيانات من برنامج"),
  analogy: bi(
    "Ordering by phone: in two tiers you call the kitchen yourself, and in three tiers a waiter takes your order and talks to the kitchen for you.",
    "طلب الطعام: في المعمارية ثنائية الطبقات تتصل بالمطبخ بنفسك، وفي ثلاثية الطبقات يأخذ النادل طلبك ويخاطب المطبخ نيابةً عنك.",
  ),
  panels: [
    {
      id: "tiers",
      pill: bi("Two and three tiers", "طبقتان وثلاث"),
      heading: bi("Where the application lives", "أين يوجد التطبيق"),
      control: {
        label: bi("Architecture", "المعمارية"),
        options: [
          { id: "two", label: bi("Two-tier", "ثنائية الطبقات") },
          { id: "three", label: bi("Three-tier", "ثلاثية الطبقات") },
        ],
        initial: "two",
      },
      points: [bi("Remote users work on **client** machines. The database system runs on a **server** machine, and a network connects them.", "يعمل المستخدمون البعيدون على أجهزة **العميل (client)**، ويعمل نظام قاعدة البيانات على جهاز **الخادم (server)**، وتربط بينهما شبكة.")],
      pointsFor: {
        two: [bi("**Two-tier**: the application is on the client and invokes the database system through query language statements.", "**ثنائية الطبقات (Two-tier)**: التطبيق على جهاز العميل، ويستدعي نظام قاعدة البيانات بعبارات لغة الاستعلام.")],
        three: [
          bi(
            "**Three-tier**: the client is only a front end, with no direct database calls. An **application server** holds the logic and talks to the database system.",
            "**ثلاثية الطبقات (Three-tier)**: العميل مجرد واجهة أمامية دون استدعاءات مباشرة لقاعدة البيانات، ويحتوي **خادم التطبيقات (application server)** على المنطق ويخاطب نظام قاعدة البيانات.",
          ),
        ],
      },
    },
    {
      id: "declarative",
      pill: bi("What, not how", "ماذا لا كيف"),
      heading: bi("SQL says what you want", "تقول SQL ما تريد"),
      control: {
        label: bi("Style", "الأسلوب"),
        options: [
          { id: "sql", label: bi("SQL (declarative)", "SQL (تصريحية)") },
          { id: "loop", label: bi("Procedural loop", "حلقة إجرائية") },
        ],
        initial: "sql",
      },
      points: [
        bi("SQL is **declarative**: you express what you want, not how to get it.", "لغة SQL **تصريحية (declarative)**: تعبّر عمّا تريد لا عن كيفية الحصول عليه."),
        bi("It has no input from users, output to displays or network communication. Those are written in a **host language** such as C, C++ or Java.", "ولا تدعم المدخلات من المستخدمين أو الإخراج على الشاشات أو الاتصال عبر الشبكة؛ فهذه تُكتب بـ**لغة مضيفة (host language)** مثل C أو C++ أو Java."),
      ],
      pointsFor: {
        loop: [bi("A procedural program spells out the **how**, step by step.", "أما البرنامج الإجرائي فيشرح **الكيفية** خطوة بخطوة.")],
      },
    },
    {
      id: "api",
      pill: bi("API", "واجهة API"),
      heading: bi("Way 1: send statements through an API", "الطريقة 1: إرسال العبارات عبر API"),
      points: [
        bi("An **Application Program Interface** sends DML and DDL statements to the database and retrieves the results.", "ترسل **واجهة برمجة التطبيقات (Application Program Interface)** عبارات DML و DDL إلى قاعدة البيانات وتسترجع النتائج."),
        bi("**ODBC** is the commonly used standard for C, and **JDBC** provides the same for Java.", "ومعيار **ODBC** هو الشائع مع لغة C، ويوفّر **JDBC** الخصائص المقابلة للغة Java."),
      ],
    },
    {
      id: "embedded",
      pill: bi("Embedded DML", "DML المضمَّنة"),
      heading: bi("Way 2: embed DML in the host language", "الطريقة 2: تضمين DML في اللغة المضيفة"),
      points: [
        bi("The host language's syntax is extended, and usually a special character prefaces each DML call. Our example uses the marker EXEC SQL.", "تُوسَّع صيغة اللغة المضيفة، وعادةً ما يسبق رمز خاص كل استدعاء DML. ويستخدم مثالنا العلامة EXEC SQL."),
        bi("The **DML pre-compiler** converts those statements to normal procedure calls before the host language compiler runs.", "يحوّل **المترجم الأولي (DML pre-compiler)** هذه العبارات إلى استدعاءات إجراءات عادية قبل أن يعمل مترجم اللغة المضيفة."),
      ],
    },
  ],
});

/** Every walkthrough in this lecture, registered in lib/walkthroughs/index.ts. */
export const all = [files, evolution, levels, queryPath, transactions, programs] as const;
