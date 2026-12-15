export type BlogSection = {
  heading: string;
  paragraphs: string[];
  /** 在表格之后显示的正文，保留文章阅读顺序。 */
  afterTableParagraphs?: string[];
  blocks?: Array<
    | { type: "paragraph"; text: string; links?: Array<{ text: string; url: string }> }
    | { type: "list"; items: string[] }
  >;
  bullets?: string[];
  links?: Array<{ label: string; href: string }>;
  table?: { headers: string[]; rows: string[][]; mobileCards?: boolean };
  image?: {
    src: string;
    alt: string;
    caption?: string;
    width?: number;
    height?: number;
    layout?: "wide" | "compact";
  };
  qrCard?: {
    title: string;
    cta?: string;
    image: { src: string; alt: string };
    textLines: string[];
  };
  subsections?: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  publishedAt: string;
  /** 真实修改日期；缺省时与 publishedAt 一致 */
  updatedAt?: string;
  /** 独立 SEO 标题（不含站点 title template 重复后缀） */
  seoTitle?: string;
  author?: string;
  authorType?: "Person" | "Organization";
  brand?: string;
  organization?: string;
  topics?: string[];
  ogImage?: { src: string; alt: string; width?: number; height?: number };
  relatedSlugs?: string[];
  /** 标题下方导语（非 H2） */
  lead?: string[];
  /** FAQ（用于页面展示与 FAQPage schema） */
  faqItems?: Array<{ q: string; a: string }>;
  sources?: Array<{
    id: string;
    title: string;
    publisher: string;
    url: string;
    date?: string | null;
    note?: string;
  }>;
  sourceNote?: string;
  sourcesVerifiedAt?: string;
  bottomCta?: {
    primary: { label: string; modalTitle: string; qrImageSrc: string; qrAlt: string };
    secondary: { label: string; href: string };
  };
  sections: BlogSection[];
};

export const DEFAULT_BLOG_AUTHOR = "黄老师";

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "school-first-aid-training-staff-students-drills",
    "title": "学校急救培训怎么安排？教职工、学生与校园演练的分层方案",
    "seoTitle": "学校急救培训怎么安排？教职工CPR AED与学生分层学习｜都会急救",
    "excerpt": "学校组织急救培训，先分清教职工技能训练、学生适龄学习和校园协同演练。附五类人员需求表、演练复盘问题与团体培训咨询清单。",
    "description": "学校怎样安排CPR与AED急救培训？结合教育部公开通知与AHA规划清单，区分教职工、学生和校园演练的目标，核对实操、场地与后续记录，并说明政策适用边界。",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "学校急救培训",
      "教职工CPR AED培训",
      "学生急救教育",
      "校园急救演练"
    ],
    "relatedSlugs": [
      "restart-a-heart-day-workplace-school-checklist",
      "why-first-aid-hands-on-practice-matters",
      "experienced-aha-instructor-teaching-quality"
    ],
    "lead": [
      "学校准备开展急救培训时，值得先回答的不是“全校上一场多长的课”，而是“哪些人需要练会技能，哪些学生适合学什么，课堂内容怎样接到校园现场”。教职工、学生和现场协作人员的学习目标并不相同。",
      "可以把方案分成三部分：教职工按岗位参加适用的技能训练，学生按学段和能力进行学习，相关人员再通过模拟演练核对校园联络与接应。本文面向学校行政、安全管理与培训组织者，提供需求沟通建议；具体教学和考核应按适用课程执行。"
    ],
    "sections": [
      {
        "heading": "一、先分清人员，再确定培训目标",
        "paragraphs": [
          "在统计总人数之前，可先把岗位、在校时段、已有培训情况和希望解决的问题列出来。这样更容易发现：某些人员需要完整的技能学习，另一些人员需要补齐现场沟通与接应，学生则需要适合其年龄和能力的内容。",
          "下面的表格是都会急救整理的需求沟通示例，不是法定岗位分工或统一课程标准。同一人可能兼任多个角色，最终安排应由学校与培训方结合实际确认。"
        ],
        "table": {
          "headers": [
            "人员或角色",
            "先核对的需求",
            "适合讨论的安排"
          ],
          "mobileCards": true,
          "rows": [
            [
              "校医、卫生保健及学校指定的响应人员",
              "职责、既有培训与当前需要补足的技能",
              "按实际职责确认课程，安排个人操作与反馈，并衔接学校应急预案"
            ],
            [
              "体育教师、班主任及其他教职工",
              "常驻教学区域、课外活动与在校时段",
              "确认适用的CPR与AED实操内容，兼顾不同场所和时段的人员覆盖"
            ],
            [
              "门卫、宿管、保安与物业人员",
              "校门、宿舍与设备点位的联络和接应方式",
              "按岗位确认所需技能，练习准确说明地点、联络与引导接应"
            ],
            [
              "学生",
              "学段、身心特点、已有学习基础与教学支持需要",
              "采用适龄讲解、示范和适合能力的练习，避免直接照搬成人班的进度与考核"
            ],
            [
              "学校组织联系人",
              "课程目标、分组、场地、师资与后续协调",
              "汇总需求，确认每组安排，记录未完成项目与演练改进事项"
            ]
          ]
        }
      },
      {
        "heading": "二、政策强调分层实施，不能把项目通知当成通用报名承诺",
        "paragraphs": [
          "教育部办公厅落款2026年1月29日的“守护生命第一课”公益项目通知，提出按学段开展急救教育，并将师资培训、训练设备和课程资源纳入安排。通知对项目地区作了分期部署；页面标注的发布日期为2026年3月4日。[S1]",
          "这为学校按对象组织学习提供了参考，但不能据此推导出每所学校现在都能免费获配设备、免费培训，或必须参加某一种商业认证课程。本文也不表示都会急救是该公益项目的承办单位。项目参与安排应向当地教育主管部门核实。"
        ]
      },
      {
        "heading": "三、教职工实操与学生学习，分别确认内容和完成要求",
        "paragraphs": [
          "教职工参加技能课程时，组织者可事先询问：每个人有哪些练习机会，是否有操作反馈，如何分组，完成要求是什么。讲座签到、观看示范、完成实操和通过适用考核，是不同的记录，不宜互相替代。",
          "学生教学则应先确认学段、理解能力和课堂条件。低龄学生可从识别需要求助的情境、找到可信赖的成人等适龄内容展开；是否安排以及怎样安排操作练习，应由教师和培训方按课程与学生情况确定，不以年龄或听过讲座就推断其已经具备独立处置能力。",
          "校园可能涉及成人和儿童等不同对象，咨询时应说明希望覆盖的人群，由教学人员确认适用内容。不要让学生互相充当胸外按压的练习对象；相关操作练习应使用适当的训练器材并接受指导。"
        ],
        "links": [
          {
            "label": "了解实操、反馈与课程质量",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "怎样看待导师的教学质量",
            "href": "/blog/experienced-aha-instructor-teaching-quality"
          }
        ]
      },
      {
        "heading": "四、把技能课堂接到校园现场，演练重点是发现障碍",
        "paragraphs": [
          "AHA更新于2025年4月的心脏急救响应计划清单，将人员协调、设备管理、持续培训、模拟演练与事后复盘放在同一套准备工作中。[S2] 这里引用的是组织框架，不能直接视为中国学校的强制要求，或把其中的美国联络号码照搬到国内。",
          "学校可以选一个具体场景讨论，例如体育课期间有人需要帮助。先画清楚教学区域、值班人员、设备位置和救护人员入口，再约定谁发起联络、谁说明位置、谁协助取用设备、谁引导接应。现场救护人员的具体判断和操作，仍应依据所受培训和专业指导。",
          "模拟演练时，应提前告知参与者和相关岗位，使用模拟呼叫，不占用真实120线路；技能演练使用模拟人和训练设备，并保持现场急救设备可供真实事件使用。学生不应被安排承担替代成人响应人员的责任。",
          "复盘可以围绕四个问题：地点是否说得清楚；校门或楼门是否影响接应；需要联系的人是否能及时联系到；发现的问题由谁、在什么时间前确认改进。把问题和负责人写下来，比仅保留一次活动合影更方便后续跟进。"
        ]
      },
      {
        "heading": "五、课程结束后，把学习记录与校园改进分别跟进",
        "paragraphs": [
          "课程记录可按实际情况区分到场、练习、考核和待补项目；校园演练记录则关注联络、路线、协作及待改事项。两类记录用途不同，不能用一次演练完成证明替代个人技能考核。",
          "人员岗位、校区布局或开放时段发生变化时，可重新核对名单与联络方式。后续复练内容和时间应结合实际情况与培训方商定，不自行宣布一个适用于所有学校的固定周期，也不把课程完成卡等同于教学资质。",
          "如学校计划让教师进一步承担急救教学，应另行确认相应的师资培养与授权要求。学习者课程、教师发展项目和某一课程体系的导师资格，不能只凭名称相近就视为同一件事。"
        ]
      },
      {
        "heading": "六、咨询学校团体培训前，先整理这份需求",
        "paragraphs": [
          "可以这样描述需求：“我们在【城市】，是一所【学校类型及学段】学校，涉及【校区与主要场所】；希望为【岗位、人数及学生学段】安排急救学习，现有培训基础是【情况】，已有设备与可用教室为【情况】，可讨论的日期是【时间范围】。”",
          "再分别确认课程名称、授课对象、实操与考核、教学语言、场地条件、费用和服务范围。如果还涉及学生教学、校园演练或师资培养，应单独说明，避免默认全部包含在同一次教职工课程中。具体能否开展及怎样安排，以沟通后确认的方案为准。",
          "学校组织者可向都会急救咨询适用的团体培训安排；教师个人希望先学习急救，可查看所在城市已确认的课程日期。没有合适的日期时，先咨询下一期，不把历史排期当作当前可报名班次。"
        ],
        "links": [
          {
            "label": "咨询学校与企业团体培训需求",
            "href": "/enterprise-training#enterprise-contact"
          },
          {
            "label": "查看个人报名城市与已确认排期",
            "href": "/cities"
          },
          {
            "label": "提交课程需求与待确认事项",
            "href": "/contact#inquiry"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "全校办一场急救讲座，就算完成所有人的技能培训了吗？",
        "a": "不宜这样认定。讲座可用于知识普及，技能课程是否完成还要看适用的练习、考核与完成要求。组织者应按实际活动分别记录。"
      },
      {
        "q": "学生可以与教职工直接使用同一套课程安排吗？",
        "a": "应先核对学段、能力、学习目标与课程要求。教职工技能训练、学生适龄学习和校园联络演练可以衔接，但不必使用同一进度与考核方式。"
      },
      {
        "q": "学校已经有AED，还需要把联络和接应纳入准备吗？",
        "a": "需要一并考虑人员和现场协作。可通过模拟情境核对设备位置、开放时段、场地入口及人员联系，把发现的障碍记录并跟进。"
      },
      {
        "q": "学校参加AHA课程，是教育部该公益项目的统一要求吗？",
        "a": "本文所引通知不能作为学校必须参加AHA课程的依据。公益项目实施与学校自行选择培训应分别核实；都会急救具体课程和服务范围需另行沟通确认。"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "publisher": "中华人民共和国教育部",
        "title": "教育部办公厅关于开展“守护生命第一课”公益项目工作的通知",
        "url": "https://www.moe.gov.cn/srcsite/A06/s3321/202603/t20260323_1431825.html",
        "date": "2026-03-04",
        "note": "通知落款2026年1月29日，页面生成日期2026年1月30日，页面标注发布日期2026年3月4日；不根据URL中的日期猜测发布时间。核对分类分层、分期部署及培训任务，仅作组织背景参考。"
      },
      {
        "id": "S2",
        "publisher": "美国心脏协会（AHA）",
        "title": "Cardiac Emergency Response Plan — Planning Checklist",
        "url": "https://cpr.heart.org/en/-/media/CPR-Files/Training-Programs/2025-CERP/CERP-Planning-Checklist042025.pdf",
        "date": null,
        "note": "文件标明2025年4月更新，未标注具体日。仅引用人员、设备、培训、演练与复盘的规划框架，不将美国要求或号码写成中国学校的规定。"
      }
    ],
    "sourcesVerifiedAt": "2026-12-14",
    "sourceNote": "公开资料核验至2026年12月14日。人员表、需求模板和复盘问题为都会急救整理的沟通建议；不代表政策原文、具体课程标准或已确认服务承诺。",
    "publishedAt": "2026-12-15"
  },
  {
    "slug": "experienced-aha-instructor-teaching-quality",
    "title": "有经验的AHA导师，应该是什么样？",
    "seoTitle": "有经验的AHA导师应具备哪些特点？教学质量与导师手册｜都会急救",
    "excerpt": "评价AHA导师的教学经验，应落到学员是否掌握技能。结合一次成人CPR课堂观察，讨论导师手册、规范练习、讲解取舍、准确反馈与客观考核。",
    "description": "有经验的AHA导师应该具备哪些特点？从成人CPR教学案例出发，讨论如何用好导师手册、保护实操时间、审慎补充知识，并以学员表现检查教学质量。",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "AHA导师",
      "急救教学质量",
      "AHA导师手册",
      "CPR实操教学",
      "技能反馈与考核"
    ],
    "relatedSlugs": [
      "why-first-aid-hands-on-practice-matters",
      "fenyang-hospital-first-aid-training-base"
    ],
    "lead": [
      "评价一位AHA导师是否有经验，我们很容易想到教了多少年、上过多少堂课，或者能讲出多少案例。对我来说，更值得关注的是：课程结束时，学员是否真正理解了要求，能不能把急救技能做正确，并完成有质量的操作。",
      "我也越来越体会到，按照导师手册进行教学，本身就是一件很有价值的事。手册值得认真研究、反复使用。经验积累得越多，越有必要检查：自己的讲解、示范和练习安排，是否仍然服务于学员的学习目标。",
      "本文结合我的课堂观察讨论教学质量，其中的自查建议是个人教学思考，不是AHA另行制定的一套导师评级标准。"
    ],
    "sections": [
      {
        "heading": "一、先看学员学会了什么",
        "paragraphs": [
          "课堂气氛活跃、故事精彩、学员愿意听，都可以帮助教学。但评价课程效果，还需要回到学员的实际表现：轮到他独立操作时，能否按要求完成？发现问题、得到反馈后，能否作出正确调整？",
          "我会特别留意那些容易被一句“大家都明白了吧”带过的地方。有的学员能复述步骤，操作时却会混淆；有的学员跟着导师能做，少了提示就不知道下一步。只有让每个人实际操作，这些问题才有机会被看见。",
          "技能考核也应按对应课程的标准进行。不能因学员认真、课堂气氛好，就把没有完成的动作算作完成。课堂中的表现能够帮助我们检查教学效果，但一次通过考核，并不能保证今后在所有真实场景中都能处理得当。"
        ]
      },
      {
        "heading": "二、经验越多，越值得重新读懂导师手册",
        "paragraphs": [
          "AHA公开的《2026年导师基础课程候选人工作手册》将按对应导师手册和教案授课、准确客观地考核，列为导师核心能力。它也说明，教案帮助导师把握每课目标、明确职责，并保持课程之间的一致性。[S1]",
          "我对导师手册的理解是：它帮助我们把注意力放回学习目标，检查一堂课中什么需要讲清、什么需要练习、什么需要验证。熟悉这些安排后，导师才能更从容地观察学员，而不是临场想到什么就不断往课堂里加。",
          "按照手册教学，同样需要导师作出细致判断。眼前这个人为什么做不出来？刚才的解释有没有被误解？同样的提示，对这组学员是否足够清楚？这些都需要经验。",
          "成熟的教学经验，可以用来识别困难、调整表达、提供反馈，同时守住相应课程的要求。备课与授课应使用对应课程当前适用的手册和配套材料；当记忆、个人习惯与材料有出入时，先核对依据。"
        ]
      },
      {
        "heading": "三、一次成人CPR练习，给我的提醒",
        "paragraphs": [
          "我曾观察到一位经验丰富的导师，在成人CPR的人工呼吸练习环节，为练习衔接节奏，让学员做10次胸外按压，再做2次人工呼吸。后来到了技能考核，有两名学员也按照10∶2完成按压与通气。",
          "这里的10∶2是需要警惕的教学混淆，不是本文推荐的操作或练习方式。作为规范对照，在成人心搏骤停、尚未建立高级气道并采用按压结合通气的循环时，AHA 2025成人基础生命支持指南列出的比例是30∶2。[S2] 这一情境不能不加区分地推广到所有年龄和所有救援场景。",
          "这只是一次课堂观察，不能据此证明两名学员的错误完全由这项练习造成。但它提醒我：导师心中可能清楚“这只是临时练法”，学员记住的，却可能就是自己反复做过的动作组合。",
          "练习怎样设计，会影响学员理解正式流程。与其临时创造一个容易混淆的比例，我更愿意按相应手册的安排开展技能练习，并检查学员回到完整流程后是否仍能正确操作。如果出现偏差，就需要及时纠正、重新练习，再按课程要求评价。"
        ]
      },
      {
        "heading": "四、把时间留给学员练习，也是一种教学能力",
        "paragraphs": [
          "一堂课的时间有限。讲解不断延长，实际操作、观察和纠正所能分到的时间就会减少。导师讲得投入时，尤其需要留意这一点。",
          "对初学者而言，一次课里加入过多延伸内容，可能使他们更难分清哪些是本课必须掌握的要点。这是我在教学中需要警惕的风险，不能简单理解成“知识越少越好”或“所有拓展都有害”。",
          "我更愿意把时间用在这样的过程上：学员完成一次操作，导师发现具体问题，给出清楚的反馈，再让学员尝试。还没有掌握的人，应有机会继续练习，而不是在最后匆匆跟着大家做一遍。",
          "控制讲解的范围，需要备课时就作出取舍。与本课目标关联较弱的问题，可以记录下来，在不挤占规定教学活动的前提下，另行讨论或提供可靠资料。"
        ]
      },
      {
        "heading": "五、补充知识之前，先问四个问题",
        "paragraphs": [
          "有依据、贴近学员场景的案例或解释，可以帮助理解。需要谨慎的是，把个人经验、流传的说法，或者尚未核实的判断，直接讲成所有学员都应遵循的规则。",
          "我建议每次准备增加内容时，先问自己："
        ],
        "blocks": [
          {
            "type": "list",
            "items": [
              "依据是什么？能否找到可核查的可靠资料，还是只凭“我一直这样教”？",
              "适用条件是什么？是否把特殊对象或特定场景的做法，讲成了通用要求？",
              "它服务于本课哪个学习目标？是否会改变或混淆学员需要掌握的流程？",
              "现在讲是否合适？学员能否消化，是否会挤占练习与反馈时间？"
            ]
          },
          {
            "type": "paragraph",
            "text": "有依据的内容，也需要判断是否适合放进这一节课。某项医学知识本身正确，并不意味着它适合用来替换课程的既定教学内容。"
          },
          {
            "type": "paragraph",
            "text": "对暂时不能确认的问题，导师可以坦诚说明需要查证，再用可靠资料回应。愿意核对和修正自己的说法，是我看重的专业态度。"
          }
        ]
      },
      {
        "heading": "六、反馈要具体，判断也需要依据",
        "paragraphs": [
          "“很好”“再快一点”“注意动作”，有时不足以帮助学员理解问题。有效的反馈，应尽量指出眼前的具体表现，让学员知道哪里已经做到、哪一点需要调整，并在下一次操作中检查是否改善。",
          "AHA 2025复苏教育科学指南推荐在公众和专业人员的CPR技能训练中使用反馈设备，并指出单靠目测评价CPR质量存在可靠性局限。[S3] 导师也需要熟悉设备，理解反馈结果，再结合课程要求指导学员。",
          "经验的价值，可以体现在更早发现偏差、更准确地解释问题，以及更有耐心地帮助学员改正。课堂里的熟练、表达上的自信，都需要接受学员实际表现的检验。"
        ]
      },
      {
        "heading": "七、我会用这些问题检查自己的教学",
        "paragraphs": [
          "以下是根据上述观察整理的自查清单，可供导师备课和课后复盘使用；它不替代AHA正式课程要求。"
        ],
        "table": {
          "headers": [
            "观察重点",
            "我会追问自己"
          ],
          "mobileCards": true,
          "rows": [
            [
              "课程依据",
              "使用的手册与配套材料是否适用？临时调整有没有偏离课程要求？"
            ],
            [
              "表达清楚",
              "学员能否分清必须掌握的流程、适用条件和补充解释？"
            ],
            [
              "练习充分",
              "每个人是否真正操作过？需要改进的人是否得到再次练习的机会？"
            ],
            [
              "反馈准确",
              "我是否看到了具体问题，并验证反馈后有没有改善？"
            ],
            [
              "考核客观",
              "评价依据是否一致？是否把到场、认真听讲与技能达标混为一谈？"
            ],
            [
              "持续改进",
              "本次出现的错误，是否也提示我修改表达、核对材料或调整教学组织？"
            ]
          ]
        },
        "links": [
          {
            "label": "延伸阅读：急救培训为什么必须重视实操练习",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "查看个人急救课程与开课城市",
            "href": "/cities"
          },
          {
            "label": "了解企业团体培训安排",
            "href": "/enterprise-training"
          }
        ],
        "afterTableParagraphs": [
          "我希望自己积累的经验，最终能体现在学员身上：他们更清楚该做什么，练习中的错误能够被发现和纠正，离开课堂时对自己掌握的技能有更准确的认识。",
          "导师手册的价值，也是在这样的教学过程中逐渐体会到的。当我们真正把它用起来，再认真观察学员，就会发现许多需要下功夫的地方，已经在课程目标和教学安排中有了清楚的指引。"
        ]
      }
    ],
    "sources": [
      {
        "id": "S1",
        "title": "2026 Instructor Essentials Instructor Candidate Workbook",
        "publisher": "American Heart Association",
        "url": "https://cpr.heart.org/en/-/media/CPR2-Files/Course-Materials/2026-Course-Materials/2026-Instructor-Essentials-Instructor-Candidate-Workbook.pdf",
        "date": "2026-04-14",
        "note": "日期见PDF封面；引用印刷页7的导师核心能力与教案用途。仅作公开导师培训依据，不冒充已核读所有课程版本的专用导师手册。"
      },
      {
        "id": "S2",
        "title": "Part 7: Adult Basic Life Support — 2025 AHA Guidelines",
        "publisher": "American Heart Association",
        "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support",
        "date": "2025",
        "note": "2025版指南，第8.4节成人按压与通气比例。引用限定于文中说明的成人情境；网页未标注自身发布日。"
      },
      {
        "id": "S3",
        "title": "Part 12: Resuscitation Education Science — 2025 AHA Guidelines",
        "publisher": "American Heart Association",
        "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/resuscitation-education-science",
        "date": "2025",
        "note": "2025版指南，第6.1节CPR训练反馈设备。引用教学表现与目测局限，不把课堂指标改善写成已证实提高所有真实救援结局；网页未标注自身发布日。"
      }
    ],
    "sourcesVerifiedAt": "2026-11-17",
    "sourceNote": "课堂案例来自作者的教学观察，不是对照研究。本文讨论教学质量；实际授课和技能考核应以对应课程当前适用的AHA材料为准。",
    "publishedAt": "2026-11-17"
  },
  {
    "slug": "fitness-certification-cpr-aed-requirements",
    "title": "健身教练考证需要 CPR/AED 证书吗？NSCA、ACSM、ACE、NASM 要求与纸质证书说明",
    "seoTitle": "健身教练CPR/AED证书要求与AHA纸质卡｜都会急救",
    "excerpt": "对照 NSCA、ACSM、ACE、NASM 的急救资格要求，区分 PADI 的 CPR 与 First Aid 前置条件，并说明中国大陆 AHA 纸质课程完成卡的使用与核验。",
    "description": "准备 NSCA、ACSM、ACE 或 NASM 健身认证？了解 CPR/AED、实操与提交时间要求，区分 PADI 急救条件，以及大陆 AHA 纸质证书如何使用和核验。",
    "publishedAt": "2026-10-22",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "健身教练CPR AED证书",
      "NSCA CPR AED",
      "ACSM CPR AED",
      "ACE成人CPR",
      "NASM CPR AED",
      "PADI急救培训",
      "AHA纸质证书",
      "Heartsaver"
    ],
    "relatedSlugs": [
      "aha-certificate-verification-mainland-china",
      "why-first-aid-hands-on-practice-matters",
      "reduce-risk-sudden-cardiac-arrest-during-exercise"
    ],
    "lead": [
      "准备健身教练、体能训练或潜水相关认证时，除了专业课程与考试，急救培训证明也是需要提前核对的材料。CPR 指心肺复苏，AED 指自动体外除颤器；它们与 First Aid（急救）相关，但不能把这些课程名称直接当成同一种资格。",
      "先看结论：NSCA-CPT、CSCS、ACSM-CPT 和 NASM-CPT 均设有 CPR/AED 要求；ACE 对成人 CPR 有明确要求，AED 则存在地区差异。PADI 部分进阶和职业课程要求 CPR 加急救培训，不能仅凭一张写着 CPR/AED 的卡就认定全部满足。"
    ],
    "sections": [
      {
        "heading": "一、四家常见健身认证，对急救证书分别有什么要求？",
        "paragraphs": [
          "下面按具体认证项目比较，资料核验日期为2026年10月22日。表格聚焦急救条件，不替代各项目对年龄、学历、专业背景等其他资格的要求。"
        ],
        "table": {
          "headers": [
            "认证项目",
            "急救培训要求",
            "什么时候需要准备"
          ],
          "rows": [
            [
              "NSCA-CPT / CSCS",
              "有效 CPR/AED，含动手技能考核。首次认证应按 NSCA 要求选择课程。",
              "可以先考，在考试日起1年内补交有效证明；所有资格满足后才取得认证。[S1][S2][S3]"
            ],
            [
              "ACSM-CPT / ACSM-EP",
              "有效成人 CPR/AED，须有现场、面对面的实操考核。",
              "申请或报名考试时核对资格；不接受完全没有现场实操的纯线上课程。[S4][S5][S6]"
            ],
            [
              "ACE Certified Personal Trainer",
              "有效成人 CPR，含现场或虚拟实操技能考核；AED 要求因地区而异。",
              "注册及参加认证考试时须符合资格，证书应在考试日有效。[S7][S8][S9]"
            ],
            [
              "NASM-CPT（NCCA认证考试）",
              "有效 CPR/AED。NASM 对其指定线上课程另有接受安排。",
              "考试前取得，考试当天须出示有效证明；购买学习课程与参加认证考试是不同环节。[S10][S11]"
            ]
          ],
          "mobileCards": true
        },
        "blocks": [
          {
            "type": "paragraph",
            "text": "ACE 的官方页面对 AED 必需地区的列举存在差异，但均不能支持“中国大陆报考 ACE 一律强制 AED”的说法。对于实际训练场景，学习 AED 仍有价值；学习建议与考试硬性条件应分开理解。[S7][S8]"
          },
          {
            "type": "paragraph",
            "text": "ACSM-CEP 属于不同层级，现行资格列有 BLS、ACLS 或 Professional Rescuer CPR，并要求现场实操。不要把一般 Heartsaver 课程直接当作所有 ACSM 认证的通用替代。[S6]"
          }
        ]
      },
      {
        "heading": "二、AHA Heartsaver 可以用于健身教练考证吗？",
        "paragraphs": [
          "AHA（美国心脏协会）的 Heartsaver CPR AED，以及包含急救内容的 Heartsaver First Aid CPR AED，是可以按目标资格要求核对的培训路径。选择时要核对课程全名、实际完成的模块、技能考核及卡片有效期，不能只看“AHA”或“HS”缩写。",
          "ACE 等机构列有多个可接受培训提供方，ACSM 也明确强调课程要求而非只限定一家培训机构。因此，正确的说法是“AHA 是可供考虑的培训路径之一”，而不是“这些认证只承认 AHA”。[S5][S9]"
        ],
        "bullets": [
          "需要成人 CPR 和 AED 时，确认这两个模块都实际完成；只学 First Aid 不能自动替代 CPR/AED。",
          "需要 First Aid 时，确认选择的是包含急救模块的课程，不要只按 CPR/AED 名称报名。",
          "AHA Heartsaver 是课程系列。现行国际课程页特别注明 Heartsaver Basic 不面向岗位或监管资格要求，不应把所有版本都宣传为“考证通用”。[S14]",
          "AHA Heartsaver CPR AED 课程完成卡通常有效两年。专业认证的续证周期不等于急救卡有效期，应以卡片及报考规则为准。[S18]"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "如果计划将同一份急救证明用于多个认证或雇主审核，优先逐项核对实操与课程级别。NASM 接受的某种线上课程，不代表 NSCA、ACSM 或 PADI 也接受同一课程。[S3][S5][S11][S12]"
          }
        ]
      },
      {
        "heading": "三、准备 PADI 救援潜水员、潜水长或教练课程，还要注意 First Aid",
        "paragraphs": [
          "PADI 官方说明，Rescue Diver（救援潜水员）、Divemaster（潜水长）和 Instructor（教练）相关课程需要近24个月内的 CPR 与 First Aid 培训。EFR Primary and Secondary Care 是其列明的路径，其他机构课程需要按内容和实操要求核对。[S12]",
          "PADI 同时明确，单独的 EFR CPR & AED 课程不满足上述三类课程的急救前置条件。可见“学过 CPR/AED”和“已满足 PADI 要求”不是一回事。[S12]",
          "如果选择 AHA 等其他机构课程，建议先将课程全名、所含模块和实操安排交给 PADI 教练确认。潜水教练路线还有其他资格条件，不能将一张普通学员课程完成卡写成获得教练资格的充分条件。[S12][S13]"
        ]
      },
      {
        "heading": "四、中国大陆的 AHA 纸质证书，没有电子版还能使用吗？",
        "paragraphs": [
          "都会急救目前在中国大陆安排的 AHA 课程，统一发放纸质课程完成卡，不提供 AHA eCard（电子课程完成卡）。这是都会急救当前的发卡安排。",
          "可以作为课程完成凭证使用。纸质形式本身不会使一张真实、有效的 AHA 课程完成卡失效；没有电子版，也不能单独成为认定证书不正规的依据。具体用于哪项认证，还需满足该项目的课程、实操、有效期及材料提交要求。",
          "AHA 在2020年12月的国际电子卡说明中曾明确，中国当时暂不强制使用 eCard；2026年国际管理文件也继续规定适用地区纸质卡的管理办法。纸质卡是正式管理的课程完成凭证形式，学员无需仅因没有电子版就重复参加培训。其他培训中心的具体发卡方式，以其当期安排为准。[S15][S17]",
          "“纸质卡能作为培训凭证使用”与“任何申请都一定审核通过”需要区分。以 NSCA 为例，其2026年认证手册允许提交 CPR/AED 证书正反面的扫描件、复印件等材料供审核，并没有把电子卡列为唯一提交形式。[S3]"
        ],
        "bullets": [
          "留好卡片正反面，核对姓名、课程名称、发证与到期信息、培训中心信息。",
          "报考平台要求上传文件时，按要求提供清晰扫描件；纸质卡的扫描件不等于 AHA 系统签发的 eCard。",
          "需要核验真伪或课程记录时，联系原发证培训中心。AHA 官方列明了这条核验渠道。[S16]",
          "如果接收单位要求特定编号、验证方式或额外证明，先把要求交给培训中心确认，再安排报考。"
        ],
        "links": [
          {
            "label": "延伸阅读：中国大陆 AHA 证书与官网核验说明",
            "href": "/blog/aha-certificate-verification-mainland-china"
          }
        ]
      },
      {
        "heading": "五、报名前，把这五件事一次问清楚",
        "paragraphs": [
          "把目标认证放在课程选择之前，可以减少重复培训或临近考试时补材料的情况。"
        ],
        "bullets": [
          "准确项目：是 NSCA-CPT、CSCS、ACSM-CPT、ACE Certified Personal Trainer、NASM-CPT，还是某一级别的 PADI 课程？",
          "课程模块：需要成人 CPR、AED、First Aid，还是 BLS 等更高层级？",
          "实操形式：要求现场考核，允许虚拟技能考核，还是有特定线上课程例外？",
          "时间安排：何时交材料、考试日是否仍有效，以及培训中心的发卡周期。",
          "凭证材料：当前发纸质卡还是 eCard，需提交哪些页面，以及遇到核验问题联系谁。"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "滑雪、登山及赛事急救跑者等项目的条件由具体组织或赛事制定。计划将同一张急救卡用于这些场景时，也应先核对当期招募或资格文件。"
          }
        ]
      },
      {
        "heading": "六、个人考证与企业团体培训，都可以先按用途沟通",
        "paragraphs": [
          "个人学员咨询时，可以告诉都会急救：目标认证、预计考试日期和所在城市，便于沟通课程模块、实操安排及发卡方式。",
          "健身房、工作室或企业组织团体培训时，可以一并说明人数、岗位和场地设备，让培训需求与团队实际使用场景相匹配。具体课程、排期及费用以咨询确认的安排为准。"
        ],
        "links": [
          {
            "label": "查看个人急救课程",
            "href": "/programs"
          },
          {
            "label": "查看开课城市",
            "href": "/cities"
          },
          {
            "label": "了解企业与团体培训",
            "href": "/enterprise-training"
          },
          {
            "label": "咨询课程与证书安排",
            "href": "/contact#inquiry"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "NSCA、ACSM、ACE、NASM 都必须考 AHA Heartsaver 吗？",
        "a": "不是。相关认证对急救培训有要求，但并非只接受 AHA。应按具体项目核对课程模块、实操考核、有效期与提交时间；ACE 的 AED 要求还有地区差异。"
      },
      {
        "q": "没有电子版，AHA 纸质证书就不能用于健身认证吗？",
        "a": "不能这样判断。都会急救目前在中国大陆安排的AHA课程统一发放纸质课程完成卡，不提供AHA eCard。真实有效的纸质卡不会仅因没有电子版而失效，NSCA也允许提交证书正反面扫描件等材料。具体申请是否符合条件，还取决于课程内容、实操、有效期和接收机构规则。"
      },
      {
        "q": "是不是必须先取得 CPR/AED 证书，才能参加 NSCA 考试？",
        "a": "NSCA-CPT和CSCS允许未持当前有效CPR/AED证明的候选人先报名考试，并在考试日起一年内补交有效材料；完成全部资格条件后才取得认证。实际安排应查阅当前资格页。"
      },
      {
        "q": "PADI 只提交 CPR/AED 证书就够了吗？",
        "a": "不一定。PADI救援潜水员、潜水长及教练相关课程要求近24个月内的CPR和First Aid培训，并有实操要求。单独CPR/AED课程不能自动满足这项前置资格，其他机构课程应由PADI教练确认。"
      },
      {
        "q": "纯线上 CPR/AED 课程可以用于所有健身认证吗？",
        "a": "不可以一概而论。ACSM要求现场实操，ACE要求现场或虚拟技能考核，NASM对指定线上课程有接受安排。打算跨机构使用时，必须逐项核对。"
      },
      {
        "q": "AHA 课程完成卡一般有效多久，如何核验？",
        "a": "AHA Heartsaver CPR AED课程完成卡通常有效两年，具体以卡片记录为准。需要核验课程完成卡时，可联系原签发培训中心；不要把专业资格的续证周期当成急救卡有效期。"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "title": "NSCA-CPT 考试资格",
        "publisher": "NSCA",
        "url": "https://www.nsca.com/certification/nsca-cpt/nsca-cpt-exam-prerequisites/",
        "date": null
      },
      {
        "id": "S2",
        "title": "CSCS 考试资格",
        "publisher": "NSCA",
        "url": "https://www.nsca.com/certification/cscs/cscs-exam-prerequisites/",
        "date": null
      },
      {
        "id": "S3",
        "title": "NSCA Certification Handbook",
        "publisher": "NSCA",
        "url": "https://www.nsca.com/globalassets/certification/certification-pdfs/nsca-certification-handbook.pdf",
        "date": "2026-07-01 生效",
        "note": "正文第7页：实操；第10页：资格材料与证书正反面扫描/复印件。"
      },
      {
        "id": "S4",
        "title": "ACSM-CPT 认证与候选手册",
        "publisher": "ACSM",
        "url": "https://acsm.org/certification/get-certified/personal-trainer/",
        "date": null,
        "note": "链接的2025年7月候选手册列成人CPR/AED及现场实操。"
      },
      {
        "id": "S5",
        "title": "国际考生 CPR/AED 常见问题",
        "publisher": "ACSM",
        "url": "https://acsm.org/certification/get-certified/international/",
        "date": null
      },
      {
        "id": "S6",
        "title": "ACSM-EP / CEP 资格更新",
        "publisher": "ACSM",
        "url": "https://acsm.org/updated-acsm-ep-and-acsm-cep-certifications-requirements-and-accreditation/",
        "date": "2026-02-06 修订",
        "note": "原文章发布于2020-11-04；本文使用页面明确标记的2026修订信息。"
      },
      {
        "id": "S7",
        "title": "ACE 考试资格与报名",
        "publisher": "ACE",
        "url": "https://www.acefitness.org/fitness-certifications/schedule-your-exam/",
        "date": null
      },
      {
        "id": "S8",
        "title": "ACE 个人教练认证",
        "publisher": "ACE",
        "url": "https://www.acefitness.org/fitness-certifications/personal-trainer-certification/default.aspx",
        "date": null,
        "note": "AED地区列表与考试预约页不完全一致；两页均不足以支持中国大陆一律强制AED。"
      },
      {
        "id": "S9",
        "title": "CPR/AED 提供方及技能考核要求",
        "publisher": "ACE",
        "url": "https://www.acefitness.org/fitness-certifications/certified-cpr/",
        "date": null
      },
      {
        "id": "S10",
        "title": "NASM-CPT 考试要求",
        "publisher": "NASM",
        "url": "https://www.nasm.org/certified-personal-trainer-exam-info",
        "date": null
      },
      {
        "id": "S11",
        "title": "NASM / AFAA CPR powered by ASTI",
        "publisher": "NASM",
        "url": "https://www.nasm.org/products/nasm-afaa-cpr-powered-by-asti",
        "date": null
      },
      {
        "id": "S12",
        "title": "CPR 与急救课程、PADI 前置资格 FAQ",
        "publisher": "PADI",
        "url": "https://www.padi.com/education/emergency-first-response",
        "date": null
      },
      {
        "id": "S13",
        "title": "其他机构 CPR 与急救培训的审核要求",
        "publisher": "PADI",
        "url": "https://pros-blog.padi.com/meeting-cpr-and-first-aid-requirements-for-padi-courses-2/",
        "date": "2018-11-05",
        "note": "与当前PADI课程FAQ交叉核对；不将旧文写成新规。"
      },
      {
        "id": "S14",
        "title": "Heartsaver First Aid CPR AED 课程说明",
        "publisher": "AHA",
        "url": "https://international.heart.org/en/courses/heartsaver-first-aid-cpr-aed",
        "date": null
      },
      {
        "id": "S15",
        "title": "国际电子课程完成卡 FAQ",
        "publisher": "AHA",
        "url": "https://www.heart.org/-/media/a735cdafd2374549b1af09230380a51c.ashx",
        "date": "2020-12 版本",
        "note": "中国当时暂不强制eCard，不能据此断言2026年全国一律只有纸质卡。"
      },
      {
        "id": "S16",
        "title": "课程完成卡与核验说明",
        "publisher": "AHA",
        "url": "https://cpr.heart.org/en/resources/course-card-information",
        "date": "参考指南标注2026-10更新"
      },
      {
        "id": "S17",
        "title": "2026 国际项目管理手册变更对照",
        "publisher": "AHA",
        "url": "https://international.heart.org/en/-/media/International/ECC_News/Intl_PAM-changes-comparison-table_Final-2.pdf?sc_lang=en",
        "date": "2026版",
        "note": "包括适用地区纸质课程完成卡管理要求；不是大陆统一发卡公告。"
      },
      {
        "id": "S18",
        "title": "Heartsaver CPR AED 课程及有效期",
        "publisher": "AHA",
        "url": "https://cpr.heart.org/en/cpr-courses-and-kits/heartsaver/heartsaver-cpr-aed-training",
        "date": null
      }
    ],
    "sourcesVerifiedAt": "2026-10-22"
  },
  {
    "slug": "outdoor-first-aid-preparation-before-hiking",
    "title": "救护车难以到达的户外活动，急救准备应该多想哪几步？",
    "seoTitle": "户外活动急救准备：路线、求助与救援交接｜都会急救",
    "excerpt": "从北京市卫健委公布的一起山地救援案例出发，梳理个人徒步和企业户外活动出发前需要明确的路线、联络、现场分工与救援交接。",
    "description": "户外活动发生急症，救护车可能无法直接抵达。结合2026年10月16日发布的北京山地救援报道，整理适合个人与团体的出行准备问题。",
    "publishedAt": "2026-10-19",
    "topics": [
      "户外急救",
      "徒步安全",
      "企业户外活动",
      "应急准备"
    ],
    "relatedSlugs": [
      "how-to-do-cpr",
      "why-first-aid-hands-on-practice-matters"
    ],
    "lead": [
      "城市里熟悉的门牌地址、平整通道和救护车接应点，到了山路上可能都不具备。安排徒步或企业户外活动时，除了携带急救用品，还需要提前想清楚：人在哪里，谁联系救援，救援人员怎样找到队伍。"
    ],
    "sections": [
      {
        "heading": "一、从一则山地救援报道看出行准备",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "北京市卫生健康委于2026年10月16日发布报道：一名登山者在虎头山附近出现右侧肢体无力，因所在位置车辆难以通行，由急救、公安和消防力量联合开展搜寻与转运。原文只写事件发生于“近日”，未公布确切事发日期，也没有给出最终疾病诊断。",
            "links": [
              {
                "text": "阅读北京市卫健委原文",
                "url": "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202610/t20261016_4904913.html"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "报道提醒公众量力而行，选择正规成熟游览路线，不要擅自进入未开发野山。以下是都会急救据此整理的出行准备建议，并非对该事件的医学诊断，也不是专业山地搬运教程。"
          }
        ]
      },
      {
        "heading": "二、出发前，把路线与联系办法写清楚",
        "paragraphs": [
          "个人结伴出行或单位组织活动，都可以先把这些问题列成一张简明联络表，由同行人员共同确认。"
        ],
        "bullets": [
          "路线是否正规开放，入口、出口和明显地标是什么；若遇天气变化或体力不适，如何提前结束行程。",
          "谁负责联系外部救援，谁保留路线信息与紧急联系人；手机电量、照明与必要防护是否准备妥当。",
          "哪些位置车辆可以到达，谁能够在安全的位置接应；不要把预计救援时间写成保证。",
          "队伍成员是否知道集合与清点方式，发生情况后如何避免走散。"
        ]
      },
      {
        "heading": "三、求助时，先让专业人员知道你在哪里",
        "paragraphs": [
          "遇到伤病应及时联系120，并说明人数、目前表现、所在位置和车辆通行情况。若涉及被困、搜救等问题，按接警或急救人员指导联系相应救援力量。报出已知的地标与路线，比只说“在山上”更有帮助。",
          "安排一名联络人员持续接听回电，将已确认的信息交接给到场人员。不要为了自行转运而进入陡坡等危险地形；现场处置与是否移动伤病者，应结合实际危险和专业救援指导决定。"
        ]
      },
      {
        "heading": "四、训练时，把协作与交接一起练",
        "paragraphs": [
          "单位组织培训，可以把活动地点、人数、常见环境和现有设备提前告诉培训方，请其说明哪些内容适合纳入课程。除基础急救技能，还可以练习描述位置、分配联络与接应任务、记录并交接已采取的措施。",
          "课堂中的模拟练习不能让参与者自动具备专业山地搜救或复杂转运能力。选择课程时，应确认授课内容、实操机会、考核方式和适用范围，避免把一种课程证书当成所有户外风险的解决办法。"
        ]
      },
      {
        "heading": "五、个人学习与企业活动分别准备",
        "paragraphs": [
          "个人学员可以从基础急救课程开始，说明自己常参加的活动类型；企业或团体可先整理人数、地点和活动安排，再沟通培训需求。具体课程、时间与费用以咨询确认的安排为准。"
        ],
        "links": [
          {
            "label": "了解个人急救课程",
            "href": "/programs"
          },
          {
            "label": "咨询企业与团体培训",
            "href": "/enterprise-training"
          },
          {
            "label": "联系都会急救",
            "href": "/contact#inquiry"
          }
        ]
      }
    ]
  },
  {
    slug: "aha-certificate-verification-mainland-china",
    title: "关于中国大陆地区 AHA 急救培训证书及官网验证情况的说明",
    seoTitle: "中国大陆 AHA 证书及官网核验说明（2026年10月更新）｜都会急救",
    excerpt: "说明中国大陆地区 AHA 纸质课程完成卡、官网核验限制及现阶段的核验方式。恢复安排以正式通知为准，学员可联系原发证培训中心核对记录。",
    description: "针对学员关心的 AHA 急救培训证书形式、官网验证及后续恢复安排，说明公开资料与目前掌握的信息，并提供联系原发证培训中心核验的建议。",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14",
    topics: ["AHA证书", "课程完成卡", "纸质证书", "证书核验", "中国大陆"],
    relatedSlugs: ["aha-vs-red-cross-first-aid", "why-first-aid-hands-on-practice-matters"],
    lead: [
      "更新日期：2026 年 10 月 14 日。",
      "针对学员关心的 AHA（美国心脏协会）急救培训证书形式、官网验证及后续恢复安排，现结合公开资料与目前掌握的信息，作如下说明。本文为都会急救整理的情况说明，并非 AHA 或主管部门发布的公告；其中涉及培训通知和内部沟通的内容，已在相应段落注明。",
    ],
    sections: [
      {
        heading: "一、纸质课程完成卡是正常的凭证形式",
        paragraphs: [],
        blocks: [
          {
            type: "paragraph",
            text: "中国大陆地区 AHA 急救培训长期采用纸质课程完成卡，目前仍有相关课程沿用纸质证书发放方式。AHA 官方发布的国际电子证书说明（2020 年 12 月版本）曾明确，中国地区因相关法规及其他要求，暂不强制使用电子证书，后续安排另行通知。因此，纸质证书是正常的课程完成凭证形式，不能仅凭证书是否为电子版判断其真实性。具体课程的现行发证方式，应在报名前向所属培训中心确认。",
            links: [
              {
                text: "AHA 官方电子证书说明（2020 年 12 月，PDF）",
                url: "https://www.heart.org/-/media/a735cdafd2374549b1af09230380a51c.ashx",
              },
            ],
          },
        ],
      },
      {
        heading: "二、官网核验及电子证书查询情况",
        paragraphs: [
          "根据我们掌握的相关培训通知及目前信息，自 2024 年以来，中国大陆地区相关 AHA 培训证书的官网核验及电子证书查询服务受到限制。部分学员可能无法通过原有查询渠道获取培训或证书信息。具体受影响的证书范围及查询安排，应以所属培训中心的通知为准。",
        ],
      },
      {
        heading: "三、合规背景与内部沟通进展",
        paragraphs: [
          "据了解，这一情况涉及学员个人信息保护及数据出境合规要求。证书管理和在线验证如果涉及将学员个人信息传输至境外系统，需要满足适用的合规要求；具体合规路径应结合实际情况确定。相关服务的恢复，还需结合合规工作的实际进展及系统安排确定。",
          "据内部沟通了解，国内相关方正在积极准备和完善资料，推进与国家网信办相关的审批工作。上述进展来自内部沟通，尚不能据此确认具体受理情况、审查阶段或最终结果，仍应以主管部门或 AHA 的正式通知为准。",
        ],
      },
      {
        heading: "四、目前无法提供确定的恢复时间",
        paragraphs: [
          "截至本说明更新之日，在本次核查的公开资料中，尚未查到明确公布上述官网查询服务恢复日期的官方公告。目前无法提供确定的恢复时间，请学员关注 AHA 及所属授权培训中心后续发布的正式通知。",
        ],
      },
      {
        heading: "五、现阶段如何核验证书",
        paragraphs: [],
        blocks: [
          {
            type: "paragraph",
            text: "官网暂时无法查询，本身不足以认定证书无效或不真实。如需核验证书，学员或用证单位可联系原发证培训中心，核对课程记录、考核结果及证书信息。AHA 官方也明确说明，核验课程完成卡有效性时，可以联系签发该卡的培训中心。",
            links: [
              {
                text: "AHA 官方证书核验说明",
                url: "https://cpr.heart.org/en/resources/course-card-information",
              },
            ],
          },
        ],
      },
      {
        heading: "六、保管证书与用证提醒",
        paragraphs: [
          "请妥善保管纸质证书及相关培训记录，并留意证书注明的有效期。如需用于入职、赛事报名或其他资格审核，建议提前与接收单位确认材料要求，并联系原发证培训中心协助核验。",
          "如正在考虑个人报名或企业团体培训，可在报名前确认课程名称、考核要求、发证形式及后续核验方式。",
        ],
        links: [
          { label: "查看个人课程与课程体系", href: "/programs" },
          { label: "了解企业团体培训", href: "/enterprise-training" },
          { label: "联系都会急救咨询", href: "/contact#inquiry" },
        ],
      },
    ],
  },
  {
    "slug": "restart-a-heart-day-workplace-school-checklist",
    "title": "10月16日世界重启心脏日前，企业与学校可以先做这份急救准备清单",
    "seoTitle": "世界重启心脏日：企业与学校急救准备清单｜都会急救",
    "excerpt": "10月16日前，从AED点位、设备状态、现场分工和实操安排入手，检查企业与学校的急救准备。附日常管理清单及个人课程、团体培训咨询入口。",
    "description": "10月16日世界重启心脏日前，企业与学校如何检查AED点位、设备状态、现场分工和实操安排？一份可执行的急救准备清单，兼顾个人学习与团体培训需求。",
    "publishedAt": "2026-10-12",
    "topics": [
      "世界重启心脏日",
      "企业急救培训",
      "学校急救培训",
      "CPR",
      "AED"
    ],
    "relatedSlugs": [
      "why-aed-still-need-training",
      "why-first-aid-hands-on-practice-matters",
      "community-aed-needs-cpr-hands-on-training"
    ],
    "lead": [
      "单位准备开展一次急救主题活动，先从哪里开始？可以先走一遍现场：最近的 AED 在哪里、能否及时取到、谁负责呼救和接应、哪些岗位需要实操训练。把这些问题写清楚，再安排课程，活动才更容易落到日常工作里。",
      "美国心脏协会（AHA）的活动页面将每年10月16日列为 World Restart a Heart Day，鼓励家庭、工作场所、学校与社区参与 CPR 和 AED 科普。这个时间点可以成为单位检查急救准备情况的契机。以下清单是都会急救提出的活动组织建议，并非 AHA 规定的课程或认证要求。"
    ],
    "faqItems": [
      {
        "q": "没有急救证书，可以使用 AED 吗？",
        "a": "可以。AHA面向公众的说明指出，AED会提供操作提示，使用并不以先接受医疗培训为前提。遇到疑似心脏骤停时，应及时呼救并遵循120调度员和设备提示，不应因没有证书而等待。事先学习有助于熟悉设备。"
      },
      {
        "q": "单位已经买了 AED，还值得组织培训吗？",
        "a": "值得。培训可以让员工练习辨认情况、呼救、团队协作和设备使用，并发现实际环境中的障碍。设备管理与人员准备需要分别落实。"
      },
      {
        "q": "参加主题活动就等于获得 AHA 证书吗？",
        "a": "不能这样理解。本文建议的是单位内部检查和练习活动；若有证书需求，应单独确认所报课程的名称、考核与发证安排。"
      },
      {
        "q": "一定要在10月16日当天开展吗？",
        "a": "不必。AHA活动页面鼓励在整个10月开展宣传活动。单位可以结合排班安排检查、课程和复练，避免只在纪念日当天做一次宣传。"
      }
    ],
    "sections": [
      {
        "heading": "一、先确认：设备在现场能不能找到、取到",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "可以邀请不熟悉设备点位的同事，从办公室、教室或活动场地出发，按现有标识寻找 AED。记录途中遇到的问题，例如方向不清、门禁阻挡、柜体上锁，或夜间管理方式与白天不同。检查的目的，是把障碍交给明确的责任人解决。"
          },
          {
            "type": "paragraph",
            "text": "演练前告知现场负责人，避免被误认为真实急救事件。技能练习使用模拟人和训练用 AED，不消耗实际救援设备的电极片，也不对真人实施电击练习。"
          }
        ]
      },
      {
        "heading": "二、把现场分工写成几句话",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "一次单位演练可以围绕以下问题展开：发现情况后谁呼救、谁联系120、谁取 AED、谁接应救护人员？门牌地址、楼栋楼层、电梯或车辆入口是否容易说清楚？若负责人不在场，由谁替补？"
          },
          {
            "type": "paragraph",
            "text": "这张分工表是培训和协作的辅助工具。真实紧急情况应及时呼救，按120调度员和 AED 的指导行动，不应等待某一名指定员工或持证人员到场才开始求助。"
          }
        ]
      },
      {
        "heading": "三、让参与者实际练习，再给反馈",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "北京市卫生健康委2026年9月7日发布的党校培训报道，介绍了8月28日面向教职工与物业人员开展的理论、演示、实操考核相结合的培训，并提到后续复训与场景演练。这提供了一个可以参考的组织方式。",
            "links": [
              {
                "text": "查看原报道",
                "url": "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202609/t20260907_4853263.html"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "组织自己的活动时，可在课前确认：每组人数、模拟人和训练设备数量、每人练习机会、导师反馈方式，以及未掌握环节如何补练。面向儿童、教职工或企业员工的内容应按实际对象确定，不能用同一套成人场景概括所有人群。"
          }
        ]
      },
      {
        "heading": "四、用一张记录表留住检查结果",
        "paragraphs": [],
        "blocks": [
          {
            "type": "list",
            "items": [
              "点位与开放：AED所在位置、标识是否清楚、不同时间能否取用。",
              "设备与耗材：按设备说明书核对状态提示、电极片与电池有效期，记录问题和处理人。",
              "人员覆盖：各楼层、班次和活动场地参与培训的人员，以及缺岗时的安排。",
              "现场协作：呼救、取设备、接应等任务是否明确，具体卡点是什么。",
              "后续行动：本次发现的问题、责任人、完成期限和下次检查日期。"
            ]
          },
          {
            "type": "paragraph",
            "text": "检查频率应结合设备厂家要求、现场管理制度和人员变化来安排。课程证书有效期与日常复练计划分别管理；不要把“证书还没到期”当作不必再练习的理由。"
          }
        ]
      },
      {
        "heading": "五、单位活动与个人学习可以分别安排",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "企业、学校和物业团队可先整理城市、人数、人员岗位、设备配置和期望日期，再咨询培训方案。个人学员则可以说明所在城市、希望学习的内容和可参加的时间。具体课程、是否安排考核、证书类型、费用和授课语言，都应在报名之前确认。"
          }
        ],
        "links": [
          {
            "label": "了解企业团体培训",
            "href": "/enterprise-training"
          },
          {
            "label": "查看个人课程与课程体系",
            "href": "/programs"
          },
          {
            "label": "查看培训城市",
            "href": "/cities"
          },
          {
            "label": "咨询个人报名或团体培训",
            "href": "/contact#inquiry"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      },
      {
        "heading": "来源与日期",
        "paragraphs": [
          "活动日期与报道日期分别标注。以下报道仅作为公开资料引用，不代表都会急救参与了报道中的培训。"
        ],
        "links": [
          {
            "label": "AHA：World Restart a Heart Day（每年10月16日；页面未标发布日期，2026-10-12核验）",
            "href": "https://www.heart.org/en/volunteer/world-restart-a-heart-day"
          },
          {
            "label": "AHA：What is an AED? How to use one during a cardiac arrest（2026-09-08）",
            "href": "https://www.heart.org/en/news/2026/09/08/what-is-an-aed-how-to-use-one-during-a-cardiac-arrest"
          },
          {
            "label": "北京市卫生健康委：急救赋能筑防线 协同护航卫健康（2026-09-07发布，8月28日活动）",
            "href": "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202609/t20260907_4853263.html"
          }
        ]
      }
    ]
  },
  {
    slug: "fenyang-hospital-first-aid-training-base",
    title: "两个月、9天培训与督导：汾阳医院培养10位急救导师",
    seoTitle: "汾阳医院培养10位急救导师｜两个月、9天培训与督导｜都会急救",
    excerpt: "从学员课程到导师培养，再到真实课堂督导，汾阳医院用两个月、9天培训与督导，培养10位急救导师，为急救培训基地建设夯实师资基础。",
    description: "山西省汾阳医院急救导师培养项目历时两个月，累计开展9天培训与督导。10位导师候选人完成学员课程、导师课程和真实课堂督导，为医院建立急救培训基地、持续开展规范化急救培训夯实师资基础。",
    publishedAt: "2026-10-01",
    "updatedAt": "2026-10-29",
    author: "都会急救项目组",
    authorType: "Organization",
    brand: "都会急救",
    organization: "天津一道技术服务有限公司",
    topics: ["汾阳医院", "急救培训基地", "急救导师培养", "Heartsaver培训", "CPR AED"],
    ogImage: {
      src: "/images/g11.jpg",
      alt: "山西省汾阳医院急救导师培养项目合影",
      width: 3736,
      height: 2314,
    },
    relatedSlugs: ["why-first-aid-hands-on-practice-matters", "why-companies-need-first-aid-training", "community-aed-needs-cpr-hands-on-training"],
    lead: [
      "一支能持续开展急救培训的队伍，需要的不只是会操作的学员，还需要懂课程、会示范、能反馈的院内导师。围绕山西省汾阳医院建设急救培训基地的目标，都会急救参与实施了为期两个月的导师培养项目。",
      "项目累计安排9天培训与督导，帮助10位导师候选人从学习急救技能走向学习如何教、如何组织课堂，并在真实授课场景中接受观察和反馈。",
    ],
    sections: [
      {
        heading: "从学员课程开始，把技能和教学接起来",
        paragraphs: [
          "项目先组织10位医务人员分批完成 Heartsaver 急救学员课程和导师课程。学员课程覆盖心肺复苏（CPR）、自动体外除颤器（AED）使用，以及常见内科、创伤和环境相关急症的基础处置；导师课程则进一步练习课程组织、技能示范与反馈、课堂管理和考核流程。",
          "这条培养路径把“自己会做”与“带着别人学会”连接起来，也让医院后续开展院内培训有了更清晰的课程框架。",
        ],
        image: {
          src: "/images/g10.jpg",
          alt: "汾阳医院 Heartsaver 急救培训课程现场合影",
          caption: "汾阳医院 Heartsaver 急救培训课程现场。",
          width: 1200,
          height: 453,
          layout: "wide",
        },
      },
      {
        heading: "两个月、9天安排，循序推进导师培养",
        paragraphs: [
          "整个项目历时两个月，累计9天培训与督导：前4天分批开展学员课程和导师课程，之后安排连续5天督导。10位导师候选人分组进入真实课堂，每天由2位候选人接受观察和评估，并有3位学员参与课程练习。",
          "把课堂学习和后续督导分开安排，给了候选人消化课程内容、熟悉教学材料和准备试讲的时间，也让导师培养从课堂知识延伸到实际授课。",
        ],
      },
      {
        heading: "每位候选人都为真实授课做足准备",
        paragraphs: [
          "导师候选人需要提前熟悉课程流程和教材，复习技能标准，并准备授课片段。胸外按压、AED 操作和急救技能的示范，不仅要动作规范，还要能看出学员练习中的问题，并给出清楚、及时的反馈。",
          "准备过程让候选人从听课者逐步转为授课者：反复梳理课程内容，在练习中熟悉讲解顺序，也为督导中的课堂组织和技能评估打下基础。",
        ],
        image: {
          src: "/images/g7.jpg",
          alt: "导师在模拟人练习中指导汾阳医院导师候选人",
          caption: "导师在模拟人练习中观察操作，并进行现场指导。",
          width: 1200,
          height: 900,
          layout: "wide",
        },
      },
      {
        heading: "五天督导，在课堂中练习如何教",
        paragraphs: [
          "督导安排在有真实学员参与的课程中进行。候选人轮流承担教学任务，督导导师观察技能示范、教学表达、学员互动和课堂节奏，并根据现场表现提供反馈与改进建议。",
          "真实课堂让教学能力有了具体的练习和检查过程：候选人既要掌握技能，也要让学员听得懂、跟得上、练得到。对医院而言，这一步帮助新导师把课程标准转化为可以在院内开展的教学实践。",
        ],
        image: {
          src: "/images/g8.jpg",
          alt: "汾阳医院培训现场，导师指导学员练习心肺复苏",
          caption: "学员分组练习，导师在旁观察并及时反馈。",
          width: 720,
          height: 960,
          layout: "wide",
        },
      },
      {
        heading: "培养10位导师，为培训基地建设夯实基础",
        paragraphs: [
          "经过学员课、导师课和后续督导，10位导师候选人完成了从技能学习到课堂实践的培养流程。项目把课程组织、技能练习、教学反馈和督导评估连成闭环，为汾阳医院急救培训基地建设补上院内师资与教学能力这一环。",
          "一批导师的成长是持续培训的起点。今后，医院可依托这支队伍组织更多规范化急救课程、开展院内复训，并在教学实践中继续积累经验，让急救知识和技能在更多医务人员中传递。",
        ],
        image: {
          src: "/images/g11.jpg",
          alt: "山西省汾阳医院急救导师培养项目合影",
          caption: "汾阳医院急救导师培养项目合影。",
          width: 1200,
          height: 743,
          layout: "wide",
        },
      },
      {
        "heading": "组织类似项目，先区分员工培训与导师培养",
        "paragraphs": [
          "汾阳医院案例的目标是培养能够参与教学的院内人员。企业组织者借鉴这个项目时，应先明确希望员工掌握急救技能，还是希望建立内部教学队伍；两类需求需要分别讨论，不能直接套用本案例的两个月、9天和10人安排。",
          "下面的核对表用于准备咨询资料，不代表任何课程的统一报名条件或承诺。具体课程、候选人条件、督导安排和资格要求，应由承接项目的培训中心逐项确认。"
        ],
        "table": {
          "mobileCards": true,
          "headers": [
            "准备事项",
            "普通员工培训",
            "内部导师培养"
          ],
          "rows": [
            [
              "希望解决的问题",
              "哪些岗位和员工需要学习，是否有指定课程完成要求。",
              "希望教授什么课程、服务哪些学员，是否计划持续组织教学。"
            ],
            [
              "提供的人员资料",
              "城市、预计人数、岗位、语言及可参训时段。",
              "候选人的现有课程经历、资格材料、拟承担的教学职责。"
            ],
            [
              "需要确认的实施安排",
              "课程内容、分组实操、设备、考核、场地与时段。",
              "适用的进入条件、课程学习、教学实践、督导及后续管理要求。"
            ],
            [
              "需要核对的结果",
              "每位参训人员的实际完成情况，以及约定的记录或课程完成卡。",
              "各阶段完成记录、尚待满足的要求与资格核验；不能将参加项目直接视为获得授课资格。"
            ]
          ]
        },
        "links": [
          {
            "label": "了解导师培养路径与咨询入口",
            "href": "/instructor"
          },
          {
            "label": "普通员工培训：提交城市、人数与日期需求",
            "href": "/enterprise-training#enterprise-contact"
          }
        ]
      },
    ],
  },
  {
    "slug": "first-aid-training-for-new-employment-groups",
    "title": "外卖员、网约车司机为什么更需要实用的急救培训",
    "seoTitle": "外卖员网约车司机急救培训怎么做｜CPR与AED实操建议｜都会急救",
    "excerpt": "外卖员、网约车司机工作时间和地点分散，怎样安排急救培训才方便参加、练得充分？从分批排课、模拟情境到补训记录，整理组织者可使用的确认表。",
    "description": "面向配送站点、车队、平台及工会的急救培训组织者，说明骑手与司机怎样分批参训、安排CPR与AED实操、记录未完成项目，附组织核对表、公开案例出处和个人报名入口。",
    "publishedAt": "2026-09-28",
    "author": "黄老师",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "新就业群体急救培训",
      "外卖员急救",
      "网约车司机急救",
      "CPR AED实操"
    ],
    "ogImage": {
      "src": "/images/g6.jpg?v=bebb2a9ae9b6",
      "alt": "急救培训课堂中的 AED 与模拟人练习设备",
      "width": 4096,
      "height": 3072
    },
    "relatedSlugs": [
      "community-aed-needs-cpr-hands-on-training",
      "why-first-aid-hands-on-practice-matters",
      "why-companies-need-first-aid-training"
    ],
    "lead": [
      "外卖员、网约车司机和货车司机常在不同道路、社区或客户现场工作，遇到突发情况时，身边未必有熟悉场地的同事。急救培训可以把课程中的技能练习，与定位、呼救和现场协作联系起来。",
      "对站点、车队、平台和工会的组织者来说，还要解决一个实际问题：怎样让工作时段不同的人完整参加课程，并留下可核对的练习和补训记录？本文重点讨论平时的组织安排；表格和模拟题目是编辑整理的建议，不能替代课程标准或现场急救指导。"
    ],
    "faqItems": [
      {
        "q": "司机和骑手不方便同时停工，能分批培训吗？",
        "a": "可以先向培训方说明各批次人数与完整可参训时段，确认可实施的方案。分批不等于自行缩短每个人的课程；班次、教学条件和费用需另行确认。"
      },
      {
        "q": "参加了一次讲座，就算完成CPR与AED课程吗？",
        "a": "应按实际活动和所选课程的完成要求判断。听讲、到场、完成实操和通过考核是不同记录，不能直接相互替代。"
      },
      {
        "q": "临时接单离场后，怎样记录培训结果？",
        "a": "记录实际参加情况和未完成项目，由组织者与培训方确认补训或考核安排。在要求尚未完成前，不应仅凭签到认定整门课程已经完成。"
      },
      {
        "q": "公开报道中的公益培训，都会急救也免费提供吗？",
        "a": "本文引用的是其他举办方的公开活动，不是都会急救的公益项目承诺。都会急救具体课程、收费和服务范围应按本次需求确认。"
      }
    ],
    "sections": [
      {
        "heading": "一、公开案例说明了哪些可借鉴的组织方式？",
        "paragraphs": [
          "中国红十字会网站2026年9月18日发布的报道介绍，新就业群体应急救护培训基地于9月11日在郑州落地，采用基地集中教学与企业上门送教两种方式开展服务。[S1]",
          "中山市交通运输局2026年7月31日的报道介绍，7月28日举办的新业态司机培训有31名网约车、货车司机代表参加，安排了理论讲授、分组实操和现场考核。[S2]",
          "这两项是外部公开活动，并非都会急救承办案例。它们可供组织者参考培训地点和教学安排，不代表本次咨询可以获得同样的公益名额、费用或证书。以下表格是面向流动岗位的组织建议，并非报道中的官方要求。"
        ]
      },
      {
        "heading": "二、先明确课程目标，再安排谁来参加",
        "paragraphs": [
          "先区分本次活动是知识普及、技能训练，还是有明确完成要求的课程。若需要课程完成凭证，应在报名或签约前问清课程名称、所选模块、实操与考核要求，以及未完成项目的处理办法。签到不能直接等同于完成课程。",
          "课程内容可结合岗位需求沟通CPR、AED及其他急救模块，具体内容和教学顺序应依据所选课程。不要为了增加“路上可能遇到的知识”，挤掉必要的练习和反馈，也不要自行把标准课程压缩为一次短讲座。",
          "记录报名者时，可以区分配送站点、驾驶岗位和可参训时段，避免默认所有新就业岗位都具有相同的工作环境或风险。平台工作人员、主播与一线司机，也不必使用完全相同的情境题目。"
        ],
        "links": [
          {
            "label": "了解个人练习、反馈与考核怎样落实",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          }
        ]
      },
      {
        "heading": "三、用一张表安排分批参训，减少临时中断",
        "paragraphs": [
          "可先征集各站点或车队的可参训时间，再与培训方确认完整班次。分批组织是让不同的人选择不同班次，不是把每个人需要完成的课程任意拆短。是否能分段、怎样补足，应以实际课程安排为准。",
          "场地可以考虑站点、服务站或集中培训地点，但需要事先确认可用面积、安静程度、设备摆放和人员轮换。方便集合只是其中一个条件；课程期间能否相对专注、能否完成实操，同样需要核对。"
        ],
        "table": {
          "mobileCards": true,
          "headers": [
            "安排事项",
            "事先确认什么",
            "留下什么记录"
          ],
          "rows": [
            [
              "参训对象",
              "站点或车队、岗位、人数与语言需求",
              "各批次名单及组织联系人"
            ],
            [
              "时间窗口",
              "完整上课时间与工作安排是否冲突",
              "确认班次；无法参加者另约，不以签到补足"
            ],
            [
              "场地与设备",
              "练习空间、模拟人和AED训练机、分组轮换",
              "与培训方确认的现场方案"
            ],
            [
              "临时离场",
              "接单、交班等情况中断课程后如何处理",
              "离场时段、未完成项目和跟进人"
            ],
            [
              "后续补训",
              "需补的练习或考核，以及可安排的班次",
              "预约状态、完成结果；未确认日期标为待定"
            ]
          ]
        }
      },
      {
        "heading": "四、把流动场景带进模拟练习，不在真实道路上制造风险",
        "paragraphs": [
          "例如，可在预先协调的训练场地设置“陌生园区有人求助”的模拟题目：参加者怎样描述入口和位置，怎样让旁人提供帮助，怎样把学过的技能与团队沟通衔接起来。这是编辑设计的情境，不是真实事故案例。",
          "技能练习由适合所选课程的教学人员组织，使用模拟人和训练设备。可以让参加者轮换沟通与操作角色，并分别观察每个人需要改进的地方；一名代表完成演示，不能证明整组人员都已掌握。",
          "练习地点和联络方式应预先说明，采用模拟呼叫，不占用真实120线路，也不在行驶车辆或开放车道上演练。真实事件中的判断与处置，应依据实际情况、所受培训和专业调度指导，不能把情境练习当成通用处置口令。"
        ]
      },
      {
        "heading": "五、把到场、练习、考核和待补项目分别记录",
        "paragraphs": [
          "课后可与培训方按约定核对四类信息：是否到场、相关练习是否完成、适用的考核是否完成、还有哪些项目需要补充。组织者只记录必要的完成状态和后续安排，技能是否达标由适用课程的考核与教学人员判断。",
          "对于人员流动或排班调整，可由组织联系人维护新加入人员和未完成人员的待办名单，并在下一次沟通时确认补训安排。没有确认新日期时就写待定，不沿用旧班次时间，也不把已离场的人默认算作完成。",
          "后续复练可结合岗位需要与培训方商定内容、时间和反馈方式。复练安排、课程完成记录与证书要求应分别核对；没有明确约定的补训、复训或发卡服务，不自动视为包含在原报价中。"
        ]
      },
      {
        "heading": "六、向都会急救咨询前，可以先整理这些信息",
        "paragraphs": [
          "团体组织者可提供城市、站点或车队数量、参训岗位与人数、候选时间、授课语言，以及是否已有场地和证书需求。若希望分批开班，请同时说明各批次可参加人数和时间窗口，便于沟通实施方案。",
          "具体课程、日期、场地、费用、设备配置与服务范围，以本次确认的安排为准。个人学习可查看城市页面的已确认排期；没有合适日期时，可先咨询下一期，不需要把个人报名与平台团体采购混在一起。"
        ],
        "links": [
          {
            "label": "沟通站点、车队与企业团体培训",
            "href": "/enterprise-training#enterprise-contact"
          },
          {
            "label": "查看个人报名城市与已确认日期",
            "href": "/cities"
          },
          {
            "label": "提交课程与时间需求",
            "href": "/contact#inquiry"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "authorType": "Person",
    "sources": [
      {
        "id": "S1",
        "publisher": "中国红十字会",
        "title": "红基会携手美团打造新就业群体救护培训基地",
        "url": "https://www.redcross.org.cn/autoweb/hlwmh/third/hlwmh_hlwmhdfgzdt_299017.html",
        "date": "2026-09-18",
        "note": "页面发布日期2026年9月18日，报道活动发生于9月11日。仅引用集中教学与上门送教的组织形式，不将外部公益项目归为都会急救案例。"
      },
      {
        "id": "S2",
        "publisher": "中山市交通运输局",
        "title": "市交通运输行业党委联合市红十字会开展新业态司机应急救护专场培训",
        "url": "https://jt.zs.gov.cn/xxml/wzxx/gab/gzdt/content/post_2639021.html",
        "date": "2026-07-31",
        "note": "页面发布日期2026年7月31日，培训发生于7月28日。仅引用31名司机参训及理论、实操、考核的活动安排，不外推课程规则或本机构服务。"
      }
    ],
    "sourcesVerifiedAt": "2026-12-10",
    "sourceNote": "引用活动按原页面注明时间；分批参训表、记录方法和模拟情境为编辑整理的组织建议。具体课程与考核仍应按适用要求执行。",
    "updatedAt": "2026-12-10"
  },
  {
    "slug": "community-aed-needs-cpr-hands-on-training",
    "title": "社区配置 AED 后，为什么还要让员工完成 CPR 实操",
    "seoTitle": "社区AED与CPR实操培训：物业取用路线、交班与演练清单｜都会急救",
    "excerpt": "社区和公寓配置AED后，怎样把培训落实到当班人员和居民取用路径？从夜间开放、门岗交班到个人实操，整理可逐项核对的准备清单。",
    "description": "面向社区物业、公寓管理和门店负责人，说明AED配置后如何安排CPR实操、核对开放时段与楼栋路径、衔接值班交接，附5项交班清单和常见问题。",
    "publishedAt": "2026-09-26",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "ogImage": {
      "src": "/images/g3.jpg?v=eb9351e83ceb",
      "alt": "企业员工在培训现场练习 CPR 和 AED 协同操作",
      "width": 4096,
      "height": 3072
    },
    "topics": [
      "社区AED",
      "物业急救培训",
      "CPR实操",
      "公寓应急准备"
    ],
    "relatedSlugs": [
      "why-aed-still-need-training",
      "why-first-aid-hands-on-practice-matters",
      "why-companies-need-first-aid-training"
    ],
    "lead": [
      "社区配置AED后，值得继续核对两件事：居民能否找到并取到设备，当班人员是否练过相关技能与现场协作。物业、门岗和公寓管理人员的培训，应该和日常工作地点、开放时段及交班安排接在一起。",
      "本文面向社区物业、公寓管理和社区门店的组织者，讨论平时怎样准备。文中的交班表和演练观察项目是编辑整理的工作建议，不是统一考核标准，也不能代替正式急救课程。"
    ],
    "sections": [
      {
        "heading": "一、设备与人员准备，可以放在同一张计划里",
        "paragraphs": [
          "天津经开区政务平台2026年10月22日的报道介绍，10家公寓已完成AED布设；同年公寓管理中心面向物业一线人员、企业宿管员和公寓志愿者等群体开展了22场相关培训。[S1] 这是外部公开案例，并非都会急救承办项目；报道没有逐项列出每场课程的日期与完成标准。",
          "对社区组织者来说，这个案例提供了一个可以借鉴的方向：把设备位置和参训岗位一起考虑。新设备装到哪栋楼，哪个门岗最容易接到求助，哪些工作人员夜间仍在岗，都可以成为培训沟通的具体信息。"
        ]
      },
      {
        "heading": "二、从居民的入口出发，走一次取用路线",
        "paragraphs": [
          "国家卫生健康委2021年发布的《公共场所自动体外除颤器配置指南（试行）》提出，设备应便于发现和取用，并设置明显的导向标识；外箱或机柜应便于快捷开启。该文件也要求安装场所所在单位做好日常巡检记录，发现异常及时报告。[S2]",
          "结合社区特点，建议请一名不熟悉点位的人，从主要出入口沿标识走到设备位置，核对楼号、入口方向和楼层信息。只写“物业有AED”，可能仍让人不知道该去服务中心、门岗还是另一栋楼。",
          "再按实际开放时段检查一遍：白天能走通的路线，夜间是否被门禁隔断？周末服务中心关闭后，设备还能否取到？发现限制就记录处理责任和复核安排，未核实前不要对外宣传“全天可取”。公示真实时段用于说明现状，并不意味着取用障碍已经解决。"
        ],
        "links": [
          {
            "label": "需要新增设备时，先核对采购与交付事项",
            "href": "/blog/before-buying-aed"
          },
          {
            "label": "政府网站转载备查（2024-06-19转载）",
            "href": "https://www.jyg.gov.cn/wjw/zwxxgk/zc/zcfg/art/2024/art_1379014141.html"
          }
        ]
      },
      {
        "heading": "三、让当班岗位参与实操，也让居民知道设备在哪里",
        "paragraphs": [
          "可以分别整理物业前台、门岗、巡逻人员、宿管和志愿者的在岗情况。人员名单之外，还要明确谁需要参加课程、谁需要补练，以及人员调岗后由谁更新信息。人数、课程与分组应结合现场情况确认，不套用固定配置。",
          "培训时，建议把学员个人实操和团队协作分开观察：个人是否得到动手练习与纠错机会；团队能否说清求助位置、找到设备路线并完成沟通交接。一次设备演示，不能直接作为每个人已掌握技能的证据。",
          "AHA在2026年9月8日发布的公众说明指出，AED面向公众使用，不要求使用者先接受医学培训。[S3] 组织员工培训，不应设置成居民取用设备前的持证门槛。居民也可以通过现场指引了解位置，通过正规课程学习技能。"
        ],
        "links": [
          {
            "label": "查看实操练习与教学反馈的要求",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "个人学习可查看所在城市课程",
            "href": "/cities"
          }
        ]
      },
      {
        "heading": "四、把交班时容易遗漏的事情写下来",
        "paragraphs": [
          "设备的日常管理可以有明确负责人；夜间接到求助时，当班人员也需要知道点位和当前情况。两类职责应衔接起来，不要让所有信息只留在一名白班同事的手机里。",
          "下面这张表是编辑整理的交班模板，供物业和公寓按实际情况调整。它记录变化与待办，不替代设备说明书规定的检查项目和频次；设备状态与耗材更换仍应按具体型号要求核对。"
        ],
        "table": {
          "headers": [
            "交接事项",
            "当班核对内容",
            "留下什么记录"
          ],
          "mobileCards": true,
          "rows": [
            [
              "点位与开放情况",
              "设备是否迁移，开放时段是否变化",
              "准确位置、变更时间、公示更新人"
            ],
            [
              "取用路线",
              "出入口、门禁、施工围挡是否影响通行",
              "障碍位置、处理人、复核结果"
            ],
            [
              "设备异常与处理",
              "巡检发现的问题是否已报告并跟进",
              "记录编号、联络人、处理状态"
            ],
            [
              "当班与候补联系",
              "当班人员是否知道点位及联络方式",
              "内部联系人、候补与交接时间"
            ],
            [
              "未完成事项",
              "上次检查或演练发现的问题是否解决",
              "具体问题、责任人、计划完成时间"
            ]
          ]
        }
      },
      {
        "heading": "五、用模拟情境检查路线和协作",
        "paragraphs": [
          "例如，可以设计这样的演练题目：夜间有人在某栋公寓入口求助，参加者从当班门岗出发。观察大家能否说清具体楼栋与入口，按已确认路线找到设备点位，并向负责现场接应的人交代位置。这是编辑设计的模拟情境，不是真实事故或客户案例。",
          "技能练习使用模拟人和训练设备，并由适合该课程的教学人员组织反馈。现场路线核对也应预先协调，避免占用应急设备或让居民误认为正在发生真实急救；演练联络采用模拟方式，不占用真实120线路。",
          "复盘可记录三个问题：哪里找错了、哪句话没有说清、哪项动作需要再练。为每项问题指定处理人，再复核是否解决。路线走通不等于CPR技能合格，课堂考核通过也不能代替对真实场所的熟悉。"
        ],
        "links": [
          {
            "label": "设备日常管理与后续复练，可参考这份清单",
            "href": "/blog/why-aed-still-need-training"
          }
        ]
      },
      {
        "heading": "六、咨询物业或公寓培训前，先整理这些信息",
        "paragraphs": [
          "准备好城市、楼栋或门店数量、主要开放时段、参训岗位与人数、已有AED型号和点位，以及期望日期。若有证书或授课语言需求，也请一并说明，便于核对课程、分组和实施安排。",
          "需要员工团体培训，可从企业培训入口沟通；个人学习可查看城市课程；需要新增设备，则另行说明配置与询价需求。实际日期、费用、场地和具体服务范围，均需按本次需求确认。"
        ],
        "links": [
          {
            "label": "沟通物业、公寓与企业团体培训",
            "href": "/enterprise-training#enterprise-contact"
          },
          {
            "label": "咨询AED配置与培训需求",
            "href": "/contact#inquiry"
          },
          {
            "label": "查看个人报名城市与已确认日期",
            "href": "/cities"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "社区有AED，为什么还建议员工参加CPR实操？",
        "a": "实操可以让员工练习相关技能并获得反馈，情境演练可以检查路线和协作。两者应分别观察，不能仅凭安装设备、观看演示或参加签到判断已经掌握。"
      },
      {
        "q": "居民没有急救证书，可以取用AED吗？",
        "a": "AED面向公众使用，不以医学培训背景为前提。现场不应因没有证书而等待；应及时联系120，并遵循调度员和设备提示。平时的培训有助于熟悉技能与现场安排。[S3]"
      },
      {
        "q": "物业交班记录可以代替AED日常巡检吗？",
        "a": "不能。交班模板用于传递点位变化、异常处理和未完成事项；设备巡检及耗材管理仍应依据具体型号说明书及适用要求落实，记录检查和处理结果。"
      },
      {
        "q": "社区培训、设备演示和认证课程是一回事吗？",
        "a": "不是。报名前应确认本次活动属于哪种安排，具体练习内容、完成条件和记录是什么。不能因为参加了设备演示，就推定完成某个认证课程。"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "publisher": "天津经济技术开发区管理委员会政务服务平台",
        "title": "10家公寓完成AED布设 泰达织密职工“黄金4分钟”生命防线",
        "url": "https://www.teda.gov.cn/contents/21/116616.html",
        "date": "2026-10-22",
        "note": "页面发布时间为2026年10月22日09:31。引用设备布设与人员培训的项目概况，不将报道视为都会急救案例；没有推算每场活动日期，也不复述报道中的操作细节。"
      },
      {
        "id": "S2",
        "publisher": "国家卫生健康委员会",
        "title": "公共场所自动体外除颤器配置指南（试行）",
        "url": "https://www.nhc.gov.cn/yzygj/c100068/202112/2d793a4c48424f86a5255f54d1518597.shtml",
        "date": "2021-12-28",
        "note": "官网页面发布时间为2021年12月28日，通知落款为12月13日。本文仅引用取用、标识与巡检原则，不把交班表称为官方标准；还应核对所在地适用要求。"
      },
      {
        "id": "S3",
        "publisher": "American Heart Association",
        "title": "What is an AED? How to use one during a cardiac arrest",
        "url": "https://www.heart.org/en/news/2026/09/08/what-is-an-aed-how-to-use-one-during-a-cardiac-arrest",
        "date": "2026-09-08",
        "note": "官网标注2026年9月8日。引用公众使用AED不以医学培训背景为前提的说明，不援引美国法律作为中国法律结论。"
      }
    ],
    "sourcesVerifiedAt": "2026-12-07",
    "sourceNote": "本文区分公开报道、官方文件与编辑整理的建议。交班表和模拟情境用于讨论日常准备，不构成课程认证标准或现场操作规程。",
    "updatedAt": "2026-12-07"
  },
  {
    "slug": "why-first-aid-hands-on-practice-matters",
    "title": "急救培训为什么必须重视实操练习",
    "seoTitle": "急救培训为什么必须实操练习｜CPR与人工呼吸教学案例｜都会急救",
    "excerpt": "都会急救结合人工呼吸面膜与面罩的课堂案例，说明每位学员为什么都需要亲手操作、获得反馈、接受技能检查并安排后续复练。",
    "description": "急救培训为什么不能只听讲座、看视频？都会急救结合AHA教学中的人工呼吸面膜与面罩案例，说明实操练习、及时反馈、技能考核和后续复练的重要性，帮助企业判断培训是否落实到每位员工。",
    "publishedAt": "2026-09-24",
    "updatedAt": "2026-10-29",
    "author": "黄老师",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "急救实操训练",
      "企业急救培训",
      "心肺复苏培训",
      "人工呼吸面膜与面罩"
    ],
    "ogImage": {
      "src": "/images/g5.jpg",
      "alt": "急救培训课堂上，学员在模拟人上练习胸外按压和呼吸面罩操作",
      "width": 4032,
      "height": 2268
    },
    "relatedSlugs": [
      "how-to-do-cpr",
      "why-companies-need-first-aid-training",
      "why-aed-still-need-training"
    ],
    "lead": [
      "“听懂了，也看明白了，为什么一做还是会错？”一次人工呼吸演练，让我再次看到了这个问题。",
      "急救技能需要通过亲手操作、获得反馈和反复练习来掌握。视频和讲解能帮助我们理解步骤，但手应该放在哪里、不同工具如何使用、动作是否产生效果，都需要在实际操作中检验。"
    ],
    "faqItems": [
      {
        "q": "只看急救视频能学会心肺复苏吗",
        "a": "视频有助于理解流程，但仅凭看过视频，无法确认自己的动作是否正确。掌握心肺复苏技能，需要实际操作，并通过导师或合适的反馈设备检查和纠正动作。"
      },
      {
        "q": "人工呼吸面膜和呼吸面罩的操作一样吗",
        "a": "不一样。以本文讨论的成人操作为例，常见薄膜式面膜需要配合捏鼻和口部密封；覆盖口鼻的口袋面罩依靠面罩与面部密封完成通气。学习时需要区分，并按具体产品说明练习。"
      },
      {
        "q": "企业办过急救讲座还需要技能培训吗",
        "a": "取决于目标。如果希望员工掌握实际施救技能，就需要让每个人参加相应操作训练和技能检查；只有讲解、观看视频或少数人体验，不能确认全体员工已经具备这些能力。"
      },
      {
        "q": "学过一次急救还需要复练吗",
        "a": "需要。技能会因缺少使用而生疏，后续复练应结合技能检查结果、岗位需求和课程要求安排。不要把“曾经上过课”当成当前技能仍然熟练的证明。"
      }
    ],
    "sections": [
      {
        "heading": "一次人工呼吸演练暴露的动作混淆",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "在美国心脏协会（AHA）Heartsaver 急救课程的教学中，不同导师有时会有不同的授课侧重。有的导师更强调人工呼吸面膜的便携性，要求学员用面膜练习；对于呼吸面罩，则主要通过视频介绍。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "我实际遇到过这样的情况：学员看过呼吸面罩的教学视频，但只用人工呼吸面膜做过练习。后来换成呼吸面罩演练时，学员竟然把手伸进面罩下方捏住模拟人的鼻子，同时对着面罩的单向阀吹气。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "问题就在这里：覆盖口鼻的呼吸面罩，需要依靠面罩边缘与面部的密封来完成通气。把手伸进面罩下方，会妨碍密封、造成漏气，可能使通气不足甚至无效。学员记住了“捏鼻子”和“对着阀门吹气”，却把属于不同操作方式的动作拼在了一起。",
            "links": [
              {
                "text": "［参考：AHA 2025 成人基础生命支持指南］",
                "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "这里说的人工呼吸面膜，是薄膜式的呼吸隔离装置；呼吸面罩则指覆盖口鼻、带单向阀的口袋面罩。以成人模拟人练习为例，常见薄膜式面膜仍需配合口对口通气的捏鼻动作，口袋面罩则需要密封口鼻周围，不能再把手伸进面罩里捏鼻子。具体产品应遵循其使用说明。",
            "links": [
              {
                "text": "［参考：Laerdal 成人模拟人及训练面膜使用说明］",
                "url": "https://cdn.laerdal.com/downloads/f1394/ACKGGTVH/Res-Anne-DfU-6736-rev-B.pdf"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "如果只问“你看懂了吗”，这类错误很可能发现不了。让学员真正拿起工具操作，观察模拟人的胸廓是否随着吹气起伏，才能进一步检查气道开放、密封和吹气是否到位。做出了吹气的动作，并不等于完成了有效通气。",
            "links": [
              {
                "text": "［参考：AHA 2025 成人基础生命支持指南］",
                "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
              }
            ]
          }
        ]
      },
      {
        "heading": "导师的教学重点不能成为学员的技能盲区",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "反过来，也需要警惕另一种情况。有的导师更关注面膜的防护局限，因此只让学员观看面膜视频，实操时全部使用呼吸面罩。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "但离开教室，学员未必随身携带口袋面罩。如果需要改用另一种已经学过、却没有练过的通气方式，他们能不能正确调整手的位置？会不会在需要捏鼻子时忘记这一步？这些都是需要通过演练验证的问题，不能因为学员看过视频，就默认他们已经会做。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "面罩与面膜各有使用特点，不能仅凭个人感受判断防护效果，也不能把“我更推荐这件工具”直接变成“其他相关操作不用练”。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "教学重点应当依据课程标准和学员的实际需要来确定。对于所授课程要求掌握的技能，应当完整落实练习；对于课程涵盖、学员可能遇到且容易混淆的操作，应帮助学员在练习中理解差异。具体必学与选学内容，应以适用的课程教材为准。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "全面教学也需要教会学员在条件有限时作出判断。遇到疑似心脏骤停的成人，不能因为没有面罩就等待。应立即呼叫 120、安排获取自动体外除颤仪（AED）并开始胸外按压；没有受过培训或不愿提供人工呼吸的施救者，可以先实施单纯胸外按压，并听从调度员指导。",
            "links": [
              {
                "text": "［参考：AHA 2025 成人基础生命支持指南］",
                "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"
              }
            ]
          }
        ]
      },
      {
        "heading": "有效练习需要反馈和复练",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "急救操作往往要同时完成几个动作。以人工呼吸为例，学员需要开放气道、做好密封，并观察通气效果。观看视频时，这些动作由示范者连贯完成；自己操作时，才会发现手的位置会相互影响，注意一个细节时又可能漏掉另一个。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "所以，“多练习”也需要方法。针对前面的例子，导师可以先让学员分别使用两种工具，在模拟人上完成相应操作；确认学员掌握差异后，再更换工具进行演练，观察他们能否自行调整，而不是全程跟着口令做。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "发现漏气，应帮助学员找到原因，再给他们重新操作的机会。对于胸外按压，则可以结合反馈设备，检查按压深度、频率和回弹等表现。2025 年 AHA 复苏教育科学指南推荐在公众和专业人员的心肺复苏（CPR）培训中使用反馈设备，并推荐在集中培训后安排巩固训练。",
            "links": [
              {
                "text": "［参考：AHA 2025 复苏教育科学指南］",
                "url": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/resuscitation-education-science"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "练习的价值，在于把错误发现于课堂，并在指导下修正。如果学员反复做着同一个错误动作，却没有人指出问题，练习次数增加也不代表能力提高。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "练习还应逐步延伸到完整情境：发现有人倒下，如何呼救，如何安排他人获取 AED，设备到场后如何配合。把单项动作放回救援流程，才能检查学员是否能把学过的内容连起来。对于担心做错、不敢上前的学员，在课堂中完成过相应操作、知道出现问题如何调整，也能让施救信心有更具体的依据。",
            "links": []
          }
        ]
      },
      {
        "heading": "企业急救培训要落实到每个人的操作",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "这个问题同样存在于企业急救培训中。考虑预算、员工排班和组织成本，有些企业会选择集中讲座：讲师讲解、播放视频，再邀请少数学员上台体验。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "这样的活动有普及价值，可以让员工了解急救知识、认识 AED，建立遇事呼救的意识。但如果企业希望员工在突发情况下能够实际施救，就还需要安排针对个人的技能训练。几位员工上台练过，不能代表其他人也已经掌握。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "AHA Heartsaver 的课程设计也保留了这一点。其混合学习形式包括线上学习和实操技能环节，课堂形式同样包含动手练习。线上学习可以提高理论学习的便利性，实操环节则承担着检验和纠正动作的任务。",
            "links": [
              {
                "text": "［参考：AHA Heartsaver First Aid CPR AED 课程形式说明］",
                "url": "https://cpr.heart.org/en/courses/heartsaver-first-aid-cpr-aed-course-options"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "企业选择培训时，除了人数、时长和价格，还可以进一步了解：",
            "links": []
          },
          {
            "type": "list",
            "items": [
              "每位员工是否都有充分的操作机会，而不是只观看同事练习。",
              "模拟人和训练设备是否够用，导师是否能观察到每个人的动作并及时纠正。",
              "发现错误后是否有重新练习的时间，课程结束前是否实际检查技能表现。",
              "是否结合办公场所、车间或服务区域开展情境演练，并安排后续复练。"
            ]
          },
          {
            "type": "paragraph",
            "text": "预算有限时，可以通过分批组织、合理分组以及课程允许的线上理论学习来提高效率。需要重点保留的，是每个人实际操作、获得反馈和纠正错误的机会。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "作为导师，我希望学员离开教室时，能说清自己练过什么，也知道自己曾在哪里出错、怎样调整。下一次换一种工具，或者遇到没有导师提示的场景，他们仍能把动作做出来，这才是我们需要持续检验的培训效果。",
            "links": []
          },
          {
            "type": "paragraph",
            "text": "都会急救由天津一道技术服务有限公司运营，面向个人及企业开展 AHA Heartsaver 急救培训。了解课程时，欢迎重点询问实操安排、教学设备和技能考核方式，选择适合自己的训练。",
            "links": []
          }
        ]
      },
      {
        "heading": "把实操要求写进方案，方便组织与交付核对",
        "paragraphs": [
          "前面的判断可以进一步落实为一份方案核对表。比选报价时，请各服务方按同一组问题说明安排；报名或签约前，再确认哪些内容属于本次交付，哪些需要另行安排。只有“含实操”三个字，仍不足以说明每位员工将如何参加。",
          "以下是组织者可以要求写清的项目，不是固定师生比例、统一训练时长或免费课后服务承诺。人数、设备、练习及考核安排需要匹配实际所选课程。"
        ],
        "table": {
          "mobileCards": true,
          "headers": [
            "确认事项",
            "请在方案中写清",
            "交付时怎样核对"
          ],
          "rows": [
            [
              "课程与对象",
              "课程名称、版本、所选模块、岗位和参训人数。",
              "以最终名单和实际授课内容核对，避免临时换课后无人确认。"
            ],
            [
              "分组与设备",
              "导师、模拟人及AED训练机的配置，分组与轮换安排。",
              "确认现场配置与约定一致，每组有明确的操作轮换。"
            ],
            [
              "个人练习与反馈",
              "如何让每个人练习、接受观察反馈，以及需要调整时如何再练。",
              "请培训方说明如何记录完成情况，不能仅凭集体合影判断人人完成。"
            ],
            [
              "考核与未完成项",
              "所选课程是否有考核、完成标准和未完成项目的处理方式。",
              "区分到场、练习完成与考核完成，明确后续联系和处理责任。"
            ],
            [
              "材料与费用",
              "教材、耗材、证书及约定记录是否计入报价，哪些另计。",
              "对照书面清单核对实际交付，不以旧班次报价推定当前项目。"
            ],
            [
              "课后安排",
              "是否另约复练、何时沟通、由谁组织，以及是否另收费。",
              "留下双方联系人和待办事项；没有约定的服务不视为自动包含。"
            ]
          ]
        },
        "links": [
          {
            "label": "企业培训：查看需求、方案与交付确认流程",
            "href": "/enterprise-training#team-planning"
          },
          {
            "label": "提交企业培训城市、人数和日期需求",
            "href": "/enterprise-training#enterprise-contact"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": [],
        "blocks": []
      }
    ]
  },
  {
    slug: "reduce-risk-sudden-cardiac-arrest-during-exercise",
    title: "如何降低运动过程中发生心脏骤停的概率？跑步健身人群必读",
    excerpt:
      "详解运动中猝死与心脏骤停的真实原因，以及如何通过筛查、训练控制、风险识别和急救能力降低风险，适合跑步、健身和运动人群阅读。",
    description:
      "详解运动中猝死与心脏骤停的真实原因，以及如何通过筛查、训练控制、风险识别和急救能力降低风险，适合跑步、健身和运动人群阅读。",
    publishedAt: "2026-04-28",
    bottomCta: {
      primary: {
        label: "立即报名",
        modalTitle: "扫码打开小程序报名",
        qrImageSrc: "/images/app.jpg",
        qrAlt: "小程序二维码",
      },
      secondary: { label: "查看开课城市与排期", href: "/cities" },
    },
    lead: [
      "这两年，一个现象越来越明显：",
      "越来越多“看起来很健康的人”，在运动过程中突然倒下。",
      "跑步、打球、健身、骑行……",
      "很多人第一反应是：",
      "“是不是运动太危险？”",
      "但真正的问题，不在“要不要运动”，而在：",
      "你有没有做好风险管理。",
    ],
    sections: [
      {
        heading: "一、运动导致心脏骤停，其实不是“偶然”",
        paragraphs: [
          "从医学角度来看，运动本身很少直接“导致”心脏骤停。",
          "更常见的情况是：",
          "👉 本身存在潜在心脏问题",
          "👉 在运动强度上升时被“触发”",
          "比如：",
        ],
        bullets: ["冠心病（很多人并不知情）", "心肌炎恢复不完全", "心律失常", "长期缺乏运动后突然高强度"],
      },
      {
        heading: "差别不在运气，而在：身体基础 + 行为方式",
        paragraphs: ["所以你会看到：", "有的人长期运动没问题", "有的人第一次跑步就出事"],
      },
      {
        heading: "二、真正有效的，是这4个“预防层级”",
        paragraphs: ["如果你认真想降低风险，可以从以下4个层级入手："],
        subsections: [
          {
            heading: "1、基础筛查（最容易被忽视）",
            paragraphs: [
              "很多人开始运动前，从来没有做过检查。",
              "如果你属于以下人群，建议评估：",
            ],
            bullets: ["30岁以上突然开始高强度运动", "有家族心脏病史", "长期熬夜、压力大", "有胸闷、心悸、头晕等情况"],
          },
          {
            heading: "建议检查：",
            paragraphs: ["👉 这一步可以筛掉大量隐性风险"],
            bullets: ["心电图", "心脏彩超", "必要时运动负荷试验"],
          },
          {
            heading: "2、控制运动强度（不是越猛越好）",
            paragraphs: ["很多问题，其实是“拼出来的”。", "常见错误："],
            bullets: ["很久没运动，一上来就高强度", "跟着别人节奏硬撑", "身体不适还在坚持"],
          },
          {
            heading: "更合理的方式：",
            paragraphs: ["👉 运动是长期行为，而不是一次挑战"],
            bullets: ["循序渐进", "保持“可以说话”的强度", "关注身体反馈"],
          },
          {
            heading: "3、识别危险信号（关键但常被忽略）",
            paragraphs: ["身体往往会提前发出信号："],
            bullets: ["胸痛、胸闷", "心跳异常", "突然乏力", "运动中头晕"],
          },
          {
            heading: "但很多人选择忽略。",
            paragraphs: ["甚至觉得：", "“再坚持一下就好了”", "现实是：", "👉 很多严重事件，就发生在这几分钟"],
          },
          {
            heading: "4、最关键的一层：急救能力 + AED",
            paragraphs: [
              "前面3点是“降低发生概率”",
              "这一点决定的是：",
              "👉 一旦发生，还有没有机会活下来",
              "关键因素：",
              "是否有人会CPR",
              "身边是否有AED",
              "重要事实：",
              "心脏骤停黄金时间只有4分钟",
              "而现实中：",
              "救护车几乎不可能在4分钟内到达",
              "所以真正决定结果的，是：",
              "👉 现场的人",
            ],
          },
        ],
      },
      {
        heading: "三、一个被很多人低估的现实",
        paragraphs: [
          "很多人觉得：",
          "“这种事离我很远”",
          "但如果你在：",
          "跑步",
          "健身房",
          "球场",
          "户外活动",
          "你已经在风险场景中。",
          "问题不是会不会发生，而是：",
          "👉 有没有准备",
        ],
      },
      {
        heading: "四、真正有用的运动安全方案",
        paragraphs: [
          "一个完整的运动安全体系应该包括：",
          "基础健康评估",
          "合理训练计划",
          "场地 AED 配置",
          "人员急救培训",
          "但现实中，大多数只做到前两项。",
          "而真正决定结果的，是后两项。",
        ],
      },
      {
        heading: "五、写在最后",
        paragraphs: [
          "运动本身没有错。",
          "盲目、自信、忽视风险，才是问题。",
          "你不需要停止运动，",
          "但可以：",
          "用更专业的方式，让自己更安全。",
          "如果你是：",
          "企业",
          "健身房",
          "跑团",
          "学校",
          "户外组织",
          "建议认真考虑：",
          "👉 当意外发生时，你们有没有能力应对？",
        ],
      },
      {
        heading: "急救培训咨询",
        paragraphs: [
          "如果需要急救培训（AHA标准课程），全国70城可安排，支持企业上门培训。",
          "电话 / 微信：13512456138",
        ],
      },
      {
        heading: "扫码咨询急救培训",
        paragraphs: [],
        qrCard: {
          title: "扫码咨询急救培训",
          image: { src: "/images/wechat.png", alt: "微信二维码咨询急救培训" },
          textLines: ["微信扫码咨询课程", "或添加微信：13512456138"],
        },
      },
      {
        heading: "相关阅读",
        paragraphs: ["相关阅读："],
        links: [
          { label: "企业为什么买了AED还要做急救培训？", href: "/blog/why-aed-still-need-training" },
          { label: "AED为什么重要？", href: "/blog/aed-why-important" },
          { label: "CPR心肺复苏到底有多重要？", href: "/blog/how-to-do-cpr" },
        ],
      },
    ],
  },
  {
    slug: "aha-training-site-application",
    title: "AHA急救培训基地如何申请？需要什么条件（2026最新指南）",
    excerpt:
      "详细讲解AHA急救培训基地申请流程、条件及适合人群，包括场地、设备、师资要求及申请步骤，适合企业与培训机构参考。",
    description:
      "详细讲解AHA急救培训基地申请流程、条件及适合人群，包括场地、设备、师资要求及申请步骤，适合企业与培训机构参考。",
    publishedAt: "2026-04-18",
    bottomCta: {
      primary: {
        label: "立即报名",
        modalTitle: "扫码打开小程序报名",
        qrImageSrc: "/images/wechat.png",
        qrAlt: "小程序二维码",
      },
      secondary: { label: "查看开课城市与排期", href: "/cities" },
    },
    lead: [
      "这两年，除了个人报名急救培训，我们也经常收到另一类咨询：",
      "“我们单位能不能申请成为AHA急救培训基地？”",
      "咨询的通常是：",
      "企业安全负责人",
      "培训机构负责人",
      "医院或学校管理人员",
      "已经在做应急培训的团队",
      "如果你也在考虑搭建自己的急救培训体系，这篇文章把最关键的信息讲清楚：",
      "- 什么是急救培训基地",
      "- 申请需要哪些条件",
      "- 具体流程是什么",
      "- 适合哪些单位",
    ],
    sections: [
      {
        heading: "一、什么是AHA急救培训基地？",
        paragraphs: [
          "AHA急救培训基地，是具备条件并按照美国心脏协会（AHA）标准开展急救培训的教学场地。",
          "可用于开展：",
        ],
        bullets: [
          "AHA Heartsaver急救员培训",
          "CPR心肺复苏培训",
          "AED使用培训",
          "企业急救培训",
        ],
      },
      {
        heading: "二、申请急救培训基地需要什么条件？",
        paragraphs: [],
        subsections: [
          {
            heading: "1、场地要求",
            paragraphs: ["具备固定培训场地，满足教学需求："],
            bullets: ["投影设备", "音响系统", "足够空间"],
          },
          {
            heading: "2、设备要求",
            paragraphs: [],
            bullets: ["CPR模拟人", "AED训练器", "急救教学设备"],
          },
          {
            heading: "3、师资要求",
            paragraphs: ["需要AHA认证导师："],
            bullets: ["可自建或合作"],
          },
          {
            heading: "4、培训要求",
            paragraphs: ["必须按照AHA标准流程："],
            bullets: ["视频教学", "技能训练", "考核评估"],
          },
          {
            heading: "5、管理要求",
            paragraphs: [],
            bullets: ["培训组织", "学员管理", "课程安排", "资料归档"],
          },
        ],
      },
      {
        heading: "三、AHA急救培训基地申请流程",
        paragraphs: [],
        subsections: [
          { heading: "第一步：提交申请", paragraphs: ["填写申请信息，了解要求"] },
          { heading: "第二步：预约评估", paragraphs: ["评估场地、设备、能力"] },
          { heading: "第三步：导师培训", paragraphs: ["培养或引入AHA导师"] },
          { heading: "第四步：签署协议", paragraphs: ["完成合作或培训协议"] },
          { heading: "第五步：正式运营", paragraphs: ["开始开展急救培训"] },
        ],
      },
      {
        heading: "四、哪些单位适合申请？",
        paragraphs: [],
        bullets: ["企业（EHS、安全培训）", "培训机构", "学校、医院", "已有培训能力团队"],
      },
      {
        heading: "五、申请的实际价值",
        paragraphs: [],
        bullets: ["1、建立长期培训能力", "2、提升专业标准", "3、支持企业安全体系", "4、拓展培训业务"],
      },
      {
        heading: "六、申请前建议",
        paragraphs: [],
        bullets: ["是否有长期需求", "是否有培训资源", "是否具备场地和人员"],
      },
      {
        heading: "七、如何咨询？",
        paragraphs: ["课程顾问：黄老师", "电话 / 微信：13512456138"],
      },
      {
        heading: "急救培训基地申请咨询",
        paragraphs: [
          "如果你希望搭建企业急救培训体系，可以先评估是否适合申请培训基地。",
        ],
      },
      {
        heading: "咨询急救培训基地申请",
        paragraphs: [],
        qrCard: {
          title: "咨询急救培训基地申请",
          image: { src: "/images/wechat.png", alt: "微信二维码咨询急救培训基地申请" },
          textLines: ["微信扫码咨询急救培训基地申请", "或添加微信：13512456138", "也可电话咨询：13512456138"],
        },
      },
      {
        heading: "相关阅读",
        paragraphs: ["相关阅读："],
        links: [
          { label: "AHA急救证书含金量如何？", href: "/blog/benefits-of-first-aid-training" },
          { label: "企业为什么买了AED还要做急救培训？", href: "/blog/why-aed-still-need-training" },
          { label: "AHA和红十字急救培训有什么区别？", href: "/blog/aha-vs-red-cross-first-aid" },
        ],
      },
    ],
  },
  {
    slug: "aha-instructor-guide-2026",
    title: "想成为AHA急救导师？国内哪里可以考？需要什么条件（2026最新指南）",
    excerpt:
      "不只是“考证”，AHA 导师更像一套授课能力与标准化教学流程。本文整理成为 AHA（Heartsaver/BLS/ACLS/PALS）导师的路径、条件、国内如何参加培训，以及普通人能否报考。",
    description:
      "2026年想成为AHA急救导师？本文讲清楚导师类型、报名条件、国内如何参加授权培训中心导师课程、普通人是否可以报考，以及成为导师的实际价值与常见问题。",
    publishedAt: "2026-04-06",
    lead: [
      "这两年，我们收到的咨询里，有一类问题明显变多了：不是来报名急救员课程，而是直接问“我想成为AHA导师，国内哪里可以培训？需要什么条件？”",
      "咨询人群也很典型：医生护士、企业培训负责人、安全培训讲师，以及已经在做急救培训、希望体系更专业的人。",
      "如果你也在考虑成为 AHA 导师，这篇文章把最关键的信息一次讲清楚，帮你少走弯路。",
    ],
    sections: [
      {
        heading: "一、什么是AHA导师？",
        paragraphs: [
          "AHA 导师，是美国心脏协会（American Heart Association）认证的急救培训讲师，可以按照 AHA 标准开展急救培训课程。",
          "常见的导师类型包括：BLS 导师（医护急救课程）、ACLS 导师（高级生命支持）、PALS 导师（儿科急救）、Heartsaver 导师（大众急救课程）。",
          "其中，Heartsaver 导师是大多数非医疗人员选择的路径，因为主要教授公众急救技能：CPR 心肺复苏、AED 自动体外除颤仪使用、气道异物梗阻急救、突发情况现场应对流程。",
          "它通常面向企业员工、学校人员与公众培训，一般不要求医学背景。",
        ],
      },
      {
        heading: "二、成为AHA导师需要什么条件？",
        paragraphs: [
          "很多人以为必须是医生才能成为导师，其实不是。Heartsaver 导师条件相对友好，整体更像“教学能力认证”，而不是单纯考试。",
          "常见路径通常包括：先取得 AHA 学员证书 → 参加导师培训课程（Instructor Course）→ 完成教学考核。",
        ],
        bullets: [
          "先取得 AHA 学员证书（例如 Heartsaver CPR AED 或 BLS 证书）",
          "参加导师培训课程：学习授课方法、如何使用 AHA 教学视频、课程组织与考核流程",
          "完成教学考核：模拟授课、助教实践、技能评估等（以当期安排为准）",
        ],
      },
      {
        heading: "三、AHA导师在哪里可以培训？（国内怎么报名）",
        paragraphs: [
          "AHA 导师必须通过授权培训中心培训，不是“随时报名随时考试”的模式。",
          "常见流程是：先取得学员证书 → 再报名导师课程 → 等待课程排期。",
          "国内一般在这些城市更可能有导师培训排期：北京、上海、广州、深圳、成都等。",
          "导师课程不像普通急救课程每月都有，很多时候是“有需求才组织、人数够才开班”，因此提前了解与咨询会更重要。",
        ],
      },
      {
        heading: "四、哪些人适合成为AHA导师？",
        paragraphs: ["根据实际情况，比较适合的人群包括："],
        bullets: [
          "医疗行业人员：医生、护士、急救人员",
          "培训行业人员：企业培训师、职业讲师、安全培训老师",
          "企业管理人员：EHS 负责人、安全经理、行政负责人",
          "已从事急救培训的人：红十字讲师、应急培训讲师、安全教育从业者",
        ],
      },
      {
        heading: "五、成为AHA导师有什么实际价值？",
        paragraphs: [
          "很多人最关心的是：成为导师之后能做什么？现实中主要有三个价值。",
        ],
        bullets: [
          "提升专业认可度：AHA 属于国际急救体系，在外企、国际学校和部分大型企业认可度较高",
          "课程体系更标准：视频与流程标准化，课程质量稳定，不完全依赖个人授课经验",
          "可以开展培训业务：对本身就在做培训的人，这是一个可长期发展的专业方向",
        ],
      },
      {
        heading: "六、很多人关心的几个真实问题",
        paragraphs: [
          "没有医学背景能考吗？可以。Heartsaver 导师本身就是公众急救课程方向。",
          "需要英语好吗？通常不需要。国内培训一般是中文教学。",
          "多久可以成为导师？通常取决于课程排期与个人准备：取得学员证书 → 参加导师课程 → 完成考核。",
          "费用多少？不同城市和培训中心不同，通常需要单独咨询确认。",
        ],
      },
      {
        heading: "七、想成为AHA导师，建议先了解这些",
        paragraphs: [
          "不要只问“哪里报名”，更建议先确认：是否适合做培训、是否有授课兴趣、是否有培训资源。",
          "因为导师更像一项长期能力，而不是单纯证书。如果只是考证，不一定有意义；如果准备长期做培训，价值会更大。",
        ],
      },
      {
        heading: "咨询AHA导师培训",
        paragraphs: ["如果你想了解：如何成为 AHA 导师、是否符合条件、国内哪里可以培训、近期是否有导师课程，可以直接咨询。"],
        qrCard: {
          title: "快速咨询AHA导师培训",
          cta: "也可电话咨询：13512456138",
          image: { src: "/images/wechat.png", alt: "微信二维码咨询AHA导师培训" },
          textLines: ["微信扫码咨询AHA导师培训", "或添加微信：13512456138"],
        },
      },
      {
        heading: "相关阅读",
        paragraphs: ["你也可以继续阅读："],
        links: [
          { label: "AHA急救证书含金量如何？", href: "/blog/benefits-of-first-aid-training" },
          { label: "企业为什么买了AED还要做急救培训？", href: "/blog/why-aed-still-need-training" },
          { label: "AHA和红十字急救培训有什么区别？", href: "/blog/aha-vs-red-cross-first-aid" },
        ],
      },
    ],
  },
  {
    slug: "aha-vs-red-cross-first-aid",
    title: "AHA和红十字急救培训有什么区别？怎么选更适合？（2026）",
    excerpt:
      "从课程体系、适用人群、证书与应用场景出发，对比 AHA 与红十字急救培训的差异，并给出选择建议。",
    description:
      "对比AHA与红十字急救培训的主要差异：课程体系、教学方式、适用场景与证书应用，帮助个人与企业选择更适合的急救培训路径。",
    publishedAt: "2026-04-06",
    sections: [
      {
        heading: "一、先说结论：两者都能学到急救技能，但体系侧重点不同",
        paragraphs: [
          "AHA 和红十字都能学习到 CPR、AED、窒息急救等基础技能。差异更多体现在：课程体系标准化程度、授课方式、证书应用场景与机构合作模式等。",
          "选择时更建议从“你的使用场景”出发：个人学习、企业内训、学校培训、外企/国际学校认可度等。",
        ],
      },
      {
        heading: "二、课程体系与授课方式的差异",
        paragraphs: [
          "AHA 体系更强调标准化流程与统一的教学材料（如视频与课程结构），有助于在不同班次维持一致的课堂质量。",
          "红十字课程在国内覆盖广、组织体系成熟，很多城市更容易找到常态化开班与报名入口。",
          "对企业来说，如果更关注课程交付一致性、复训机制与可复制的组织流程，通常会更偏向标准化程度更高的一类课程；如果更关注覆盖面与就近便利性，也可以优先考虑本地资源更充足的路径。",
        ],
      },
      {
        heading: "三、适用人群与常见选择建议",
        paragraphs: ["你可以按下面思路快速判断："],
        bullets: [
          "更偏企业、学校、公众急救普及：优先看课程是否强调实操、分组练习与流程演练",
          "更偏外企/国际学校/国际化场景：可重点关注 AHA 体系课程在该场景的认可度",
          "更偏就近学习、快速找到班次：可优先选择你所在城市更容易报名、排期更稳定的机构",
        ],
      },
      {
        heading: "四、企业怎么选更稳妥？",
        paragraphs: [
          "企业选择急救培训时，建议不要只看“证书”，而是把目标落在“现场是否真的会做”。",
          "更建议把培训做成可执行体系：覆盖关键岗位、明确分工、结合 AED 点位、安排周期性复训与演练。",
        ],
        links: [{ label: "企业为什么买了AED还要做急救培训？", href: "/blog/why-aed-still-need-training" }],
      },
      {
        heading: "五、下一步：怎么咨询与安排",
        paragraphs: [
          "如果你不确定选哪种更适合，可以先说明你的场景（企业/学校/个人）、城市、人数与目标，我们再建议更合适的方案与排期。",
        ],
      },
    ],
  },
  {
    "slug": "why-aed-still-need-training",
    "title": "企业配置AED后，培训与日常管理怎么安排？",
    "excerpt": "公众无需先接受医疗培训也可按提示使用 AED。企业仍值得安排实操和演练，并把设备点位、值班替补、维护检查与复盘落实到人。本文提供可填写的管理清单。",
    "description": "企业买了AED后如何安排员工培训和日常管理？区分公众使用AED、课程证书与技能复练，附点位可达、岗位替补、设备检查和演练复盘清单。",
    "publishedAt": "2026-04-03",
    "lead": [
      "企业配置 AED 后，下一步值得问的是：员工找得到吗、设备随时能取用吗、出现问题由谁处理、现场协作是否练过？",
      "先澄清一点：培训有助于做好准备，但不能把未培训或没有证书写成等待他人使用 AED 的理由。下文讨论企业平时怎样组织培训和管理，不替代紧急现场的专业急救指导。"
    ],
    "faqItems": [
      {
        "q": "没有培训或证书，可以使用AED吗？",
        "a": "可以。AED 面向公众设计。遇到疑似心脏骤停时，应及时呼救并遵循120调度员和设备提示，不应因没有培训或证书而等待。企业平时组织实操，有助于员工熟悉设备和分工。"
      },
      {
        "q": "企业买了AED，为什么还值得安排培训？",
        "a": "培训可以把设备使用与现场呼救、取用路线、团队分工和交接连接起来。可安排每名学员亲手练习，并在演练中找出问题、获得反馈。"
      },
      {
        "q": "AED培训必须每两年才复练一次吗？",
        "a": "不是。AHA Heartsaver CPR AED 课程完成卡有效期为两年，但证书有效期不等于技能复练间隔。企业可根据岗位和轮班变化、演练发现的问题，另行安排短时复练与情境演练。"
      },
      {
        "q": "企业AED多久检查、更换耗材？",
        "a": "按所配设备型号的厂家手册、设备提示和耗材有效期制定检查及更换计划。记录具体要求、责任人和处理结果，不统一套用未经核实的固定周期。"
      },
      {
        "q": "企业急救培训人数和费用怎么确定？",
        "a": "先提供城市、人数、工作场景、期望日期与证书需求，再确认分组、实操安排和报价。培训人数应兼顾每个人的实际练习机会。"
      }
    ],
    "sections": [
      {
        "heading": "一、公众可以使用AED，培训帮助企业做好平时准备",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "美国心脏协会 2026 年 9 月 8 日的公众科普指出，AED 无需医疗培训即可使用，设备会提供逐步提示；其使用还需要与心肺复苏配合。这里引用的是公众使用说明，不是中国企业的法定培训要求。",
            "links": [
              {
                "text": "阅读原文",
                "url": "https://www.heart.org/en/news/2026/09/08/what-is-an-aed-how-to-use-one-during-a-cardiac-arrest"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "企业培训的价值，是让员工在平时熟悉取用路线和设备提示，练习 CPR 与 AED 的协作，并知道如何联系专业急救人员。不要把“培训值得做”写成“没培训不能用”。"
          }
        ]
      },
      {
        "heading": "二、把课堂内容接到工作场景中",
        "paragraphs": [
          "安排培训时，可以提前提供实际工作地点、设备型号和岗位分布，让培训方说明哪些内容会练、如何分组、如何反馈。涉及不同楼层、前台、物业和夜班时，也应让相关岗位参加分工讨论。"
        ],
        "blocks": [
          {
            "type": "paragraph",
            "text": "北京市卫生健康委党校 2026 年 9 月 7 日报道的 8 月 28 日培训，包含现场演示、实操考核，并提出后续定期复训和场景模拟演练。这个例子说明，可以把一次课程延伸为后续练习安排；它不代表所有企业适用同一周期。",
            "links": [
              {
                "text": "阅读原文",
                "url": "https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202609/t20260907_4853263.html"
              }
            ]
          }
        ],
        "bullets": [
          "个人实操：每位参与者有上手机会，记录需要再次练习的环节。",
          "团队协作：练习呼救、取用设备、引导急救人员和现场交接。",
          "岗位覆盖：考虑不同班次和休假时的替补，避免只指定一名员工。"
        ]
      },
      {
        "heading": "三、演练情境：AED在楼下，值班人员在楼上",
        "paragraphs": [
          "以下是用于讨论分工的虚构演练情境，不是真实事故或客户案例：办公区安排一次模拟演练，AED 位于一楼，参与者在三楼。现场发现大家知道设备的大致位置，却不清楚夜间能否进入一楼、谁去取设备、谁负责联系和引导急救人员。",
          "复盘时，把问题落到可处理的事项上：确认全天取用路线和门禁安排，补充不同班次的联系人，更新现场指引，再进行一次同场景演练。演练使用训练设备，按组织者的安排开展，不让练习占用设备的应急可用状态。"
        ]
      },
      {
        "heading": "四、证书有效期与日常复练，分别安排",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "AHA Heartsaver CPR AED 课程页面说明，完成课程要求后获得的课程完成卡有效期为两年。这是课程卡的有效期，不能据此推导为企业两年内不用练习。",
            "links": [
              {
                "text": "阅读原文",
                "url": "https://cpr.heart.org/en/cpr-courses-and-kits/heartsaver/heartsaver-cpr-aed-training"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "企业可分别记录课程完成与到期日期，以及下一次复练计划。新员工加入、岗位轮换、设备点位改变，或演练暴露问题时，都值得重新检查安排。复练频率由单位结合现场情况和培训反馈确定；本文不设统一周期。"
          }
        ]
      },
      {
        "heading": "五、可复制填写的AED管理与演练清单",
        "paragraphs": [
          "下面是便于企业开展自查的工作模板，不是法规要求，也不替代设备厂家手册。复制后填入具体人员和日期；每次检查或演练后更新。"
        ],
        "bullets": [
          "设备与点位：设备型号____；楼栋/楼层/准确位置____；现场指引位置____。",
          "取用可达：开放时段____；夜间或节假日能否取用____；门禁或锁具问题____；处理人____。",
          "责任与替补：日常负责人____；联系方式____；替补____；夜班/假日联系人____。",
          "检查依据：厂家手册名称及版本____；手册规定的检查项目和频次____；最近检查日期____；检查人____。",
          "设备与耗材记录：状态指示____；电极片有效期____；电池状态/更换要求____；其他手册要求____。",
          "异常处理：发现问题____；联系厂家/服务方____；处理期限____；处理完成及复核日期____。",
          "培训与复练：参与岗位/班次____；课程完成日期____；证书到期日期（如适用）____；待复练内容____；下次安排____。",
          "演练复盘：演练日期与情境____；取用路线是否畅通____；分工是否清楚____；发现的问题____；负责人及期限____；复核结果____。"
        ]
      },
      {
        "heading": "六、咨询培训时，先说明这些信息",
        "paragraphs": [
          "企业、学校和物业可提供城市、人数、主要工作场景、已有 AED 的型号与点位、期望日期和证书需求，便于讨论课程、分组及演练安排。个人也可以咨询所在城市的课程。",
          "都会急救｜黄老师；电话：13512456138；微信号：HHW20190225；邮箱：contact@yidaolife.com。具体课程、日期、费用和授课语言请咨询确认。"
        ],
        "links": [
          {
            "label": "咨询个人课程或企业团体培训",
            "href": "/contact"
          },
          {
            "label": "企业急救培训方案",
            "href": "/enterprise-training"
          },
          {
            "label": "查看培训城市",
            "href": "/cities"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      },
      {
        "heading": "相关阅读",
        "paragraphs": [
          "继续了解设备配置和课程选择："
        ],
        "links": [
          {
            "label": "买AED之前需要了解的问题",
            "href": "/blog/before-buying-aed"
          },
          {
            "label": "为什么急救培训需要亲手练习",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "AHA急救课程体系",
            "href": "/programs"
          }
        ]
      }
    ],
    "updatedAt": "2026-10-12",
    "seoTitle": "企业配置AED后，培训与日常管理怎么安排？｜都会急救",
    "relatedSlugs": [
      "restart-a-heart-day-workplace-school-checklist",
      "before-buying-aed",
      "why-first-aid-hands-on-practice-matters"
    ]
  },
  {
    "slug": "before-buying-aed",
    "title": "买AED之前必须了解的9个关键问题｜企业AED采购与急救培训建议",
    "seoTitle": "企业采购AED前要问的9个问题：选址、耗材与交付验收｜都会急救",
    "excerpt": "准备采购AED，先把使用场所、取用条件、具体型号、耗材日期和交付责任问清楚。本文提供9个核对问题与一张到货交接清单，帮助企业把采购需求写具体。",
    "description": "企业采购AED如何选址、核对型号和验收交付？从实际场所、取用路径、耗材标签到培训与售后，整理9个采购前问题和到货交接清单，并链接报价与日常管理指南。",
    "publishedAt": "2026-04-03",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "AED采购",
      "AED配置",
      "AED交付验收",
      "企业急救培训"
    ],
    "relatedSlugs": [
      "aed-price-difference",
      "why-aed-still-need-training",
      "why-companies-need-first-aid-training"
    ],
    "lead": [
      "企业采购AED前，建议先把“放在哪里、什么时间能取到、交付哪些物品、由谁接管”写清楚，再比较具体型号与报价。设备到货以后，也应逐项核对交付内容，并完成管理交接。",
      "这篇文章面向企业行政、EHS、采购人员，以及学校、健身场馆和物业的组织者。以下9个问题和交接表，是采购沟通建议；具体设备要求应查阅所选型号的说明书，公共场所配置还应结合所在地的要求。"
    ],
    "sections": [
      {
        "heading": "1. 要覆盖什么场所和使用人群？",
        "paragraphs": [
          "先列出拟配置的楼宇、楼层、室内或室外环境、开放时段，以及成人或儿童等实际服务人群。办公楼、学校和露天场馆的需求可能不同，不能只给供应商一个“买几台”的数字。",
          "请供应商对应到明确型号，说明适用人群与所需附件，并提供该型号的说明书。温度、湿度、存放条件等参数，应逐项对照现场条件；不要从品牌宣传推定所有型号都适合。"
        ]
      },
      {
        "heading": "2. 选定位置后，关键时段能否取到？",
        "paragraphs": [
          "国家卫生健康委2021年发布的《公共场所自动体外除颤器配置指南（试行）》强调显眼、便于发现和取用的放置位置，并提出外箱或机柜应便于快速开启，不上锁、不扫码。[S1]",
          "建议在采购确认前，按拟覆盖时段实际走一次取用路线：夜间前台是否有人，设备是否隔着门禁，周末该区域是否关闭，指示是否能从主要入口看到。若这些问题尚未解决，先记录缺口，不把“一台设备在楼里”视为整栋楼随时可用。"
        ]
      },
      {
        "heading": "3. 报价写的是具体型号，还是只有品牌？",
        "paragraphs": [
          "采购清单宜写清设备型号、附件型号与数量，并让供应商标明哪些是标准配置，哪些需要另购。机柜、标识、备用耗材、儿童适用附件等是否包含，都需要结合本次需求逐项确认。",
          "同一品牌不同型号的功能和配件可能不同。比较时可要求供应商把宣传中的功能对应到说明书页码；未得到书面确认的项目，不默认包含。"
        ]
      },
      {
        "heading": "4. 预算是否包含约定的完整交付？",
        "paragraphs": [
          "把主机和首套附件、安装与标识、培训、后续耗材和维护分别列项，再确认运输、税费及其他约定服务是否计入。价格比较应基于相同的交付范围。",
          "本文不列统一价格或推测某款设备的维护年限。关于怎样拆分报价、比较长期费用，可继续阅读独立的报价清单。"
        ],
        "links": [
          {
            "label": "查看AED报价构成与询价清单",
            "href": "/blog/aed-price-difference"
          }
        ]
      },
      {
        "heading": "5. 到货时，怎样核对设备与附件？",
        "paragraphs": [
          "建议由采购和实际管理人员共同交接：对照订单核实设备型号、序列号、附件数量、包装及外观情况，确认说明书和售后资料齐全，并记录交接日期。",
          "请交付人员依据该型号说明书说明如何判断就绪状态，以及出现异常时怎样报告和处理。交接中发现缺项、破损或状态异常，应记录并明确处理责任，不能仅凭外箱完整就签为“全部正常”。"
        ]
      },
      {
        "heading": "6. 耗材标签上的日期，具体代表什么？",
        "paragraphs": [
          "不能把电池和电极片上的所有日期都理解成同一种“到期日”。例如，飞利浦HeartStart FRx维护资料明确区分电池的最迟安装日期（Install Date）与电极片有效期；电池的这一标签并不等于电池失效日期。[S2]",
          "因此，采购前应确认本型号各类日期的含义；交接时记录标签、实际安装日期和适用的更换条件。这个例子只用于说明应读懂标签，不代表推荐该品牌，也不能套用到其他型号。",
          "如需约定到货时耗材剩余有效期，应在采购方案中写明，并到货核对。不要简单套用“所有电极片几年一换”的统一说法。"
        ]
      },
      {
        "heading": "7. 交付后，由谁管理和接收异常信息？",
        "paragraphs": [
          "国家卫生健康委上述指南提出，安装场所所在单位应开展日常巡检并做好记录，发现异常及时报告。[S1] 采购交接时就应确定本单位接管人员，避免设备到了却无人负责。",
          "建议写清主负责人、候补、异常联络方式，以及说明书、设备台账和售后资料存放在哪里。巡检与更换安排应依据具体设备要求落实；如采购了远程监测服务，还应确认谁接收告警、谁跟进处理。",
          "关于投入使用后的日常管理与练习安排，可使用已有维护文章中的记录模板。"
        ],
        "links": [
          {
            "label": "查看AED日常管理与培训安排",
            "href": "/blog/why-aed-still-need-training"
          }
        ]
      },
      {
        "heading": "8. 配套培训究竟交付什么？",
        "paragraphs": [
          "采购单上的“赠送培训”需要具体化：是产品介绍、设备操作熟悉，还是包含每人练习与反馈的CPR/AED课程？参训人数、设备、时长和课程完成要求，应另行确认；不能把一次演示自动等同于完成某个认证课程。",
          "AHA面向公众的说明指出，AED供公众使用，并不要求使用者先具备医学培训背景。[S3] 建议单位提前组织培训，不应把它解释为“没有证书就不能使用AED”。",
          "安排练习时，要给参训人员实际操作和纠错的机会，并结合工作地点、班次和候补情况组织人员。设备介绍与规范课程的内容、记录和完成条件，宜分别说清。"
        ],
        "links": [
          {
            "label": "按场所和班次安排企业培训",
            "href": "/blog/why-companies-need-first-aid-training"
          },
          {
            "label": "核对实操练习与教学交付",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          }
        ]
      },
      {
        "heading": "9. 售后承诺是否有明确的责任和范围？",
        "paragraphs": [
          "请把质保范围、报修方式、响应安排、耗材供应和更换费用写入双方确认的方案。对“免费维护”“终身服务”等笼统承诺，要继续问清哪些项目包含、哪些收费、由谁提供。",
          "如果设备需要送修或停用，也应提前讨论期间如何安排现场设备与响应准备，是否有备用设备，以及由谁负责落实。未明确的备用安排不能作为既有保障对外宣传。"
        ]
      },
      {
        "heading": "到货交接时，可以逐项核对这张表",
        "paragraphs": [
          "以下是本文整理的沟通模板，不是厂家检验规程或官方验收标准。可按实际订单增加栏目，记录“符合、待处理、负责人、完成日期”，并保存相应资料。"
        ],
        "table": {
          "headers": [
            "核对项目",
            "建议留下的记录",
            "发现问题后"
          ],
          "mobileCards": true,
          "rows": [
            [
              "设备与附件",
              "设备型号、序列号、订单附件清单及实收数量。",
              "记录缺件或型号不符，约定补齐或更正。"
            ],
            [
              "耗材与日期",
              "标签照片、日期含义、实际安装时间及本型号更换条件。",
              "核对约定的有效期与适配要求，交供应商确认。"
            ],
            [
              "位置与取用",
              "点位、开放时段、门禁及标识核对结果。",
              "明确谁处理不可达或标识不清的问题。"
            ],
            [
              "状态与资料",
              "按说明书核对的状态、说明书版本及售后联络方式。",
              "记录异常及处理结果，再核对是否满足投入使用条件。"
            ],
            [
              "管理与培训",
              "接管人、候补、巡检安排及约定培训的实际完成记录。",
              "对未完成事项另列待办，不用签收设备代替培训完成。"
            ],
            [
              "未完成事项",
              "事项、责任方、约定完成日期和复核结果。",
              "持续跟进，完成后补充记录。"
            ]
          ]
        }
      },
      {
        "heading": "向都会急救咨询前，准备这些信息即可",
        "paragraphs": [
          "可以先说明所在城市、场所类型、拟配置位置、服务人群、计划数量，以及是否需要员工培训。带上现有报价或型号资料，便于逐项讨论；暂不明确的项目可直接标为待确认。",
          "具体设备、供货与服务范围、费用和时间，以本次确认的方案为准。企业员工培训可使用企业咨询入口；个人希望学习CPR与AED技能，可查看所在城市的课程安排。",
          "联系人：黄老师；电话：13512456138；微信：HHW20190225。"
        ],
        "links": [
          {
            "label": "咨询AED配置与需求",
            "href": "/contact#inquiry"
          },
          {
            "label": "咨询企业急救培训",
            "href": "/enterprise-training#enterprise-contact"
          },
          {
            "label": "查看个人报名城市与排期",
            "href": "/cities"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "企业采购AED，只看价格和品牌够吗？",
        "a": "还应确认使用场所、具体型号、附件、耗材日期、安装取用条件，以及培训和售后范围。先把交付内容写具体，再比较同一范围的报价。"
      },
      {
        "q": "电池和电极片上的日期都代表有效期吗？",
        "a": "不一定。应按该型号说明书解释标签，区分最迟安装日期、有效期、实际安装时间及更换条件，不能把某一型号的规则套用到所有设备。"
      },
      {
        "q": "采购赠送培训，就一定包含AHA证书吗？",
        "a": "不能这样推定。产品介绍、设备演示与规范课程的范围不同。应单独确认课程名称、每人练习与考核、完成要求以及是否包含课程完成卡。"
      },
      {
        "q": "交接表全部填写后，就等于完成日常管理吗？",
        "a": "交接表只帮助核对本次交付。投入使用后仍需按设备要求开展检查，处理耗材或设备异常，并在人员、场地或取用条件变化时复查安排。"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "title": "国家卫生健康委办公厅关于印发公共场所自动体外除颤器配置指南（试行）的通知",
        "publisher": "国家卫生健康委员会",
        "url": "https://www.nhc.gov.cn/yzygj/c100068/202112/2d793a4c48424f86a5255f54d1518597.shtml",
        "date": "2021-12-28",
        "note": "官网页面发布时间为2021年12月28日，通知落款为12月13日。适用公共场所配置；本文只引用取用与日常巡检相关内容，不将编辑交接表称为官方标准。"
      },
      {
        "id": "S2",
        "title": "HeartStart FRx Maintenance",
        "publisher": "Philips",
        "url": "https://www.documents.philips.com/assets/20211021/61a991a5310b46399feeadc800e9d0d3.pdf",
        "date": null,
        "note": "官方PDF页脚标注OCT 2021，未提供精确发布日期。仅用来说明该型号电池安装日期与电极片有效期的区别，不作品牌推荐或其他型号的维护依据。"
      },
      {
        "id": "S3",
        "title": "What is an AED? How to use one during a cardiac arrest",
        "publisher": "American Heart Association",
        "url": "https://www.heart.org/en/news/2026/09/08/what-is-an-aed-how-to-use-one-during-a-cardiac-arrest",
        "date": "2026-09-08",
        "note": "官网标注发布日期为2026年9月8日。本文仅引用公众使用设备不以医学培训背景为前提的说明，不援引该文美国法律内容作为中国法律结论。"
      }
    ],
    "sourcesVerifiedAt": "2026-11-30",
    "sourceNote": "本文聚焦采购沟通与交接，表格为编辑整理的建议。具体设备操作、检查和更换以适用型号说明书为准；课程与交付事项以实际确认方案为准。",
    "updatedAt": "2026-11-30"
  },
  {
    slug: "tianjin-wma-wilderness-first-aid-training",
    title: "天津野外急救培训WMA（WMW）是什么？适合谁学？和AHA有什么区别？",
    excerpt:
      "从户外风险出发，解释 WMA（WMW）野外急救课程是什么、适合哪些人，以及它与 AHA 急救的差异，帮助你判断是否需要学习。",
    description:
      "天津野外急救培训（WMA WMW）适合徒步、登山、越野跑等户外人群。本文详细讲解WMA课程内容、适用人群以及与AHA急救的区别，帮助你判断是否需要学习。",
    publishedAt: "2026-03-17",
    updatedAt: "2026-10-22",
    lead: [
      "徒步、露营、登山、越野跑越来越普及，但真正遇到偏远地区的扭伤、失温、外伤出血或长时间等待救援时，很多人会发现：仅仅“会一点基础急救”并不够。",
      "本文用更偏科普的方式，讲清楚 WMA 野外急救（WMW）在学什么、适合谁，以及和 AHA 急救课程的区别，并给出天津线下学习入口，便于你做判断。",
    ],
    faqItems: [
      { q: "零基础可以学吗？", a: "可以。课程通常会从现场评估与基本原则讲起，并以情境化训练帮助学员把流程做出来。" },
      { q: "是否有证书？", a: "完成课程后一般会获得 WMA 体系相关培训证明/记录（以实际课程安排为准）。" },
      { q: "学完能解决什么问题？", a: "更重要的是提升“判断与决策能力”：在设备有限、无法快速送医的情况下，学会评估风险、处理常见伤情，并组织转运与长时间照护。" },
    ],
    sections: [
      {
        heading: "一、为什么越来越多人开始学野外急救？",
        paragraphs: [
          "一方面，户外活动（徒步、露营、越野跑等）参与人数在增加；另一方面，活动半径变大、环境更复杂，风险也随之上升。",
          "很多人学习过 AHA 等普通急救课程，能掌握 CPR、AED 使用等标准流程；但在真实户外环境中，常见挑战是：设备不足、通信不稳定、距离医疗系统远，甚至需要在现场处理较长时间。",
          "这也是野外急救的重要性所在：不只是“做一个动作”，而是能在复杂条件下判断风险、做出决策，并把处置组织起来。",
        ],
      },
      {
        heading: "二、什么是WMA野外急救（WMW课程）？",
        paragraphs: [
          "WMA（Wilderness Medical Associates）是国际知名的野外医学培训体系。",
          "WMW（Wilderness Medical Workshop）课程更强调在户外或偏远地区场景下的应对：当资源有限、无法快速送医时，如何进行伤情评估、做出处理与转运决策，并组织更长时间的照护。",
        ],
      },
      {
        heading: "三、WMA和AHA急救有什么区别？",
        paragraphs: [
          "可以用“场景差异”来理解两者的侧重点：",
          "AHA 课程更适合建立标准化急救流程与关键动作；WMA 更强调在不确定环境中把“评估—处理—转运”串起来。",
          "如果你经常户外或需要带队/保障，WMA 的思维框架往往更贴近真实情境。",
        ],
        table: {
          headers: ["项目", "AHA急救", "WMA野外急救"],
          rows: [
            ["场景", "标准环境", "野外环境"],
            ["核心", "技术操作", "判断 + 决策"],
            ["是否依赖设备", "高", "低"],
          ],
        },
      },
      {
        heading: "四、哪些人适合学WMA？",
        bullets: [
          "徒步 / 登山 / 露营人群",
          "越野跑 / 马拉松（尤其是长距离与山地）",
          "教练 / 体育老师 / 户外领队",
          "AHA学员进阶（希望补齐户外场景能力）",
        ],
        paragraphs: [
          "如果你在搜索“天津野外急救培训”“WMA野外急救课程”，通常意味着你已经意识到：户外场景的关键在于提前准备，而不是事后补救。",
        ],
      },
      {
        heading: "五、你能学到什么？",
        paragraphs: ["不同班次与场景侧重点可能略有差异，核心模块通常包括："],
        bullets: [
          "伤情评估（Primary & Secondary Survey）",
          "出血处理与伤口处理",
          "骨折固定（在无专业器材时的思路与方法）",
          "环境伤害（中暑 / 失温等）处理",
          "转运决策与团队协作分工",
          "长时间照护（Extended Care）",
        ],
      },
      {
        heading: "六、天津哪里可以学野外急救？",
        paragraphs: [
          "天津野外急救课程旧排期已归档，目前接受新一期意向咨询；时间、地点、费用、课程版本与证书安排待确认。",
          "天津野外急救培训（WMA WMW）",
          "建议先了解课程的上课日期、地点与适用人群，再结合自己的户外频率和风险暴露做选择。",
        ],
        links: [
          { label: "天津野外急救新一期咨询", href: "/tianjin-wma-wilderness-first-aid-training" },
          { label: "WMA野外急救课程详情", href: "/tianjin-wma-wilderness-first-aid-training" },
        ],
      },
      {
        heading: "七、是否值得学习？",
        paragraphs: [
          "如果你经常户外、参与长距离运动或处在偏远地区环境，通常更建议系统学习：关键时刻它能把“慌乱”变成可执行的流程。",
          "如果只是偶尔短途活动，也可以视情况而定：至少建立基本风险意识与核心处置原则，再逐步进阶。",
          "急救的价值常常体现在“用不上时的踏实感”，以及真正遇到情况时能够争取时间与机会。",
        ],
      },
      {
        heading: "八、常见问题（FAQ）",
        paragraphs: ["下面是一些常见问题，便于你快速判断是否适合："],
      },
      {
        heading: "了解更多",
        paragraphs: ["想了解天津野外急救课程当前状态与新一期咨询入口，可点击："],
        links: [{ label: "天津野外急救课程详情（WMA WMW）", href: "/tianjin-wma-wilderness-first-aid-training" }],
      },
    ],
  },
  {
    "slug": "aed-price-difference",
    "title": "AED报价怎么比较？主机、耗材、安装、培训与维护费用清单",
    "seoTitle": "AED价格与采购预算：五项报价清单｜都会急救",
    "excerpt": "单位采购 AED 时，先对齐型号、首批耗材、安装交付、培训与维护范围，再比较总价。附可复制的询价清单，帮助企业、学校和物业核对费用与责任。",
    "description": "AED报价包含哪些费用？从主机、电极片和电池、安装标识、人员培训到后续维护，整理企业、学校与物业可用的预算核对表和询价模板。",
    "publishedAt": "2026-03-17",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "AED价格",
      "AED采购预算",
      "AED耗材费用",
      "企业AED配置",
      "AED维护"
    ],
    "relatedSlugs": [
      "before-buying-aed",
      "why-aed-still-need-training"
    ],
    "lead": [
      "收到两份 AED（自动体外除颤器）报价时，先看它们是否包含相同的型号、附件与服务。有的只报设备，有的包含安装、培训和一定期限的维护；只比较最后一行总价，容易漏掉投入使用后的支出。",
      "本文适合负责企业、学校、健身场馆或物业采购与管理的人。我们把询价拆成五项，帮助你明确买到什么、交付什么、后续由谁负责。具体价格以供应商注明型号、配置和有效期限的书面报价为准。"
    ],
    "sections": [
      {
        "heading": "一、AED采购预算，先拆成五项",
        "paragraphs": [
          "建议把预算写成“首次采购与交付费用＋选定期间的维护及耗材更换费用＋使用后补充耗材的预留费用”。这是一种比价方法，具体包含哪些项目，需要按场地需求和合同确认。已经打包包含的费用不重复计算。",
          "国家卫生健康委在2021年12月28日发布的配置通知中，将设备配置与急救技能培训、运行和维护管理一并提出。[S1] 因此，询价时把后续管理安排写清楚，更有助于判断方案是否完整。"
        ],
        "table": {
          "headers": [
            "费用项目",
            "让供应商写清楚",
            "容易漏看的地方"
          ],
          "mobileCards": true,
          "rows": [
            [
              "主机与首批附件",
              "完整型号、台数、随附电池和电极片的型号与数量、说明书、质保范围。",
              "同系列的不同配置不能只按品牌名称比较；首批耗材是否已经计入总价。"
            ],
            [
              "后续耗材",
              "适配电极片与电池的单价、到货时的日期标识、预计更换条件、使用后补充的费用与供货时间。",
              "包装日期的含义、交付时剩余可用期限，以及“免费更换”适用的范围和期限。"
            ],
            [
              "安装与现场交付",
              "存放设施、位置与导向标识、安装人工、运输及现场验收是否包含；按实际场地确定项目。",
              "设备送到与安装完成是否为不同交付节点，场地改造是否另计。"
            ],
            [
              "人员培训",
              "培训对象、人数、时长、实操安排、教学设备、复训是否包含；如涉及证书，单列课程与发证条件。",
              "随设备演示与完整实操课程的内容、交付标准是否不同，是否有额外费用。"
            ],
            [
              "维护与售后",
              "日常检查由谁负责、服务期限、巡检内容与记录、故障报修方式、响应及恢复安排、保外收费。",
              "质保与维护服务的范围是否相同；远程平台、通信或订阅如有，是否单独收费。"
            ]
          ]
        },
        "bullets": [
          "另行对齐税费、运费、付款条件、报价有效期及不包含的项目。远程平台等选配服务是否需要，应按实际管理需求判断。"
        ]
      },
      {
        "heading": "二、电池与电极片，不能只问“能用几年”",
        "paragraphs": [
          "询价时请供应商提供具体型号的说明书，并解释包装上每个日期的含义。以飞利浦 HeartStart FRx 的2021年10月维护说明为例：电池的 Install Date 表示最迟安装日期，不等于到期日；电极片包装则标注到期日。[S2] 这个例子说明，不能把不同部件的日期标识当成同一种期限。",
          "采购时可要求确认交付批次的日期信息，以及到货时的剩余期限。更换条件按所购型号的说明书与设备提示核对，不把某一型号的安排推广到所有 AED。"
        ],
        "bullets": [
          "核对首批耗材与备用耗材分别有几套，是否适配所购设备。",
          "把自然到期更换与实际使用后的补充，分别写进费用清单。",
          "要求写明耗材供货与补充安排；“长期免维护”等概括性承诺应落实为具体范围与例外。"
        ]
      },
      {
        "heading": "三、比较报价时，用同一份交付清单",
        "paragraphs": [
          "假设甲方案包含主机和首批耗材，乙方案还包含安装、一次培训与约定期限的维护。此时先把甲方案缺少的项目补齐，再比较费用；不能直接把两份总价当成相同方案。",
          "可以请各家按你选定的同一期间列出费用，例如三年预算。这个期间只是内部比较口径，不代表设备寿命或统一耗材更换周期。无法确定的实际使用次数与后续价格，单独标为假设或待报价，避免把估算写成承诺。"
        ],
        "bullets": [
          "第一步：对齐型号、台数和附件数量。",
          "第二步：对齐安装、培训、维护的交付内容与期限。",
          "第三步：核对一次性费用、后续费用和未包含项目。",
          "第四步：明确验收材料、责任人及问题联系渠道。"
        ]
      },
      {
        "heading": "四、可直接复制的 AED 询价清单",
        "paragraphs": [
          "我们计划在【城市／单位类型】配置 AED，用于【办公楼／学校／场馆／物业等场景】，拟配置【数量或待评估】，场地情况为【室内外、楼层与开放时间】，计划于【期望时间】完成，预算范围【如有】。",
          "请按以下项目分别报价，标注已包含、另行收费或不适用，并提供清单之外的收费项目："
        ],
        "bullets": [
          "主机完整型号、台数、首批电池与电极片的型号和数量。",
          "交付批次的日期信息、后续电池与电极片单价及供货安排。",
          "存放设施、导向标识、安装、运输与现场验收内容。",
          "培训对象和人数、时长、实操与设备安排；如有证书，列明课程、发证条件及费用。",
          "维护期限、检查责任、记录方式、故障响应、质保与保外收费范围。",
          "税费、报价有效期、付款条件，以及明确不包含的项目。"
        ]
      },
      {
        "heading": "五、把设备配置与人员准备一起确认",
        "paragraphs": [
          "如果你正在整理单位的 AED 配置需求，可以通过都会急救联系页留言，注明“AED配置咨询”，并附城市、使用场景、拟配置数量及已有报价中不清楚的项目。具体供货、安装、培训与维护能否提供，以及费用和交付范围，以沟通后书面确认为准。",
          "如同时需要为员工安排 CPR/AED 实操培训，可查看企业培训页面；个人希望学习急救技能，可查看城市课程安排。设备采购和课程报名分别确认，避免把不同服务的费用和条件混在一起。"
        ],
        "links": [
          {
            "label": "留言咨询 AED 配置需求",
            "href": "/contact#inquiry"
          },
          {
            "label": "企业团体急救培训",
            "href": "/enterprise-training"
          },
          {
            "label": "个人报名：查看城市课程",
            "href": "/cities"
          },
          {
            "label": "延伸阅读：买 AED 前的九个问题",
            "href": "/blog/before-buying-aed"
          },
          {
            "label": "延伸阅读：配置后的培训与日常管理",
            "href": "/blog/why-aed-still-need-training"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "AED到底多少钱一台？",
        "a": "需要先确定型号、配置数量和服务范围。本文提供报价核对方法，不给出未经当前供应商确认的统一价格区间。拿到同口径书面报价后，再比较首次投入与选定期间的后续费用。"
      },
      {
        "q": "买AED附送的培训，是否包含急救证书？",
        "a": "不能仅凭“赠送培训”推定包含证书。应核对培训时长、实操与考核安排、课程名称、发证条件及费用，并取得书面说明。"
      },
      {
        "q": "设备还没使用过，也需要安排耗材检查吗？",
        "a": "应按所购型号说明书核对日期标识、状态与更换要求。飞利浦 FRx 的维护说明分别列出电池与电极片的日期管理事项；其他型号应查对应资料，不能照搬其期限。[S2]"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "title": "国家卫生健康委办公厅关于印发公共场所自动体外除颤器配置指南（试行）的通知",
        "publisher": "国家卫生健康委员会",
        "url": "https://www.nhc.gov.cn/yzygj/c100068/202112/2d793a4c48424f86a5255f54d1518597.shtml",
        "date": "2021-12-28",
        "note": "官网标注的页面发布日期。本文引用通知中关于培训、运行与维护管理的表述，不将其表述为新发布政策。"
      },
      {
        "id": "S2",
        "title": "HeartStart FRx Maintenance",
        "publisher": "Philips",
        "url": "https://www.documents.philips.com/assets/20211021/61a991a5310b46399feeadc800e9d0d3.pdf",
        "date": null,
        "note": "文档页脚版本为2021年10月。仅用于说明该型号的耗材日期标识，不作为品牌推荐或其他型号的维护标准。"
      }
    ],
    "sourcesVerifiedAt": "2026-11-09",
    "updatedAt": "2026-11-09",
    "sourceNote": "资料用于解释配置与比价问题；具体型号的配置和维护以其对应说明书为准。"
  },
  {
    slug: "aed-why-important",
    title: "AED为什么重要？",
    excerpt:
      "了解 AED 的基础作用，以及它在心脏骤停现场为什么常常决定抢救成功率。",
    description:
      "了解什么是 AED、AED 在心脏骤停中的作用，以及为什么公共场所需要 AED 设备与使用培训。",
    publishedAt: "2026-03-09",
    sections: [
      {
        heading: "什么是 AED",
        paragraphs: [
          "AED 是自动体外除颤仪（Automated External Defibrillator）的简称，用于在心脏骤停时识别可除颤心律并提示操作者进行电击除颤。它是为非专业人员也可在语音提示下使用而设计的设备。",
        ],
      },
      {
        heading: "AED 在心脏骤停中的作用",
        paragraphs: [
          "心脏骤停后，部分患者会出现可除颤心律。此时如果能尽早实施除颤，并配合 CPR 心肺复苏，可显著提高恢复自主循环的机会。",
          "AED 的价值不只是“放电”，更重要的是让现场急救流程更标准：快速判断、持续按压、及时除颤、等待专业救援接手。",
        ],
      },
      {
        heading: "为什么公共场所需要 AED",
        paragraphs: [
          "很多心脏骤停发生在医院外，例如办公区、商场、地铁、学校和体育场馆。公共场所配置 AED，能让旁观者在专业急救人员到达前完成关键处置。",
        ],
        bullets: [
          "缩短从发病到除颤的时间",
          "提升现场急救可执行性",
          "增强场所整体安全保障能力",
        ],
      },
      {
        heading: "学习 AED 使用的重要性",
        paragraphs: [
          "设备到位只是第一步，真正决定效果的是“现场是否有人会用”。通过系统急救培训学习 AED 使用流程，能够减少紧张和误操作，在关键时刻更快行动。",
          "如果希望更系统地掌握 AED 与 CPR 操作，可通过急救培训课程进行实操学习与指导。",
        ],
      },
    ],
  },
  {
    slug: "golden-four-minutes",
    title: "猝死黄金4分钟是什么意思？",
    excerpt:
      "黄金 4 分钟不是口号，而是心脏骤停现场争取生存机会的关键时间窗口。",
    description:
      "解释什么是心脏骤停和黄金 4 分钟，为什么 CPR 与 AED 在这个时间窗口内非常关键。",
    publishedAt: "2026-03-09",
    sections: [
      {
        heading: "什么是心脏骤停",
        paragraphs: [
          "心脏骤停是心脏突然停止有效泵血，患者会迅速失去意识、呼吸异常或停止。它与“心梗”并不完全相同，但都属于需要紧急处理的严重情况。",
        ],
      },
      {
        heading: "为什么黄金 4 分钟重要",
        paragraphs: [
          "脑组织对缺氧非常敏感。心脏骤停后如果长时间没有有效循环，神经系统损伤风险会明显上升。黄金 4 分钟强调的是：越早开始现场急救，越可能改善结局。",
        ],
      },
      {
        heading: "CPR 与 AED 的作用",
        paragraphs: [
          "CPR 可以在短时间内维持基础循环，帮助心脑获得有限血流；AED 则用于识别并处理可除颤心律。两者配合，是院外心脏骤停处理中最关键的组合。",
        ],
      },
      {
        heading: "为什么普通人也需要学习急救",
        paragraphs: [
          "很多突发事件发生在家庭、工作和公共场所，第一现场往往不是医护人员。普通人掌握急救技能，不是替代医疗，而是在专业救援前争取时间和机会。",
        ],
      },
    ],
  },
  {
    "slug": "how-to-do-cpr",
    "title": "CPR心肺复苏怎么做？",
    "seoTitle": "CPR心肺复苏怎么做？公众呼救、按压与AED要点｜都会急救",
    "excerpt": "遇到疑似心脏骤停，不要因为未受训而等待。说明成人及青少年场景下的识别、呼救、胸外按压和AED协作，以及实操学习的必要性。",
    "description": "结合AHA 2026年10月16日公众CPR提醒和国家卫健委科普，说明公众遇到疑似心脏骤停时的行动方向、单纯胸外按压的适用边界与培训建议。",
    "publishedAt": "2026-03-09",
    "updatedAt": "2026-10-19",
    "topics": [
      "CPR",
      "心肺复苏",
      "公众急救",
      "AED",
      "急救培训"
    ],
    "relatedSlugs": [
      "why-first-aid-hands-on-practice-matters",
      "why-aed-still-need-training",
      "outdoor-first-aid-preparation-before-hiking"
    ],
    "lead": [
      "这篇文章面向日常生活中的公众急救准备，重点说明遇到疑似心脏骤停时如何及时求助和行动。它不能覆盖所有年龄、病因和现场情况；真实紧急情况应立即呼救，并遵循急救调度员和AED提示。"
    ],
    "sections": [
      {
        "heading": "CPR 的基本概念",
        "paragraphs": [
          "CPR（心肺复苏）通过胸外按压，并在相应情形下结合人工呼吸，为心脏骤停患者维持血流和氧供，争取专业救援到达前的时间。它不适用于所有晕倒或身体不适的情况，需要结合反应与呼吸进行识别。"
        ]
      },
      {
        "heading": "没有受过培训，也不要等持证人员到场",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "AHA在2026年10月16日世界重启心脏日的公开提醒中强调，旁观者不应把CPR完全留给医疗专业人员。针对突然倒地、没有正常呼吸的青少年或成人，AHA鼓励及时呼救并开始胸外按压。是否持有培训证书，不应成为延迟求助和行动的理由。",
            "links": [
              {
                "text": "AHA 10月16日原文",
                "url": "https://newsroom.heart.org/news/4-ways-to-take-action-on-world-restart-a-heart-day"
              }
            ]
          }
        ]
      },
      {
        "heading": "成人及青少年场景下，先识别、呼救并行动",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "国家卫健委2026年1月13日新闻发布会面向公众介绍：先确认现场安全，判断是否有反应和正常呼吸；若无反应、没有正常呼吸或仅有濒死样喘息，应立即呼救、开展心肺复苏并尽快获取AED。在中国大陆，可拨打120，请周围的人协助取AED、接应救护人员，并按调度员指导行动。",
            "links": [
              {
                "text": "国家卫健委新闻发布会实录",
                "url": "https://www.nhc.gov.cn/xcs/c100122/202601/b805b5cc607941f1a4445a8b297bf4e9.shtml"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "对于符合上述情况的青少年或成人，未受训的旁观者可按急救调度员指导，在胸部中央持续用力、快速按压。AED到达后，打开设备并按语音提示操作；分析心律与电击时不要接触患者，之后按设备及调度指导继续施救。"
          }
        ]
      },
      {
        "heading": "单纯胸外按压不适合概括所有情况",
        "paragraphs": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "AHA的对照资料将公众单纯胸外按压提示主要用于青少年和成人；儿童、婴儿、溺水等情形需要特别重视呼吸支持。不要将“只按压”的简化提示直接套用到所有年龄与病因。应及时呼救，按照急救调度员指导和受训流程处理。",
            "links": [
              {
                "text": "AHA：单纯胸外按压与含人工呼吸的CPR",
                "url": "https://www.heart.org/-/media/CPR-Files/Courses-and-Kits/Hands-Only-CPR/2021HOCPR-documents/DS17758_CPRWeek_HOCPRvsCPR_02kk.pdf"
              }
            ]
          }
        ]
      },
      {
        "heading": "平时如何通过实操做好准备",
        "paragraphs": [
          "按压深度、频率、胸廓回弹以及减少中断，都需要在模拟人上练习并获得反馈。平时训练有助于改进动作和协作；遇到真实紧急情况时，不要因尚未参加课程而一直等待。",
          "个人学员可以关注识别、呼救、按压和AED操作；企业、学校与活动团队还可以练习谁联系120、谁取设备、谁接应、如何轮换与交接。课程内容和证书要求应在报名前确认。"
        ],
        "links": [
          {
            "label": "为什么急救培训必须重视实操",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "查看个人课程",
            "href": "/programs"
          },
          {
            "label": "了解企业团体培训",
            "href": "/enterprise-training"
          },
          {
            "label": "查看培训城市",
            "href": "/cities"
          }
        ]
      }
    ]
  },
  {
    "slug": "why-companies-need-first-aid-training",
    "title": "企业为什么需要急救培训？",
    "seoTitle": "企业为什么需要急救培训？场所与班次覆盖清单｜都会急救",
    "excerpt": "企业安排急救培训，除了关注有多少人完成课程，还应核对不同场所和班次是否有人能够响应。本文提供一张覆盖清单，帮助组织者把课堂学习接到日常应急准备中。",
    "description": "企业急救培训如何安排参训人员？从场所、班次、候补人员和现场分工出发，提供覆盖清单与培训后复查建议，帮助HR、行政和EHS组织员工CPR与AED培训。",
    "publishedAt": "2026-03-09",
    "author": "黄老师",
    "authorType": "Person",
    "brand": "都会急救",
    "organization": "天津一道技术服务有限公司",
    "topics": [
      "企业急救培训",
      "员工CPR培训",
      "AED培训",
      "班次覆盖",
      "应急准备"
    ],
    "relatedSlugs": [
      "why-first-aid-hands-on-practice-matters",
      "why-aed-still-need-training",
      "experienced-aha-instructor-teaching-quality"
    ],
    "lead": [
      "企业需要急救培训，是为了让员工在突发情况发生时有能力行动，并与专业救援衔接。对组织者来说，完成一批人的课程之后，还要回答一个具体问题：事情发生的那个地点、那个班次，是否有人能够响应？",
      "这篇文章面向负责培训的HR、行政、EHS和现场管理人员。可以先按“场所—时段”整理覆盖清单，再据此讨论参训名单、候补安排和现场分工。"
    ],
    "sections": [
      {
        "heading": "一、把培训成果放回实际工作场景",
        "paragraphs": [
          "一名员工完成课程，说明他参加了相应学习；一个场所有没有应急准备，还取决于人员是否在岗、如何呼叫支援、设备能否取到，以及救援人员怎样进入现场。个人技能与单位的现场安排需要衔接起来。",
          "AHA的心脏骤停应急响应计划清单，把响应团队、AED管理、持续培训、演练与计划复查放在同一套准备框架中。[S1] 对企业组织者而言，一个实用的启发是：在预约培训时，就同时考虑这些现场环节。",
          "下文的覆盖表是我们依据这一思路整理的组织建议，并非AHA规定的人员配置表，也不代替单位适用的安全管理要求。"
        ]
      },
      {
        "heading": "二、先看场所和班次，再决定谁来参加",
        "paragraphs": [
          "假设一家企业安排了多名办公室员工培训，但这些人都只上白班，夜间仓库与周末值守仍可能没有相应人员在场。这个假设说明：单看总参训人数，容易漏掉真正需要覆盖的时段。",
          "建议把日常办公、生产或仓储区域、对外服务场所分别列出，再按实际工作时段检查。不同楼层、园区、班次是否可以互相支援，也应结合距离、门禁和实际值守安排核实，不能仅凭“同一家公司”就视为已覆盖。"
        ],
        "bullets": [
          "按场所和班次列出在岗人员，考虑夜间、周末和临时活动等实际存在的时段。",
          "核对谁已完成适合岗位需求的培训、需要复练什么；签到人数不能替代技能完成情况。",
          "为请假、轮休、出差和离职等变化安排候补，避免某个时段只依赖一名经常不在场的人。",
          "让保安、前台、物业或现场负责人了解呼叫、定位和接应分工；需要承担操作任务的人应接受对应训练。"
        ]
      },
      {
        "heading": "三、用一张覆盖表找出缺口",
        "paragraphs": [
          "可以由各场所负责人按下表逐项核对。填写时使用本单位实际名单和时段，在内部保存必要信息；对外咨询培训时，先提供汇总信息即可。以下为填写指引，不代表真实客户案例或统一配置标准。"
        ],
        "table": {
          "headers": [
            "核对范围",
            "人员与候补",
            "现场衔接",
            "需要补齐的内容"
          ],
          "mobileCards": true,
          "rows": [
            [
              "办公室／日间",
              "列出实际在岗的已培训人员，核对外出与请假时的候补。",
              "确认楼层、入口、内部呼叫及引导救援人员的分工。",
              "补充尚未覆盖的楼层或时段，复查人员是否能到场。"
            ],
            [
              "生产或仓储区域／轮班",
              "分别列出各班次人员，核对交接班、夜间与周末。",
              "核对现场风险、出入权限与可用设备；不把无关区域的人员默认计入。",
              "优先处理无人覆盖、候补不明确或进入受限的环节。"
            ],
            [
              "前台或对外服务区域／营业时段",
              "核对轮休、节假日及高峰时段的实际值守安排。",
              "明确如何报告具体位置、通知支援、引导专业救援。",
              "补齐跨单位或物业协作中的联系人与职责。"
            ],
            [
              "临时活动／活动时段",
              "按活动地点与当日名单重新核对，不直接复制日常名单。",
              "结合场地确认联络、入口与设备安排。",
              "记录与日常场景不同的缺口，交由活动负责人确认。"
            ]
          ]
        },
        "afterTableParagraphs": [
          "如果尚未配置AED，或借用其他单位设备的安排未确认，应如实记录，不能把地图上的设备位置直接算作本场所随时可用。设备的取用、维护与人员培训，需要分别落实。"
        ],
        "links": [
          {
            "label": "延伸阅读：为什么配置AED后仍然需要培训",
            "href": "/blog/why-aed-still-need-training"
          }
        ]
      },
      {
        "heading": "四、把岗位需要带进课堂，把练习留给每个人",
        "paragraphs": [
          "中国红十字基金会2026年9月29日发布的一则企业培训报道，介绍了9月21日面向物业服务岗位开展的培训：课程结合岗位场景，安排全员实操与个别纠错。[S2] 这是外部公开项目，不能作为都会急救的客户或交付记录。",
          "准备自己的培训时，可以先向培训方说明参训岗位、工作环境和既有设备，再确认课程范围。每位员工的操作练习、反馈和所需考核应得到落实；详细的设备与教学安排，可以结合具体班次书面确认。",
          "岗位讨论也要与所选课程的教学要求衔接。若安排AHA课程，场景补充不应随意改动课程要求或挤占规定的练习与考核。单位内部的门禁、接应和人员分工，可另行安排现场熟悉与演练。"
        ],
        "links": [
          {
            "label": "了解如何核对每位学员的实操与教学交付",
            "href": "/blog/why-first-aid-hands-on-practice-matters"
          },
          {
            "label": "阅读导师手册、练习与教学质量的讨论",
            "href": "/blog/experienced-aha-instructor-teaching-quality"
          }
        ]
      },
      {
        "heading": "五、培训后，让覆盖表继续有效",
        "paragraphs": [
          "培训结束后，建议由单位指定负责人维护名单与现场安排。先核对实际完成课程的人，再把他们放回各场所、各班次的覆盖表。未完成的项目与后续补练，应据实记录，不用一张集体合影代替。",
          "员工调岗、班次变化、场地搬迁、设备位置或取用条件改变时，都应重新检查原来的安排是否仍可执行。结合单位情况开展现场演练，观察位置是否说得清、分工是否衔接、入口和设备是否可达，并为发现的问题明确负责人。",
          "复查日期、待办事项和完成结果应留有记录。课程或证书的有效状态、个人技能是否需要复练、现场计划是否需要调整，是相关但不同的事项，宜分别管理。"
        ]
      },
      {
        "heading": "六、咨询企业培训前，先整理这几项信息",
        "paragraphs": [
          "可将下面这段需求说明补充后带给培训方：",
          "我们计划在【城市／场所】组织员工急救培训，涉及【岗位】和【班次】，预计【人数】；目前【已培训情况／待补缺口】，现场【AED及取用情况】。希望安排在【意向日期与时段】，授课语言为【语言】，目标是【员工技能培训／具体课程完成要求】。请结合这些信息说明课程范围与安排。",
          "向都会急救咨询时，可先提供上述需求。具体课程、师资设备、时段、费用及包含项目，以本次确认的方案为准；覆盖表帮助梳理需求，不代表已完成场所安全评估。"
        ],
        "links": [
          {
            "label": "咨询企业急救培训安排",
            "href": "/enterprise-training#enterprise-contact"
          },
          {
            "label": "查看企业培训的方案确认流程",
            "href": "/enterprise-training#team-planning"
          }
        ]
      },
      {
        "heading": "常见问题",
        "paragraphs": []
      }
    ],
    "faqItems": [
      {
        "q": "企业急救培训应该安排多少人？",
        "a": "不宜只按企业总人数套用一个比例。先核对不同场所、班次、岗位风险及请假轮休时的候补，再结合单位适用要求和培训方案确定。本文不提供通用最低人数或持证比例。"
      },
      {
        "q": "已经有员工持证，还需要做什么？",
        "a": "核对这些员工是否覆盖实际工作时段，课程内容是否适合任务，以及技能和课程完成记录是否需要复查。同时明确现场呼叫、设备取用和接应分工。持有证书本身不能证明所有场所和班次都已有响应安排。"
      },
      {
        "q": "可以只安排安全员或管理人员参加吗？",
        "a": "应根据实际在岗情况与职责决定。如果这些人员在某些班次或地点不能到场，就需要讨论其他岗位人员及候补的培训安排。承担操作任务与只负责联络接应的人，其培训需求也应分别确认。"
      }
    ],
    "sources": [
      {
        "id": "S1",
        "title": "Cardiac Emergency Response Plan Checklist",
        "publisher": "American Heart Association",
        "url": "https://cpr.heart.org/en/-/media/CPR-Files/Training-Programs/2025-CERP/CERP-Checklist042025.pdf",
        "date": "2025-04",
        "note": "文件页脚标注更新于2025年4月，未标注具体日期。用于参考计划、团队、设备、培训与演练的组织框架；不据此推定中国企业法定义务、人员比例或本地课程安排。"
      },
      {
        "id": "S2",
        "title": "守护社区居民健康安全 红十字应急救护培训进企业",
        "publisher": "中国红十字基金会",
        "url": "https://www.crcf.org.cn/web/article.thtml?cid=20304&classFlag=rdjs_xinwenzhongxin&pid=3484",
        "date": "2026-09-29",
        "note": "页面发布日期为2026年9月29日，文中活动日期为9月21日。仅作为岗位场景与实操安排的外部公开例子，不是都会急救客户案例，也不证明本站资质。"
      }
    ],
    "sourcesVerifiedAt": "2026-11-23",
    "sourceNote": "本文侧重企业组织培训与现场准备。覆盖表为编辑整理的建议，实际安排需结合单位情况确认；具体急救操作请通过规范课程学习。",
    "updatedAt": "2026-11-23"
  },
  {
    slug: "benefits-of-first-aid-training",
    title: "学习急救证书有什么用？",
    excerpt:
      "急救证书的价值不仅在于“证明学过”，更在于建立可执行的急救能力。",
    description:
      "说明学习急救技能和获得急救证书在个人成长、岗位要求和企业培训中的实际价值。",
    publishedAt: "2026-03-09",
    sections: [
      {
        heading: "学习急救技能的意义",
        paragraphs: [
          "急救技能的核心价值在于“关键时刻能行动”。系统学习后，学员通常能更快判断现场情况并按流程开展基础处置。",
        ],
      },
      {
        heading: "急救证书的应用场景",
        paragraphs: [
          "在部分岗位和机构场景中，急救培训记录或证书可作为能力证明，也有助于个人在应聘、晋升或岗位分工中展示专业准备度。",
        ],
      },
      {
        heading: "为什么很多企业要求急救培训",
        paragraphs: [
          "越来越多企业把急救能力纳入安全培训体系。对企业来说，这不仅是合规和风险管理需求，也关系到员工和客户的现场安全保障。",
        ],
      },
      {
        heading: "如何参加急救课程",
        paragraphs: [
          "可以先查看开课城市与课程体系，再根据时间安排选择合适班次。个人报名通常以城市排期为主，企业需求可走定制培训路径。",
        ],
      },
    ],
  },
];

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
