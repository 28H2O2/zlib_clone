/**
 * Z-Library 静态数据文件
 * Input: 无（硬编码数据）
 * Output: 书籍、评论、书单等数据结构
 * Pos: Data Layer - 静态数据源
 * 
 * 数据说明：
 * - 基于截图中的真实书籍信息 + AI 补充的元数据
 * - 固定日期基准：2025-12-15（不使用动态日期，保证可复现性）
 * - 共包含 35 本书籍，涵盖中文、英文、日文、法文、德文
 */
export const FIXED_BASE_DATE = "2025-12-15";

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  language: string;
  fileType: string;
  fileSize: string;
  rating: number;
  ratingCount: number;
  commentCount: number;
  category: string;
  categoryPath: string[];
  isbn10?: string;
  isbn13?: string;
  series?: string;
  description: string;
  coverGradient: number; // 1-6 对应不同渐变色
  tags: string[];
  ipfs?: {
    cid: string;
    blake2b: string;
  };
  inLibrary: boolean;
  downloaded: boolean;
}

export interface Comment {
  id: string;
  bookId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timeAgo: string;
  likes: number;
  replies: number;
}

export interface BookList {
  id: string;
  title: string;
  category: string;
  bookCount: number;
  coverGradient: number;
}

// 书籍数据 - 基于截图中的真实书籍
export const books: Book[] = [
  {
    id: "5755174",
    title: "平凡的世界",
    author: "路遥",
    publisher: "北京十月文艺出版社",
    year: 2017,
    language: "中文",
    fileType: "EPUB",
    fileSize: "2.39 MB",
    rating: 5.0,
    ratingCount: 50,
    commentCount: 16,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "《平凡的世界》是一部现实主义长篇小说，也是一部小说形式的家族历史。作者浓缩了中国西北农村的历史变迁过程，在近十年的广阔背景下，通过复杂的矛盾纠葛，刻画社会各阶层众多普通人的形象。劳动与爱情，挫折与追求，痛苦与欢乐，日常生活与巨大社会冲突，纷繁地交织在一起，深刻地展示了普通人在大时代历史进程中所走过的艰难曲折的道路。",
    coverGradient: 1,
    tags: ["孙", "源", "美", "贵", "姚", "震", "类", "类", "激", "盛", "超", "娱", "延", "庄", "韩", "躁", "蹄", "屠", "选", "辍", "琴", "颗", "粉", "汪", "烂", "筑", "巴", "昂", "翠", "驾", "鹤"],
    ipfs: {
      cid: "CID",
      blake2b: "CID Blake2b"
    },
    inLibrary: true,
    downloaded: false
  },
  {
    id: "5896261",
    title: "Science and religion: a very short introduction",
    author: "Dixon, Thomas M",
    publisher: "International Society for Science and Religion",
    year: 2009,
    language: "英语",
    fileType: "PDF",
    fileSize: "6.47 MB",
    rating: 5.0,
    ratingCount: 30,
    commentCount: 0,
    category: "Religion & Spirituality - Christianity",
    categoryPath: ["Main", "Religion & Spirituality - Christianity"],
    isbn10: "0199295514",
    isbn13: "9780199295517",
    series: "Very short introductions.; ISSR library no. 189",
    description: "The debate between science and religion is never out of the news. Emotions run high, fueled by polemical bestsellers like The God Delusion and, at the other end of the spectrum, high-profile campaigns to teach \"Intelligent Design\" in schools. Yet there is much more to the debate than the clash of these extremes. In this balanced and thought-provoking introduction, Thomas Dixon shows a whole range of views, subtle arguments, and fascinating perspectives on this complex and centuries-old subject. He explores the key philosophical questions that underlie the debate, but also highlights the social, political, and ethical contexts that have made the tensions between science and religion such a fraught and interesting topic in the modern world.",
    coverGradient: 2,
    tags: ["science", "religion", "philosophy", "introduction"],
    ipfs: {
      cid: "CID",
      blake2b: "CID Blake2b"
    },
    inLibrary: true,
    downloaded: true
  },
  {
    id: "5755175",
    title: "平凡的世界（上）.pdf",
    author: "路遥",
    publisher: "",
    year: 2011,
    language: "中文",
    fileType: "PDF",
    fileSize: "648 KB",
    rating: 5.0,
    ratingCount: 20,
    commentCount: 0,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "《平凡的世界》第一部，讲述了孙少安、孙少平兄弟在黄土高原上的奋斗故事。",
    coverGradient: 1,
    tags: ["小说", "文学", "路遥"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "5755176",
    title: "平凡的世界（第一部）",
    author: "路遥",
    publisher: "人民文学出版社",
    year: 2005,
    language: "中文",
    fileType: "EPUB",
    fileSize: "446 KB",
    rating: 5.0,
    ratingCount: 35,
    commentCount: 2,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "第一部主要描写1975年初农民子弟孙少平到原西县高中读书，遇到了县革委副主任的女儿田晓霞。",
    coverGradient: 1,
    tags: ["文学", "小说"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "5755177",
    title: "平凡的世界（全三册）",
    author: "路遥",
    publisher: "北京十月文艺出版社",
    year: 2017,
    language: "中文",
    fileType: "EPUB",
    fileSize: "1.42 MB",
    rating: 5.0,
    ratingCount: 45,
    commentCount: 5,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "《平凡的世界》全三册完整版，路遥的代表作，获得茅盾文学奖。",
    coverGradient: 1,
    tags: ["茅盾文学奖", "路遥", "小说"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-006",
    title: "白鹿原",
    author: "陈忠实",
    publisher: "人民文学出版社",
    year: 1993,
    language: "中文",
    fileType: "EPUB",
    fileSize: "1.8 MB",
    rating: 4.8,
    ratingCount: 120,
    commentCount: 25,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "《白鹿原》是陈忠实的代表作，讲述了白鹿原上白家和鹿家两大家族祖孙三代的恩怨纷争。",
    coverGradient: 3,
    tags: ["茅盾文学奖", "家族史诗", "陕西"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-007",
    title: "区分：判断力的社会批判（上册）",
    author: "皮埃尔·布迪厄, Pierre Bourdieu",
    publisher: "",
    year: 2015,
    language: "中文",
    fileType: "PDF",
    fileSize: "15.2 MB",
    rating: 4.5,
    ratingCount: 30,
    commentCount: 3,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "布迪厄的经典社会学著作，探讨品味与社会阶层之间的关系。",
    coverGradient: 4,
    tags: ["社会学", "布迪厄", "文化资本"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-008",
    title: "三体全集",
    author: "刘慈欣",
    publisher: "重庆出版社",
    year: 2012,
    language: "中文",
    fileType: "EPUB",
    fileSize: "3.2 MB",
    rating: 5.0,
    ratingCount: 500,
    commentCount: 120,
    category: "Science Fiction",
    categoryPath: ["Main", "Science Fiction"],
    description: "《三体》三部曲是刘慈欣创作的系列长篇科幻小说，讲述了地球文明与三体文明之间的故事。",
    coverGradient: 5,
    tags: ["科幻", "雨果奖", "刘慈欣"],
    inLibrary: true,
    downloaded: true
  },
  {
    id: "book-009",
    title: "C程序设计语言",
    author: "Brian W. Kernighan, Dennis Ritchie",
    publisher: "机械工业出版社",
    year: 2019,
    language: "中文",
    fileType: "PDF",
    fileSize: "8.5 MB",
    rating: 4.9,
    ratingCount: 200,
    commentCount: 45,
    category: "Computer Science - Programming",
    categoryPath: ["Main", "Computer Science - Programming"],
    description: "被誉为C语言圣经的经典著作，由C语言的设计者编写。",
    coverGradient: 2,
    tags: ["编程", "C语言", "计算机"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-010",
    title: "深入理解计算机系统",
    author: "Randal E. Bryant, David R. O'Hallaron",
    publisher: "机械工业出版社",
    year: 2016,
    language: "中文",
    fileType: "PDF",
    fileSize: "45.8 MB",
    rating: 4.9,
    ratingCount: 180,
    commentCount: 38,
    category: "Computer Science - Systems",
    categoryPath: ["Main", "Computer Science - Systems"],
    description: "CSAPP经典教材，从程序员角度深入理解计算机系统的工作原理。",
    coverGradient: 6,
    tags: ["计算机系统", "CSAPP", "编程"],
    inLibrary: true,
    downloaded: true
  },
  {
    id: "book-011",
    title: "布迪厄关键概念",
    author: "Michael Grenfell",
    publisher: "",
    year: 2014,
    language: "中文",
    fileType: "PDF",
    fileSize: "12.3 MB",
    rating: 4.3,
    ratingCount: 15,
    commentCount: 2,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "介绍布迪厄社会学理论的核心概念，包括场域、惯习、资本等。",
    coverGradient: 4,
    tags: ["社会学", "布迪厄"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-012",
    title: "文化与权力",
    author: "[法]皮埃尔·布迪厄",
    publisher: "",
    year: 2018,
    language: "中文",
    fileType: "PDF",
    fileSize: "9.8 MB",
    rating: 4.4,
    ratingCount: 22,
    commentCount: 4,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "探讨文化生产与权力关系的社会学分析。",
    coverGradient: 3,
    tags: ["文化社会学", "权力"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-013",
    title: "实践感",
    author: "[法]P.布迪厄, 蒋梓骅(译)",
    publisher: "",
    year: 2003,
    language: "中文",
    fileType: "PDF",
    fileSize: "52.50 MB",
    rating: 4.6,
    ratingCount: 28,
    commentCount: 6,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "布迪厄的重要著作，阐述实践理论的核心观点。",
    coverGradient: 5,
    tags: ["实践理论", "社会学"],
    inLibrary: true,
    downloaded: false
  },
  {
    id: "book-014",
    title: "单身者舞会",
    author: "[法]皮埃尔·布迪厄, 布迪厄, 皮埃尔, 1930-2002, Peirre Bourdieu",
    publisher: "",
    year: 2009,
    language: "中文",
    fileType: "PDF",
    fileSize: "41.13 MB",
    rating: 4.2,
    ratingCount: 18,
    commentCount: 3,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "布迪厄对法国农村单身男性现象的社会学研究。",
    coverGradient: 6,
    tags: ["农村社会学", "婚姻"],
    inLibrary: true,
    downloaded: false
  },
  {
    id: "book-015",
    title: "亲密关系的变革",
    author: "吉登斯, Anthony Giddens",
    publisher: "",
    year: 2001,
    language: "中文",
    fileType: "PDF",
    fileSize: "11.98 MB",
    rating: 4.5,
    ratingCount: 35,
    commentCount: 8,
    category: "Social Science - Sociology",
    categoryPath: ["Main", "Social Science - Sociology"],
    description: "吉登斯探讨现代社会中亲密关系转型的经典著作。",
    coverGradient: 1,
    tags: ["亲密关系", "现代性", "吉登斯"],
    inLibrary: true,
    downloaded: false
  },
  // ============ 新增书籍数据 ============
  {
    id: "book-016",
    title: "百年孤独",
    author: "加西亚·马尔克斯",
    publisher: "南海出版公司",
    year: 2011,
    language: "中文",
    fileType: "EPUB",
    fileSize: "1.2 MB",
    rating: 4.9,
    ratingCount: 350,
    commentCount: 85,
    category: "Fiction - Literature",
    categoryPath: ["Main", "Fiction - Literature"],
    description: "魔幻现实主义文学的代表作，讲述了布恩迪亚家族七代人的传奇故事。",
    coverGradient: 3,
    tags: ["魔幻现实主义", "诺贝尔文学奖", "拉美文学"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-017",
    title: "1984",
    author: "George Orwell",
    publisher: "Penguin Books",
    year: 1949,
    language: "英语",
    fileType: "EPUB",
    fileSize: "890 KB",
    rating: 4.8,
    ratingCount: 420,
    commentCount: 92,
    category: "Fiction - Dystopian",
    categoryPath: ["Main", "Fiction - Dystopian"],
    isbn13: "9780451524935",
    description: "A dystopian social science fiction novel that explores themes of totalitarianism, surveillance, and thought control.",
    coverGradient: 5,
    tags: ["dystopia", "classic", "political fiction"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-018",
    title: "活着",
    author: "余华",
    publisher: "作家出版社",
    year: 2012,
    language: "中文",
    fileType: "EPUB",
    fileSize: "456 KB",
    rating: 4.9,
    ratingCount: 280,
    commentCount: 65,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "讲述了农村人福贵悲惨的人生遭遇，展现了一个人面对苦难的坚韧与生命的意义。",
    coverGradient: 2,
    tags: ["余华", "生命", "苦难"],
    inLibrary: true,
    downloaded: false
  },
  {
    id: "book-019",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen, Charles E. Leiserson",
    publisher: "MIT Press",
    year: 2022,
    language: "英语",
    fileType: "PDF",
    fileSize: "58.3 MB",
    rating: 4.9,
    ratingCount: 520,
    commentCount: 110,
    category: "Computer Science - Algorithms",
    categoryPath: ["Main", "Computer Science - Algorithms"],
    isbn13: "9780262046305",
    description: "The leading textbook on computer algorithms, covering a broad range of algorithms in depth.",
    coverGradient: 6,
    tags: ["algorithms", "computer science", "CLRS"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-020",
    title: "红楼梦",
    author: "曹雪芹",
    publisher: "人民文学出版社",
    year: 2008,
    language: "中文",
    fileType: "EPUB",
    fileSize: "2.8 MB",
    rating: 4.9,
    ratingCount: 380,
    commentCount: 95,
    category: "Fiction - Classical Literature",
    categoryPath: ["Main", "Fiction - Classical Literature"],
    description: "中国古典四大名著之首，描写了贾、史、王、薛四大家族的兴衰历史。",
    coverGradient: 4,
    tags: ["四大名著", "古典文学", "曹雪芹"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-021",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    publisher: "Gallimard",
    year: 1943,
    language: "法语",
    fileType: "PDF",
    fileSize: "12.5 MB",
    rating: 4.9,
    ratingCount: 450,
    commentCount: 120,
    category: "Fiction - Children",
    categoryPath: ["Main", "Fiction - Children"],
    isbn13: "9782070612758",
    description: "Un conte poétique et philosophique qui aborde des thèmes comme l'amitié, l'amour et le sens de la vie.",
    coverGradient: 1,
    tags: ["classique", "philosophie", "enfants"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-022",
    title: "Python编程：从入门到实践",
    author: "Eric Matthes",
    publisher: "人民邮电出版社",
    year: 2020,
    language: "中文",
    fileType: "PDF",
    fileSize: "35.6 MB",
    rating: 4.7,
    ratingCount: 290,
    commentCount: 72,
    category: "Computer Science - Programming",
    categoryPath: ["Main", "Computer Science - Programming"],
    isbn13: "9787115546081",
    description: "一本全面的Python入门教程，涵盖基础知识和项目实战。",
    coverGradient: 2,
    tags: ["Python", "编程入门", "项目实战"],
    inLibrary: true,
    downloaded: true
  },
  {
    id: "book-023",
    title: "人类简史",
    author: "尤瓦尔·赫拉利",
    publisher: "中信出版社",
    year: 2017,
    language: "中文",
    fileType: "EPUB",
    fileSize: "4.2 MB",
    rating: 4.8,
    ratingCount: 410,
    commentCount: 88,
    category: "Non-Fiction - History",
    categoryPath: ["Main", "Non-Fiction - History"],
    isbn13: "9787508660752",
    description: "从认知革命、农业革命到科学革命，全面审视人类历史的演进。",
    coverGradient: 3,
    tags: ["历史", "人类学", "畅销书"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-024",
    title: "Atomic Habits",
    author: "James Clear",
    publisher: "Avery",
    year: 2018,
    language: "英语",
    fileType: "EPUB",
    fileSize: "2.1 MB",
    rating: 4.8,
    ratingCount: 380,
    commentCount: 95,
    category: "Self-Help",
    categoryPath: ["Main", "Self-Help"],
    isbn13: "9780735211292",
    description: "An easy and proven way to build good habits and break bad ones through tiny changes.",
    coverGradient: 5,
    tags: ["habits", "self-improvement", "psychology"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-025",
    title: "围城",
    author: "钱钟书",
    publisher: "人民文学出版社",
    year: 1991,
    language: "中文",
    fileType: "EPUB",
    fileSize: "680 KB",
    rating: 4.7,
    ratingCount: 220,
    commentCount: 55,
    category: "Fiction - Peoples & Cultures - Fiction",
    categoryPath: ["Main", "Fiction - Peoples & Cultures - Fiction"],
    description: "中国现代文学经典，以幽默讽刺的笔触描写了抗战时期知识分子的生活。",
    coverGradient: 4,
    tags: ["讽刺小说", "知识分子", "钱钟书"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-026",
    title: "ノルウェイの森",
    author: "村上春樹",
    publisher: "講談社",
    year: 1987,
    language: "日语",
    fileType: "EPUB",
    fileSize: "1.5 MB",
    rating: 4.6,
    ratingCount: 180,
    commentCount: 42,
    category: "Fiction - Literature",
    categoryPath: ["Main", "Fiction - Literature"],
    isbn13: "9784062748681",
    description: "村上春樹の代表作。1960年代の東京を舞台に、青年ワタナベの恋愛と喪失を描く。",
    coverGradient: 6,
    tags: ["村上春樹", "恋愛", "青春"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-027",
    title: "Design Patterns",
    author: "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
    publisher: "Addison-Wesley",
    year: 1994,
    language: "英语",
    fileType: "PDF",
    fileSize: "18.9 MB",
    rating: 4.8,
    ratingCount: 320,
    commentCount: 78,
    category: "Computer Science - Software Engineering",
    categoryPath: ["Main", "Computer Science - Software Engineering"],
    isbn13: "9780201633610",
    description: "The classic book on software design patterns, known as the Gang of Four book.",
    coverGradient: 2,
    tags: ["design patterns", "GoF", "software engineering"],
    inLibrary: true,
    downloaded: false
  },
  {
    id: "book-028",
    title: "鲁迅全集",
    author: "鲁迅",
    publisher: "人民文学出版社",
    year: 2005,
    language: "中文",
    fileType: "PDF",
    fileSize: "125.8 MB",
    rating: 4.9,
    ratingCount: 260,
    commentCount: 62,
    category: "Fiction - Classical Literature",
    categoryPath: ["Main", "Fiction - Classical Literature"],
    description: "收录鲁迅先生的全部作品，包括小说、散文、杂文等。",
    coverGradient: 1,
    tags: ["鲁迅", "现代文学", "全集"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-029",
    title: "Clean Code",
    author: "Robert C. Martin",
    publisher: "Prentice Hall",
    year: 2008,
    language: "英语",
    fileType: "PDF",
    fileSize: "22.4 MB",
    rating: 4.7,
    ratingCount: 390,
    commentCount: 85,
    category: "Computer Science - Software Engineering",
    categoryPath: ["Main", "Computer Science - Software Engineering"],
    isbn13: "9780132350884",
    description: "A handbook of agile software craftsmanship that teaches best practices for writing clean, maintainable code.",
    coverGradient: 3,
    tags: ["clean code", "programming", "best practices"],
    inLibrary: true,
    downloaded: true
  },
  {
    id: "book-030",
    title: "思考，快与慢",
    author: "丹尼尔·卡尼曼",
    publisher: "中信出版社",
    year: 2012,
    language: "中文",
    fileType: "EPUB",
    fileSize: "3.8 MB",
    rating: 4.7,
    ratingCount: 340,
    commentCount: 78,
    category: "Psychology",
    categoryPath: ["Main", "Psychology"],
    isbn13: "9787508633558",
    description: "诺贝尔经济学奖得主的经典之作，揭示了人类思维的两个系统。",
    coverGradient: 5,
    tags: ["心理学", "行为经济学", "诺贝尔奖"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-031",
    title: "Der Prozess",
    author: "Franz Kafka",
    publisher: "Fischer Taschenbuch",
    year: 1925,
    language: "德语",
    fileType: "EPUB",
    fileSize: "520 KB",
    rating: 4.5,
    ratingCount: 150,
    commentCount: 35,
    category: "Fiction - Literature",
    categoryPath: ["Main", "Fiction - Literature"],
    isbn13: "9783596200351",
    description: "Kafkas unvollendeter Roman über Josef K., der eines Morgens verhaftet wird, ohne zu wissen warum.",
    coverGradient: 4,
    tags: ["Kafka", "Existenzialismus", "Klassiker"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-032",
    title: "Machine Learning",
    author: "Tom M. Mitchell",
    publisher: "McGraw-Hill",
    year: 1997,
    language: "英语",
    fileType: "PDF",
    fileSize: "28.6 MB",
    rating: 4.6,
    ratingCount: 280,
    commentCount: 65,
    category: "Computer Science - Machine Learning",
    categoryPath: ["Main", "Computer Science - Machine Learning"],
    isbn13: "9780070428072",
    description: "A comprehensive introduction to the field of machine learning, covering fundamental concepts and algorithms.",
    coverGradient: 6,
    tags: ["machine learning", "AI", "algorithms"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-033",
    title: "解忧杂货店",
    author: "东野圭吾",
    publisher: "南海出版公司",
    year: 2014,
    language: "中文",
    fileType: "EPUB",
    fileSize: "1.1 MB",
    rating: 4.6,
    ratingCount: 310,
    commentCount: 72,
    category: "Fiction - Mystery",
    categoryPath: ["Main", "Fiction - Mystery"],
    isbn13: "9787544270878",
    description: "东野圭吾最温情的作品，讲述一家神奇杂货店为人们排忧解难的故事。",
    coverGradient: 1,
    tags: ["东野圭吾", "治愈", "温情"],
    inLibrary: true,
    downloaded: false
  },
  {
    id: "book-034",
    title: "The Art of War",
    author: "Sun Tzu",
    publisher: "Oxford University Press",
    year: 2007,
    language: "英语",
    fileType: "PDF",
    fileSize: "8.2 MB",
    rating: 4.7,
    ratingCount: 420,
    commentCount: 95,
    category: "Non-Fiction - Philosophy",
    categoryPath: ["Main", "Non-Fiction - Philosophy"],
    isbn13: "9780195014761",
    description: "The ancient Chinese military treatise that has influenced warfare and business strategy for centuries.",
    coverGradient: 2,
    tags: ["strategy", "philosophy", "classics"],
    inLibrary: false,
    downloaded: false
  },
  {
    id: "book-035",
    title: "月亮与六便士",
    author: "毛姆",
    publisher: "上海译文出版社",
    year: 2016,
    language: "中文",
    fileType: "EPUB",
    fileSize: "890 KB",
    rating: 4.7,
    ratingCount: 290,
    commentCount: 68,
    category: "Fiction - Literature",
    categoryPath: ["Main", "Fiction - Literature"],
    description: "以高更为原型，讲述一个股票经纪人为追求艺术理想抛弃一切的故事。",
    coverGradient: 3,
    tags: ["毛姆", "艺术", "理想"],
    inLibrary: false,
    downloaded: false
  }
];

// 评论数据
export const comments: Comment[] = [
  {
    id: "comment-1",
    bookId: "5755174",
    userName: "卓卓",
    content: "是繁体字的～（满字数满字数满字数满字数满字数满字数满字数满字数）",
    timeAgo: "4 years ago",
    likes: 12,
    replies: 2
  },
  {
    id: "comment-2",
    bookId: "5755174",
    userName: "lwy",
    content: "酷！虽然很卡但是有用",
    timeAgo: "1 year ago",
    likes: 5,
    replies: 0
  },
  {
    id: "comment-3",
    bookId: "5755174",
    userName: "佳文",
    content: "2024年12月29日23:35:22",
    timeAgo: "1 year ago",
    likes: 3,
    replies: 0
  },
  {
    id: "comment-4",
    bookId: "5755174",
    userName: "需要简繁体书互转，苹果商店下载「Epub繁简通」",
    content: "今天最有感触的一句话「人生是假的，你如果把他当真，你就受苦了」。",
    timeAgo: "4 months ago",
    likes: 8,
    replies: 1
  }
];

// 推荐书籍列表
export const recommendedBooks = books.slice(0, 8);

// 书单数据
export const bookLists: BookList[] = [
  { id: "list-1", title: "费曼的彩虹", category: "其他", bookCount: 15, coverGradient: 3 },
  { id: "list-2", title: "第二十二条军规（纪念版）", category: "文学", bookCount: 8, coverGradient: 4 },
  { id: "list-3", title: "红楼梦 [HONG LOU MENG (2-VOLUME-SET, 120...", category: "豆瓣图书TOP250-20...", bookCount: 25, coverGradient: 5 },
  { id: "list-4", title: "青春期·陈染精华子的正面管教", category: "GU YH", bookCount: 12, coverGradient: 2 },
  { id: "list-5", title: "新中国70年长篇小说典藏", category: "典藏小说", bookCount: 70, coverGradient: 1 },
  { id: "list-6", title: "国家大机遇作家作品...", category: "文学", bookCount: 30, coverGradient: 6 },
  { id: "list-7", title: "三体", category: "小说·精品", bookCount: 3, coverGradient: 5 }
];

// 用户图书馆数据（已收藏的书）
export const userLibraryBooks = books.filter(book => book.inLibrary);

// 搜索相关函数
export function searchBooks(query: string): Book[] {
  const lowerQuery = query.toLowerCase();
  return books.filter(book => 
    book.title.toLowerCase().includes(lowerQuery) ||
    book.author.toLowerCase().includes(lowerQuery) ||
    book.description.toLowerCase().includes(lowerQuery) ||
    book.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// 按分类筛选
export function getBooksByCategory(category: string): Book[] {
  return books.filter(book => book.category.includes(category));
}

// 获取单本书
export function getBookById(id: string): Book | undefined {
  return books.find(book => book.id === id);
}

// 获取书籍评论
export function getCommentsByBookId(bookId: string): Comment[] {
  return comments.filter(comment => comment.bookId === bookId);
}

// 获取相关书籍推荐
export function getRelatedBooks(bookId: string, limit: number = 6): Book[] {
  const currentBook = getBookById(bookId);
  if (!currentBook) return books.slice(0, limit);
  
  // 按相同分类或作者推荐
  const related = books.filter(book => 
    book.id !== bookId && 
    (book.category === currentBook.category || book.author === currentBook.author)
  );
  
  // 如果相关书籍不够，补充其他书籍
  if (related.length < limit) {
    const others = books.filter(book => 
      book.id !== bookId && !related.includes(book)
    );
    return [...related, ...others].slice(0, limit);
  }
  
  return related.slice(0, limit);
}

