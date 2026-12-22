/* Dongguan Qilin Dance Transmission Lineage Map — prototype data (v0.1)
 * Public, source-coded prototype based on the author's fieldwork and thesis (2025–2026).
 * Relationship scope is deliberately limited to documented base affiliations, training models,
 * school-training links, and the Qilin-head craft. This is not a complete genealogical tree.
 */
window.LINEAGE_DATA = {
  meta: {
    title: "Dongguan Qilin Dance Transmission Lineage Map",
    subtitle: "A source-coded prototype of inheritance bases, core inheritors, training models, and school transmission links",
    version: "0.1",
    updated: "2026-12-23",
    scopeNote: "The graph distinguishes documented affiliations from inferred relationships. It currently focuses on three representative bases in Zhangmutou, Qingxi and Tangxia. It is a prototype, not a complete family tree or a definitive register of all inheritors."
  },
  categories: [
    { name: "Inheritance base", color: "#B65036" },
    { name: "Core inheritor", color: "#1F6F63" },
    { name: "Training model", color: "#7563A8" },
    { name: "School transmission", color: "#C28A2C" },
    { name: "Craft practice", color: "#8A5A3C" },
    { name: "Next generation", color: "#607784" }
  ],
  nodes: [
    {
      id: "base_liuwu", categoryName: "Inheritance base", displayName: "Liuwu Village\nQilin Base", name: "Liuwu Village Qilin Base", zh: "樟木头刘屋村麒麟传承基地", base: "Zhangmutou", role: "Community inheritance base", size: 54,
      description: "Community-based Qilin dance base in Liuwu Village, Zhangmutou. The documented training model is weekly classes combined with senior-to-junior mentoring.", evidence: "Thesis Table 1.1; sections 1.2–1.3 (fieldwork, 2025–2026)"
    },
    {
      id: "base_qingxi", categoryName: "Inheritance base", displayName: "Qingxi Qilin\nCultural Center", name: "Qingxi Qilin Cultural Center", zh: "清溪麒麟文化馆", base: "Qingxi", role: "Public cultural center and inheritance base", size: 54,
      description: "A public cultural center and inheritance base in Qingxi. Qilin dance is integrated into school special-curriculum teaching, with a town-village-school network.", evidence: "Thesis Table 1.1; sections 1.2–1.3 (fieldwork, 2025–2026)"
    },
    {
      id: "base_tangxia", categoryName: "Inheritance base", displayName: "Shitanpu Qilin Base\nTangxia", name: "Shitanpu Qilin Base, Tangxia", zh: "塘厦石潭埔麒麟舞传承基地", base: "Tangxia", role: "Community inheritance base", size: 54,
      description: "Community base in Shitanpu, Tangxia. Its documented model uses a head-coach and coach structure with layered teaching across ability levels.", evidence: "Thesis Table 1.1; sections 1.2–1.3 (fieldwork, 2025–2026)"
    },
    {
      id: "liuweituan", categoryName: "Core inheritor", displayName: "Liu Weituan\n刘伟团", name: "Liu Weituan", zh: "刘伟团", base: "Zhangmutou", role: "Core inheritor; provincial inheritor / trainer", size: 38,
      description: "Identified as a core inheritor at Liuwu Village. The thesis records that he began teaching students in Liuwu in 1988 and later trained primary-school teachers through the 1+1+1 programme.", evidence: "Thesis Table 1.1; section 1.3.1"
    },
    {
      id: "liujinxing", categoryName: "Core inheritor", displayName: "Liu Jinxing\n刘金星", name: "Liu Jinxing", zh: "刘金星", base: "Zhangmutou", role: "Core inheritor; Qilin-head craft practitioner", size: 36,
      description: "Listed as a core inheritor at Liuwu Village in the thesis. A field-research source on Zhangmutou Qilin craft also profiles him as a maker of 'blinking-eye' Qilin heads.", evidence: "Thesis Table 1.1; field-research source on Zhangmutou Qilin-head craft"
    },
    {
      id: "huangsuming", categoryName: "Core inheritor", displayName: "Huang Suming\n黄素明", name: "Huang Suming", zh: "黄素明", base: "Qingxi", role: "Core inheritor", size: 34,
      description: "Identified as one of the core inheritors at the Qingxi base in the thesis.", evidence: "Thesis Table 1.1"
    },
    {
      id: "huangzhicheng", categoryName: "Core inheritor", displayName: "Huang Zhicheng\n黄志成", name: "Huang Zhicheng", zh: "黄志成", base: "Qingxi", role: "Core inheritor", size: 34,
      description: "Identified as one of the core inheritors at the Qingxi base in the thesis.", evidence: "Thesis Table 1.1"
    },
    {
      id: "huanghelin", categoryName: "Core inheritor", displayName: "Huang Helin\n黄鹤林", name: "Huang Helin", zh: "黄鹤林", base: "Qingxi", role: "Core inheritor; provincial inheritor / trainer", size: 38,
      description: "Identified as a core inheritor at Qingxi. The thesis records that he trained teachers at Zhongde Technical School through the 1+1+1 programme.", evidence: "Thesis Table 1.1; section 1.3.1"
    },
    {
      id: "huanghanguang", categoryName: "Core inheritor", displayName: "Huang Hanguang\n黄汉光", name: "Huang Hanguang", zh: "黄汉光", base: "Tangxia", role: "Core inheritor; head coach", size: 38,
      description: "Identified as a core inheritor at Tangxia and as the base's head coach. The thesis notes his work adapting Qilin choreography and music for contemporary performance.", evidence: "Thesis Table 1.1; section 1.3.1"
    },
    {
      id: "huangqiuming", categoryName: "Core inheritor", displayName: "Huang Qiuming\n黄秋明", name: "Huang Qiuming", zh: "黄秋明", base: "Tangxia", role: "Core inheritor", size: 34,
      description: "Identified as one of the core inheritors at the Tangxia base in the thesis.", evidence: "Thesis Table 1.1"
    },
    {
      id: "mode_liuwu", categoryName: "Training model", displayName: "Weekly classes +\nsenior–junior mentoring", name: "Weekly classes + senior–junior mentoring", zh: "周课 + 以老带新", base: "Zhangmutou", role: "Transmission model", size: 40,
      description: "Training at Liuwu is described as regular weekly classes combined with mentoring from senior practitioners to younger learners.", evidence: "Thesis Table 1.1"
    },
    {
      id: "mode_qingxi", categoryName: "Training model", displayName: "School special-curriculum\nintegration", name: "School special-curriculum integration", zh: "纳入学校特长课程", base: "Qingxi", role: "Transmission model", size: 40,
      description: "Qingxi's model integrates Qilin dance into school special-curriculum teaching across a town-village-school network.", evidence: "Thesis Table 1.1"
    },
    {
      id: "mode_tangxia", categoryName: "Training model", displayName: "Head coach–coach\nlayered teaching", name: "Head coach–coach layered teaching", zh: "总教头—教练分层教学", base: "Tangxia", role: "Transmission model", size: 40,
      description: "Tangxia uses a head-coach and coach structure with layered teaching for basic skills, performance training, and competition preparation.", evidence: "Thesis Table 1.1"
    },
    {
      id: "school_primary", categoryName: "School transmission", displayName: "Zhangmutou Experimental\nPrimary School teachers", name: "Zhangmutou Experimental Primary School teachers", zh: "樟木头实验小学教师", base: "Zhangmutou", role: "1+1+1 teacher-training link", size: 34,
      description: "The thesis records Liu Weituan as the trainer of teachers at Zhangmutou Experimental Primary School under the 1+1+1 programme.", evidence: "Thesis section 1.3.1"
    },
    {
      id: "school_zhongde", categoryName: "School transmission", displayName: "Zhongde Technical\nSchool teachers", name: "Zhongde Technical School teachers", zh: "中德技工学校教师", base: "Qingxi", role: "1+1+1 teacher-training link", size: 34,
      description: "The thesis records Huang Helin as the trainer of teachers at Zhongde Technical School under the 1+1+1 programme.", evidence: "Thesis section 1.3.1"
    },
    {
      id: "craft_qilin", categoryName: "Craft practice", displayName: "Qilin-head making\nblinking-eye mechanism", name: "Qilin-head making and blinking-eye mechanism", zh: "麒麟头制作与眨眼机制", base: "Zhangmutou", role: "Craft practice", size: 34,
      description: "A craft practice associated with Zhangmutou Qilin-head making. Source material highlights bamboo framing, paper and gauze covering, painting, and an internal mechanism for opening and closing the Qilin's eyes.", evidence: "Field-research source on Zhangmutou Qilin-head craft"
    },
    {
      id: "nextgen", categoryName: "Next generation", displayName: "Young-generation\npractitioners and students", name: "Young-generation practitioners and students", zh: "青年传承人与学生", base: "All three bases", role: "Next generation", size: 42,
      description: "A collective node representing younger learners and school students reached through the three documented training models. Individual learner names are not included in this prototype.", evidence: "Thesis sections 1.2–1.3"
    }
  ],
  links: [
    { source: "liuweituan", target: "base_liuwu", relation: "core inheritor", kind: "affiliation" },
    { source: "liujinxing", target: "base_liuwu", relation: "core inheritor / craft", kind: "affiliation" },
    { source: "huangsuming", target: "base_qingxi", relation: "core inheritor", kind: "affiliation" },
    { source: "huangzhicheng", target: "base_qingxi", relation: "core inheritor", kind: "affiliation" },
    { source: "huanghelin", target: "base_qingxi", relation: "core inheritor / trainer", kind: "affiliation" },
    { source: "huanghanguang", target: "base_tangxia", relation: "core inheritor / head coach", kind: "affiliation" },
    { source: "huangqiuming", target: "base_tangxia", relation: "core inheritor", kind: "affiliation" },
    { source: "base_liuwu", target: "mode_liuwu", relation: "uses training model", kind: "model" },
    { source: "base_qingxi", target: "mode_qingxi", relation: "uses training model", kind: "model" },
    { source: "base_tangxia", target: "mode_tangxia", relation: "uses training model", kind: "model" },
    { source: "mode_liuwu", target: "nextgen", relation: "transmits to", kind: "training" },
    { source: "mode_qingxi", target: "nextgen", relation: "transmits to", kind: "training" },
    { source: "mode_tangxia", target: "nextgen", relation: "transmits to", kind: "training" },
    { source: "liuweituan", target: "school_primary", relation: "1+1+1 teacher training", kind: "school" },
    { source: "huanghelin", target: "school_zhongde", relation: "1+1+1 teacher training", kind: "school" },
    { source: "school_primary", target: "nextgen", relation: "returns to classroom", kind: "school" },
    { source: "school_zhongde", target: "nextgen", relation: "returns to classroom", kind: "school" },
    { source: "liujinxing", target: "craft_qilin", relation: "practises", kind: "craft" }
  ],
  timeline: [
    { year: "1988", text: "Liu Weituan begins teaching students in Liuwu Village, Zhangmutou." },
    { year: "2002", text: "Shitanpu Qilin team in Tangxia is re-established with community and enterprise support." },
    { year: "2011", text: "Zhangmutou Qilin Dance is recognised as national intangible cultural heritage." },
    { year: "2012", text: "The Liuwu Village Qilin inheritance base is unveiled." },
    { year: "2017", text: "Qingxi Qilin Cultural Center is completed and opened." },
    { year: "2024", text: "The 1+1+1 programme covers 36 schools; Qingxi records 254 school-training sessions." },
    { year: "2025", text: "Zhangmutou's digital and industry-education work has incubated 9 graduation projects and 2 provincial innovation projects." }
  ],
  sources: [
    { label: "Xu Jinxia (2026), undergraduate thesis on Qilin Dance inheritance bases in Dongguan", note: "Fieldwork, interviews and comparative analysis of Liuwu, Qingxi and Tangxia; Tables 1.1 and section 1.3.1." },
    { label: "Field-research materials on Zhangmutou Qilin-head craft", note: "Used for the craft node and Liu Jinxing's craft profile." },
    { label: "Publicly identifiable cultural-heritage roles", note: "Names are included only in their public heritage context; no private personal data is displayed." }
  ]
};
