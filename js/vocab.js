// ============================================================
// English Buddy - Brand Marketing Vocabulary Database
// 100 curated words for brand marketing professionals
// ============================================================

const VOCAB_DATA = [
  // ============ 品牌基础 (Brand Basics) ============
  { id:1, word:"brand", chinese:"品牌", pos:"n.", definition:"A name, design, or feature that identifies a company's product", examples:[
    "Our brand identity should reflect our core values.",
    "The client is looking to reposition their brand."
  ], category:"品牌基础", difficulty:1 },
  { id:2, word:"marketing", chinese:"市场营销", pos:"n.", definition:"The activities a company undertakes to promote and sell products", examples:[
    "Our marketing campaign reached over 2 million people.",
    "Digital marketing is essential for brand growth."
  ], category:"品牌基础", difficulty:1 },
  { id:3, word:"strategy", chinese:"策略", pos:"n.", definition:"A plan of action designed to achieve a long-term goal", examples:[
    "We need to develop a clear brand strategy first.",
    "The marketing strategy should focus on social media."
  ], category:"品牌基础", difficulty:1 },
  { id:4, word:"campaign", chinese:"营销活动", pos:"n.", definition:"A series of coordinated marketing efforts to achieve a specific goal", examples:[
    "Our Q3 campaign launched successfully last week.",
    "The integrated campaign includes both online and offline channels."
  ], category:"品牌基础", difficulty:1 },
  { id:5, word:"audience", chinese:"受众/目标人群", pos:"n.", definition:"The group of people you want to reach with your message", examples:[
    "Our target audience is young professionals aged 25-35.",
    "We need to understand what our audience really cares about."
  ], category:"品牌基础", difficulty:1 },

  // ============ 品牌定位 (Brand Positioning) ============
  { id:6, word:"positioning", chinese:"定位", pos:"n.", definition:"How a brand is perceived in the mind of the target audience", examples:[
    "Brand positioning is about owning a unique place in the market.",
    "Let's discuss the positioning statement for this product."
  ], category:"品牌定位", difficulty:1 },
  { id:7, word:"identity", chinese:"品牌识别", pos:"n.", definition:"The visible elements of a brand that identify and distinguish it", examples:[
    "Our visual identity needs a complete redesign.",
    "Brand identity goes beyond just a logo."
  ], category:"品牌定位", difficulty:1 },
  { id:8, word:"value", chinese:"价值", pos:"n.", definition:"The worth or importance of a brand to consumers", examples:[
    "We need to communicate the brand's core value clearly.",
    "What unique value does our service bring to clients?"
  ], category:"品牌定位", difficulty:1 },
  { id:9, word:"proposition", chinese:"主张/方案", pos:"n.", definition:"A statement that summarizes why a consumer should buy a product", examples:[
    "The unique selling proposition sets us apart from competitors.",
    "Let's refine our value proposition before the pitch."
  ], category:"品牌定位", difficulty:2 },
  { id:10, word:"differentiate", chinese:"区分/差异化", pos:"v.", definition:"To show how a brand is different from competitors", examples:[
    "How do we differentiate our brand in a crowded market?",
    "The creative approach should differentiate us from other agencies."
  ], category:"品牌定位", difficulty:2 },

  // ============ 创意策划 (Creative Planning) ============
  { id:11, word:"creative", chinese:"创意/创意性的", pos:"adj./n.", definition:"Original and imaginative ideas in advertising and design", examples:[
    "The creative direction for this campaign is bold and fresh.",
    "We need a creative solution that breaks through the noise."
  ], category:"创意策划", difficulty:1 },
  { id:12, word:"concept", chinese:"概念/构思", pos:"n.", definition:"An abstract idea or general notion behind a campaign", examples:[
    "The core concept is built around the theme of transformation.",
    "Let's brainstorm some initial concepts for the pitch."
  ], category:"创意策划", difficulty:1 },
  { id:13, word:"brief", chinese:"创意简报", pos:"n.", definition:"A document outlining the objectives and requirements of a project", examples:[
    "The client has sent us the creative brief.",
    "Please review the brief before our brainstorming session."
  ], category:"创意策划", difficulty:1 },
  { id:14, word:"message", chinese:"信息/核心信息", pos:"n.", definition:"The key idea or information that a campaign communicates", examples:[
    "What is the key message we want to convey?",
    "The brand message should be simple and memorable."
  ], category:"创意策划", difficulty:1 },
  { id:15, word:"storytelling", chinese:"讲故事/叙事", pos:"n.", definition:"Using narrative to connect a brand with its audience emotionally", examples:[
    "Great storytelling is at the heart of every successful brand.",
    "We use storytelling to make the brand more relatable."
  ], category:"创意策划", difficulty:2 },

  // ============ 商务会议 (Business Meetings) ============
  { id:16, word:"proposal", chinese:"提案/方案", pos:"n.", definition:"A formal suggestion or plan put forward for consideration", examples:[
    "We will present our proposal to the client on Friday.",
    "The proposal outlines three key phases of execution."
  ], category:"商务会议", difficulty:1 },
  { id:17, word:"presentation", chinese:"演示/汇报", pos:"n.", definition:"A formal talk to an audience, often with visual aids", examples:[
    "I'm preparing the presentation for the pitch meeting.",
    "Her presentation was clear, confident, and persuasive."
  ], category:"商务会议", difficulty:1 },
  { id:18, word:"feedback", chinese:"反馈", pos:"n.", definition:"Comments and opinions about a piece of work or idea", examples:[
    "We'd love to hear your feedback on the initial concepts.",
    "Client feedback was very positive about the creative direction."
  ], category:"商务会议", difficulty:1 },
  { id:19, word:"agenda", chinese:"议程", pos:"n.", definition:"A list of items to be discussed at a meeting", examples:[
    "Let me share the agenda for today's meeting.",
    "The first item on the agenda is the Q3 campaign review."
  ], category:"商务会议", difficulty:1 },
  { id:20, word:"kickoff", chinese:"启动会议", pos:"n.", definition:"The initial meeting to start a new project", examples:[
    "We have the project kickoff scheduled for Monday.",
    "During the kickoff, we'll align on goals and timeline."
  ], category:"商务会议", difficulty:1 },

  // ============ 进度与时间 (Timeline & Progress) ============
  { id:21, word:"deadline", chinese:"截止日期", pos:"n.", definition:"The latest time by which something should be completed", examples:[
    "The deadline for the first draft is next Wednesday.",
    "Can we meet the deadline with the current resources?"
  ], category:"进度与时间", difficulty:1 },
  { id:22, word:"milestone", chinese:"里程碑", pos:"n.", definition:"A significant stage or event in the development of a project", examples:[
    "Our next milestone is the concept approval.",
    "We've hit every milestone on schedule so far."
  ], category:"进度与时间", difficulty:1 },
  { id:23, word:"timeline", chinese:"时间线/进度表", pos:"n.", definition:"A schedule of when project tasks will be completed", examples:[
    "I'll put together a detailed timeline for the campaign.",
    "The timeline shows we can deliver by mid-December."
  ], category:"进度与时间", difficulty:1 },
  { id:24, word:"deliverable", chinese:"交付物", pos:"n.", definition:"A tangible product or result that must be provided to the client", examples:[
    "The key deliverables include a brand strategy document and visual assets.",
    "Please confirm the list of deliverables for phase one."
  ], category:"进度与时间", difficulty:2 },
  { id:25, word:"scope", chinese:"范围", pos:"n.", definition:"The extent of the area or subject matter that a project deals with", examples:[
    "Let's define the scope of work before we begin.",
    "Any work outside the scope will require an additional budget."
  ], category:"进度与时间", difficulty:2 },

  // ============ 预算与商务 (Budget & Business) ============
  { id:26, word:"budget", chinese:"预算", pos:"n.", definition:"An estimate of income and expenditure for a set period", examples:[
    "We need to work within the client's budget constraints.",
    "The proposed budget covers all marketing channels."
  ], category:"预算与商务", difficulty:1 },
  { id:27, word:"quote", chinese:"报价", pos:"n./v.", definition:"An estimated price for a job or service", examples:[
    "I'll send you a detailed quote by tomorrow.",
    "Our quote is based on the scope outlined in the brief."
  ], category:"预算与商务", difficulty:1 },
  { id:28, word:"contract", chinese:"合同", pos:"n.", definition:"A written agreement between parties, enforceable by law", examples:[
    "We'll prepare the contract once the terms are agreed.",
    "Please review the contract before signing."
  ], category:"预算与商务", difficulty:1 },
  { id:29, word:"negotiate", chinese:"谈判", pos:"v.", definition:"To discuss something formally in order to reach an agreement", examples:[
    "We may need to negotiate the terms of the contract.",
    "Let's negotiate a fair price that reflects the value we deliver."
  ], category:"预算与商务", difficulty:2 },
  { id:30, word:"approval", chinese:"批准/确认", pos:"n.", definition:"Official permission or agreement from a client", examples:[
    "We're waiting for client approval on the creative direction.",
    "Once we have approval, we'll move into production."
  ], category:"预算与商务", difficulty:1 },

  // ============ 表达观点 (Expressing Opinions) ============
  { id:31, word:"recommend", chinese:"推荐/建议", pos:"v.", definition:"To suggest something as being good or suitable", examples:[
    "I highly recommend a digital-first approach for this campaign.",
    "We recommend launching in phases rather than all at once."
  ], category:"表达观点", difficulty:1 },
  { id:32, word:"suggest", chinese:"建议/提议", pos:"v.", definition:"To put forward an idea or plan for consideration", examples:[
    "I'd suggest we focus on social media for this launch.",
    "What do you suggest we do about the budget issue?"
  ], category:"表达观点", difficulty:1 },
  { id:33, word:"propose", chinese:"提议/提出", pos:"v.", definition:"To put forward a formal plan or suggestion", examples:[
    "I propose we restructure the campaign timeline.",
    "The agency proposed an innovative solution to our problem."
  ], category:"表达观点", difficulty:2 },
  { id:34, word:"agree", chinese:"同意", pos:"v.", definition:"To have the same opinion about something", examples:[
    "I completely agree with your assessment of the market.",
    "Let's agree on the key priorities before moving forward."
  ], category:"表达观点", difficulty:1 },
  { id:35, word:"concern", chinese:"担忧/顾虑", pos:"n./v.", definition:"A feeling of worry about something", examples:[
    "My main concern is whether the timeline is realistic.",
    "The client expressed some concerns about the budget."
  ], category:"表达观点", difficulty:1 },

  // ============ 项目执行 (Project Execution) ============
  { id:36, word:"launch", chinese:"发布/启动", pos:"v./n.", definition:"To start or introduce a new product or campaign to the public", examples:[
    "We're planning to launch the campaign in early September.",
    "The product launch event was a huge success."
  ], category:"项目执行", difficulty:1 },
  { id:37, word:"execute", chinese:"执行", pos:"v.", definition:"To carry out or put a plan into effect", examples:[
    "Now we need to execute the strategy effectively.",
    "The team executed the campaign flawlessly."
  ], category:"项目执行", difficulty:2 },
  { id:38, word:"coordinate", chinese:"协调", pos:"v.", definition:"To organize different elements to work together effectively", examples:[
    "I'll coordinate with the design team on the visuals.",
    "We need to coordinate all channels for an integrated launch."
  ], category:"项目执行", difficulty:2 },
  { id:39, word:"implement", chinese:"实施/执行", pos:"v.", definition:"To put a plan or system into operation", examples:[
    "We'll implement the changes based on client feedback.",
    "The new brand guidelines have been implemented across all touchpoints."
  ], category:"项目执行", difficulty:2 },
  { id:40, word:"revise", chinese:"修改/修订", pos:"v.", definition:"To make changes to improve or correct something", examples:[
    "Could you revise the proposal based on our discussion?",
    "We'll revise the creative concepts and send them over."
  ], category:"项目执行", difficulty:1 },

  // ============ 数据分析 (Data & Analytics) ============
  { id:41, word:"result", chinese:"结果/成果", pos:"n.", definition:"The outcome or effect of an action or campaign", examples:[
    "The campaign results exceeded our expectations.",
    "Let's review the results of the first month."
  ], category:"数据分析", difficulty:1 },
  { id:42, word:"performance", chinese:"表现/绩效", pos:"n.", definition:"How well something works or achieves its goals", examples:[
    "The brand's market performance has improved significantly.",
    "We track performance metrics across all channels."
  ], category:"数据分析", difficulty:1 },
  { id:43, word:"insight", chinese:"洞察", pos:"n.", definition:"A deep understanding of a situation or market", examples:[
    "Consumer insights drive our creative strategy.",
    "The research provided valuable insights into customer behavior."
  ], category:"数据分析", difficulty:2 },
  { id:44, word:"trend", chinese:"趋势", pos:"n.", definition:"A general direction in which something is developing", examples:[
    "We need to stay ahead of the latest marketing trends.",
    "Short-form video content is a major trend right now."
  ], category:"数据分析", difficulty:1 },
  { id:45, word:"metric", chinese:"指标/衡量标准", pos:"n.", definition:"A standard of measurement used to assess performance", examples:[
    "Key metrics include engagement rate and brand recall.",
    "We use these metrics to measure campaign effectiveness."
  ], category:"数据分析", difficulty:2 },

  // ============ 数字营销 (Digital Marketing) ============
  { id:46, word:"content", chinese:"内容", pos:"n.", definition:"Text, images, video, or audio created for marketing purposes", examples:[
    "Content is king in today's marketing landscape.",
    "We need to create engaging content for social media."
  ], category:"数字营销", difficulty:1 },
  { id:47, word:"engagement", chinese:"互动/参与度", pos:"n.", definition:"The degree of active involvement of an audience with content", examples:[
    "Our engagement rates increased by 40% this quarter.",
    "The goal is to drive deeper engagement with our target audience."
  ], category:"数字营销", difficulty:2 },
  { id:48, word:"channel", chinese:"渠道", pos:"n.", definition:"A medium through which a brand reaches its audience", examples:[
    "We'll use multiple channels for this integrated campaign.",
    "Which channels perform best for B2B marketing?"
  ], category:"数字营销", difficulty:1 },
  { id:49, word:"influencer", chinese:"意见领袖/网红", pos:"n.", definition:"A person with the power to affect purchasing decisions of others", examples:[
    "Partnering with influencers can amplify our brand message.",
    "We identified key influencers in the lifestyle space."
  ], category:"数字营销", difficulty:1 },
  { id:50, word:"conversion", chinese:"转化", pos:"n.", definition:"When a user completes a desired action", examples:[
    "The campaign drove a 20% increase in conversion rate.",
    "We need to optimize the landing page for better conversion."
  ], category:"数字营销", difficulty:2 },

  // ============ 品牌建设 (Brand Building) ============
  { id:51, word:"awareness", chinese:"知名度/认知度", pos:"n.", definition:"How familiar consumers are with a brand", examples:[
    "Brand awareness is our top priority for this quarter.",
    "The campaign successfully increased brand awareness by 35%."
  ], category:"品牌建设", difficulty:1 },
  { id:52, word:"loyalty", chinese:"忠诚度", pos:"n.", definition:"The tendency of consumers to continuously purchase one brand's products", examples:[
    "Building brand loyalty takes time and consistent effort.",
    "Our loyalty program has helped retain key customers."
  ], category:"品牌建设", difficulty:2 },
  { id:53, word:"reputation", chinese:"声誉", pos:"n.", definition:"The beliefs or opinions generally held about a brand", examples:[
    "Protecting brand reputation is crucial in the digital age.",
    "The company has built a strong reputation for quality."
  ], category:"品牌建设", difficulty:2 },
  { id:54, word:"consistency", chinese:"一致性", pos:"n.", definition:"Maintaining the same brand message and identity across all touchpoints", examples:[
    "Brand consistency builds trust with consumers.",
    "We need to ensure consistency across all marketing materials."
  ], category:"品牌建设", difficulty:2 },
  { id:55, word:"story", chinese:"品牌故事", pos:"n.", definition:"The narrative that connects a brand with its audience", examples:[
    "Every great brand has a compelling story behind it.",
    "Let's craft a brand story that resonates with our audience."
  ], category:"品牌建设", difficulty:1 },

  // ============ 客户关系 (Client Relations) ============
  { id:56, word:"relationship", chinese:"关系", pos:"n.", definition:"The way in which two parties interact and connect", examples:[
    "Building strong client relationships is key to long-term success.",
    "We have a great working relationship with this client."
  ], category:"客户关系", difficulty:1 },
  { id:57, word:"expectation", chinese:"期望", pos:"n.", definition:"A strong belief that something will happen or be the case", examples:[
    "We need to manage client expectations from the start.",
    "The campaign exceeded all expectations."
  ], category:"客户关系", difficulty:2 },
  { id:58, word:"satisfaction", chinese:"满意度", pos:"n.", definition:"Fulfillment of one's wishes, expectations, or needs", examples:[
    "Client satisfaction is our number one priority.",
    "We conduct regular satisfaction surveys with our clients."
  ], category:"客户关系", difficulty:2 },
  { id:59, word:"partnership", chinese:"合作伙伴关系", pos:"n.", definition:"A relationship where two parties work together towards shared goals", examples:[
    "We see ourselves as a strategic partnership, not just a vendor.",
    "This partnership has been incredibly productive."
  ], category:"客户关系", difficulty:1 },
  { id:60, word:"alignment", chinese:"对齐/一致", pos:"n.", definition:"Agreement or consistency between ideas, goals, or actions", examples:[
    "We need alignment between marketing and sales teams.",
    "Let's ensure alignment on the campaign goals before we proceed."
  ], category:"客户关系", difficulty:2 },

  // ============ 解决问题 (Problem Solving) ============
  { id:61, word:"challenge", chinese:"挑战", pos:"n.", definition:"A difficult task or situation that requires effort to overcome", examples:[
    "The main challenge is reaching this niche audience effectively.",
    "Every project comes with its own unique challenges."
  ], category:"解决问题", difficulty:1 },
  { id:62, word:"solution", chinese:"解决方案", pos:"n.", definition:"A means of solving a problem or dealing with a difficult situation", examples:[
    "We need to find a creative solution to this budget constraint.",
    "The proposed solution addresses all the client's concerns."
  ], category:"解决问题", difficulty:1 },
  { id:63, word:"approach", chinese:"方法/方式", pos:"n.", definition:"A way of dealing with a situation or problem", examples:[
    "Our approach is data-driven and consumer-focused.",
    "Let's try a different approach to this creative challenge."
  ], category:"解决问题", difficulty:1 },
  { id:64, word:"opportunity", chinese:"机会", pos:"n.", definition:"A set of circumstances that makes it possible to do something", examples:[
    "We see a huge opportunity in the Gen Z market.",
    "This partnership opens up new opportunities for growth."
  ], category:"解决问题", difficulty:1 },
  { id:65, word:"priority", chinese:"优先事项", pos:"n.", definition:"Something regarded as more important than others", examples:[
    "Our top priority right now is the Q4 campaign launch.",
    "Let's set clear priorities for the next sprint."
  ], category:"解决问题", difficulty:1 },

  // ============ 高频动词 (High-Frequency Verbs) ============
  { id:66, word:"develop", chinese:"开发/发展", pos:"v.", definition:"To grow, create, or expand something over time", examples:[
    "We're developing a comprehensive brand strategy.",
    "Let's develop these ideas further before the presentation."
  ], category:"高频动词", difficulty:1 },
  { id:67, word:"deliver", chinese:"交付/传达", pos:"v.", definition:"To provide or produce something promised or expected", examples:[
    "We always deliver high-quality work on time.",
    "How can we deliver this message more effectively?"
  ], category:"高频动词", difficulty:1 },
  { id:68, word:"achieve", chinese:"达成/实现", pos:"v.", definition:"To successfully reach a desired objective or result", examples:[
    "The campaign achieved all its key objectives.",
    "How can we achieve better results with a smaller budget?"
  ], category:"高频动词", difficulty:1 },
  { id:69, word:"identify", chinese:"识别/确定", pos:"v.", definition:"To recognize or establish what something is", examples:[
    "We need to identify the core problem before proposing solutions.",
    "Research helps us identify key consumer pain points."
  ], category:"高频动词", difficulty:2 },
  { id:70, word:"communicate", chinese:"沟通/传达", pos:"v.", definition:"To share or exchange information, news, or ideas", examples:[
    "How do we communicate this brand message to our audience?",
    "Clear communication is essential for project success."
  ], category:"高频动词", difficulty:1 },

  // ============ 创意元素 (Creative Elements) ============
  { id:71, word:"visual", chinese:"视觉的", pos:"adj./n.", definition:"Relating to seeing or sight; a picture or piece of design", examples:[
    "The visual style should reflect the brand's personality.",
    "Let's review the visual concepts before the client meeting."
  ], category:"创意元素", difficulty:1 },
  { id:72, word:"tone", chinese:"调性", pos:"n.", definition:"The general character or attitude of a brand's communication", examples:[
    "The brand tone should be professional yet approachable.",
    "We need to adjust the tone of voice for this audience."
  ], category:"创意元素", difficulty:2 },
  { id:73, word:"copy", chinese:"文案", pos:"n.", definition:"Written material for advertising or marketing", examples:[
    "The copy needs to be more engaging and concise.",
    "Great copy can make or break a campaign."
  ], category:"创意元素", difficulty:1 },
  { id:74, word:"format", chinese:"格式/形式", pos:"n.", definition:"The way in which content is presented or arranged", examples:[
    "What format should the proposal take?",
    "Short-form video is the most effective format right now."
  ], category:"创意元素", difficulty:1 },
  { id:75, word:"platform", chinese:"平台", pos:"n.", definition:"A digital service or medium for content distribution", examples:[
    "Which platforms should we prioritize for this campaign?",
    "Each platform requires a different content strategy."
  ], category:"创意元素", difficulty:1 },

  // ============ 市场分析 (Market Analysis) ============
  { id:76, word:"competitor", chinese:"竞争对手", pos:"n.", definition:"A rival business offering similar products or services", examples:[
    "Let's analyze what our competitors are doing.",
    "We need to differentiate from key competitors in the space."
  ], category:"市场分析", difficulty:1 },
  { id:77, word:"market", chinese:"市场", pos:"n.", definition:"A particular area of commercial demand", examples:[
    "The market is becoming increasingly competitive.",
    "We're seeing strong growth in the Asian market."
  ], category:"市场分析", difficulty:1 },
  { id:78, word:"segment", chinese:"细分市场", pos:"n./v.", definition:"A part of a market defined by shared characteristics", examples:[
    "We should focus on the high-end segment of the market.",
    "Let's segment the audience based on their purchasing behavior."
  ], category:"市场分析", difficulty:2 },
  { id:79, word:"research", chinese:"研究/调研", pos:"n./v.", definition:"Systematic investigation to establish facts or reach conclusions", examples:[
    "Consumer research shows a shift in purchasing habits.",
    "We conducted extensive research before developing the strategy."
  ], category:"市场分析", difficulty:1 },
  { id:80, word:"landscape", chinese:"格局/形势", pos:"n.", definition:"The overall competitive environment of a market", examples:[
    "The marketing landscape has changed dramatically.",
    "Let's map out the competitive landscape before we start."
  ], category:"市场分析", difficulty:2 },

  // ============ 常用表达 (Common Expressions) ============
  { id:81, word:"follow up", chinese:"跟进", pos:"phrasal v.", definition:"To pursue or check on something after initial contact", examples:[
    "I'll follow up with the client after the meeting.",
    "Let's follow up on the action items from last week."
  ], category:"常用表达", difficulty:1 },
  { id:82, word:"look forward to", chinese:"期待/盼望", pos:"phrase", definition:"To feel pleased and excited about something upcoming", examples:[
    "We look forward to working with you on this project.",
    "I look forward to hearing your thoughts on the proposal."
  ], category:"常用表达", difficulty:1 },
  { id:83, word:"in terms of", chinese:"就...而言", pos:"phrase", definition:"With regard to a particular aspect or subject", examples:[
    "In terms of budget, we need to be more efficient.",
    "The results were impressive in terms of engagement."
  ], category:"常用表达", difficulty:2 },
  { id:84, word:"on the same page", chinese:"达成共识/理解一致", pos:"idiom", definition:"In agreement or having the same understanding", examples:[
    "Let's make sure we're all on the same page before the pitch.",
    "I just want to confirm we're on the same page about the scope."
  ], category:"常用表达", difficulty:2 },
  { id:85, word:"move forward", chinese:"推进/继续", pos:"phrase", definition:"To progress or continue with a plan or project", examples:[
    "How should we move forward with this campaign?",
    "Let's move forward with the revised proposal."
  ], category:"常用表达", difficulty:1 },

  // ============ 专业术语 (Professional Terms) ============
  { id:86, word:"ROI", chinese:"投资回报率", pos:"n.", definition:"Return on Investment", examples:[
    "We need to demonstrate clear ROI to the client.",
    "The campaign delivered an impressive ROI of 300%."
  ], category:"专业术语", difficulty:2 },
  { id:87, word:"KPI", chinese:"关键绩效指标", pos:"n.", definition:"Key Performance Indicator", examples:[
    "What are the KPIs we're measuring for this campaign?",
    "All KPIs were met or exceeded in Q2."
  ], category:"专业术语", difficulty:2 },
  { id:88, word:"target", chinese:"目标", pos:"n./v.", definition:"An objective or result aimed at; to aim at a specific group", examples:[
    "Our target for this quarter is 20% growth.",
    "We're targeting young professionals aged 25-35."
  ], category:"专业术语", difficulty:1 },
  { id:89, word:"touchpoint", chinese:"接触点", pos:"n.", definition:"Any point of interaction between a brand and its customers", examples:[
    "We need consistent messaging across all brand touchpoints.",
    "Social media is the most frequent touchpoint for our audience."
  ], category:"专业术语", difficulty:2 },
  { id:90, word:"briefing", chinese:"简报/下达简报", pos:"n.", definition:"A meeting for giving information or instructions", examples:[
    "We have a client briefing scheduled for Tuesday.",
    "The briefing document covers all the key requirements."
  ], category:"专业术语", difficulty:1 },

  // ============ 品质描述 (Quality Descriptors) ============
  { id:91, word:"effective", chinese:"有效的", pos:"adj.", definition:"Successful in producing a desired result", examples:[
    "An effective campaign needs both creativity and data.",
    "This approach has proven to be highly effective."
  ], category:"品质描述", difficulty:1 },
  { id:92, word:"strategic", chinese:"战略性的", pos:"adj.", definition:"Relating to long-term goals and overall planning", examples:[
    "We need a more strategic approach to brand building.",
    "Our role is to provide strategic guidance to clients."
  ], category:"品质描述", difficulty:2 },
  { id:93, word:"innovative", chinese:"创新的", pos:"adj.", definition:"Featuring new methods or original ideas", examples:[
    "We pride ourselves on delivering innovative solutions.",
    "The campaign was praised for its innovative approach."
  ], category:"品质描述", difficulty:2 },
  { id:94, word:"compelling", chinese:"引人注目的", pos:"adj.", definition:"Evoking interest or attention in a powerful way", examples:[
    "We need a compelling story to capture the audience's attention.",
    "The proposal was clear, compelling, and well-structured."
  ], category:"品质描述", difficulty:2 },
  { id:95, word:"seamless", chinese:"无缝的", pos:"adj.", definition:"Smooth and continuous, with no gaps or problems", examples:[
    "The goal is a seamless brand experience across all channels.",
    "We ensured a seamless transition between the two campaign phases."
  ], category:"品质描述", difficulty:2 },

  // ============ 市场开拓 (Business Development) ============
  { id:96, word:"pitch", chinese:"提案竞标", pos:"n./v.", definition:"A formal presentation aimed at persuading someone to buy", examples:[
    "We're preparing for a major pitch next week.",
    "The pitch went really well — the client loved our ideas."
  ], category:"市场开拓", difficulty:1 },
  { id:97, word:"lead", chinese:"潜在客户/线索", pos:"n.", definition:"A potential customer or business opportunity", examples:[
    "We're following up on several promising leads.",
    "Generating qualified leads is a key part of business development."
  ], category:"市场开拓", difficulty:1 },
  { id:98, word:"network", chinese:"人脉网络/建立人脉", pos:"n./v.", definition:"A group of professional contacts; to build such relationships", examples:[
    "Networking is essential for business development.",
    "I'll attend the industry event to expand my network."
  ], category:"市场开拓", difficulty:1 },
  { id:99, word:"revenue", chinese:"收入/营收", pos:"n.", definition:"Income generated from business activities", examples:[
    "The goal is to grow our revenue by 30% this year.",
    "Digital services now account for half of our revenue."
  ], category:"市场开拓", difficulty:2 },
  { id:100, word:"growth", chinese:"增长", pos:"n.", definition:"The process of increasing in size, value, or importance", examples:[
    "We're focused on sustainable growth, not just short-term gains.",
    "Market growth presents new opportunities for our agency."
  ], category:"市场开拓", difficulty:1 }
];

// Helper to get words by category
function getWordsByCategory() {
  const map = {};
  VOCAB_DATA.forEach((w) => {
    if (!map[w.category]) map[w.category] = [];
    map[w.category].push(w);
  });
  return map;
}

// Helper to get words by difficulty
function getWordsByDifficulty(level) {
  return VOCAB_DATA.filter((w) => w.difficulty === level);
}
