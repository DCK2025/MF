/* 全站本地搜索索引（后端不可用时的降级数据源）
   字段：id, kind, title, summary, meta, url, cover, weight */
window.FUCHUAN_INDEX = [
  {id:1,kind:'article',title:'水密隔舱福船制造技艺',summary:'入选联合国教科文组织急需保护的非遗名录，详解隔舱结构原理与建造工艺，用隔舱板把船舱分隔成多个互不透水的独立舱室。',meta:'知识词条 · 中国非遗网',url:'article.html?id=1',cover:'assets/bulkhead.jpg',weight:100},
  {id:2,kind:'article',title:'尖底福船的船型特征',summary:'尖底、高艉、宽舱——解析福船区别于沙船、广船的独特形制，船底尖削减小航行阻力，提高稳性与适航性。',meta:'知识词条 · 航海博物馆',url:'article.html?id=2',cover:'assets/hull.jpg',weight:95},
  {id:3,kind:'article',title:'耆英号：横渡大洋的中国帆船',summary:'1846年一艘福船型商船从香港出发横渡太平洋与大西洋，改写西方对中国帆船的认知，维多利亚女王曾登船参观。',meta:'知识词条 · 海事史研究',url:'article.html?id=3',cover:'assets/famous.jpg',weight:90},
  {id:4,kind:'article',title:'泉州湾宋代海船考古发现',summary:'1974年出土的南宋福船，残长24米、13个水密隔舱，实证水密隔舱技术与海上贸易的繁荣。',meta:'知识词条 · 考古通讯',url:'article.html?id=4',cover:'assets/lineage.jpg',weight:85},
  {id:5,kind:'article',title:'福船建造的六道工序',summary:'从选料、放样、安龙骨、钉船壳、装隔舱到竖桅挂帆，记录一艘福船诞生的全过程。',meta:'知识词条 · 非遗技艺',url:'article.html?id=5',cover:'assets/craft.jpg',weight:84},
  {id:6,kind:'article',title:'水密隔舱的科学原理',summary:'为什么一舱破损全船不沉？隔板阻挡水流扩散，各舱独立密封，这一原理至今仍应用于现代船舶设计。',meta:'知识词条 · 船舶科普',url:'article.html?id=6',cover:'assets/bulkhead.jpg',weight:88},
  {id:7,kind:'article',title:'郑和宝船的规模之谜',summary:'文献记载长四十四丈四尺、阔一十八丈，学界对其真实性有不同看法，代表明代造船技术的巅峰。',meta:'知识词条 · 航海史研究',url:'article.html?id=7',cover:'assets/history.jpg',weight:87},
  {id:8,kind:'article',title:'福船与中国硬帆',summary:'竹条为骨、可调角度的硬帆，如何让帆船逆风而行？硬帆在逆风与侧风条件下表现更优。',meta:'知识词条 · 船舶科普',url:'article.html?id=8',cover:'assets/lineage.jpg',weight:80},

  {id:1,kind:'ship',title:'耆英号',summary:'清代远洋木帆船，1846年自香港远航纽约、伦敦，扬名西方，是福船远航欧美的传奇。',meta:'名船 · 清代 · 三桅',url:'ships.html',cover:'assets/famous.jpg',weight:99},
  {id:2,kind:'ship',title:'郑和宝船',summary:'郑和下西洋的旗舰，体量巨大、多桅多帆，七下西洋最远抵达东非与红海沿岸。',meta:'名船 · 明代 · 郑和',url:'ships.html',cover:'assets/history.jpg',weight:98},
  {id:3,kind:'ship',title:'泉州湾宋代海船',summary:'1974年于泉州湾后渚港出土，尖底13舱水密隔舱结构，证实宋代福船远洋贸易繁盛。',meta:'名船 · 南宋',url:'ships.html',cover:'assets/lineage.jpg',weight:92},
  {id:4,kind:'ship',title:'华光礁一号',summary:'西沙群岛发现的南宋福船型商船，水密隔舱结构，出土瓷器上万件，印证南海海上丝路繁荣。',meta:'名船 · 南宋',url:'ships.html',cover:'assets/hull.jpg',weight:88},

  {id:1,kind:'type',title:'尖底福船',summary:'尖底、高艉、水密隔舱，吃水深、适航性强，为古代远洋主力船型，长30米宽9.5米12舱。',meta:'船型 · 宋代 · 12舱',url:'shape.html',cover:'assets/hull.jpg',weight:97},
  {id:2,kind:'type',title:'宝船',summary:'郑和宝船，长62米宽13米15舱7桅，体量巨大，为下西洋船队核心。',meta:'船型 · 明代',url:'shape.html',cover:'assets/history.jpg',weight:94},
  {id:3,kind:'type',title:'福船（战船）',summary:'明代抗倭战船，船体狭长、驶风灵活，装备火炮，为明代水师主力战舰。',meta:'船型 · 明代',url:'shape.html',cover:'assets/famous.jpg',weight:86},
  {id:4,kind:'type',title:'晋江福船',summary:'泉州湾船型，船首尖削、船艉高翘，适合近海与南洋航线，泉州晋江流域典型。',meta:'船型 · 元代',url:'shape.html',cover:'assets/bulkhead.jpg',weight:80},

  {id:1,kind:'part',title:'水密隔舱',summary:'用隔舱板将船体分隔为若干互不透水的舱室，一舱破损进水不致蔓延全船，是中国造船术的伟大发明。',meta:'船体结构 · 船腹',url:'shape.html',cover:'',weight:96},
  {id:2,kind:'part',title:'龙骨',summary:'龙骨贯穿船体首尾，是全船强度的脊梁，尖底结构依赖龙骨形成V形船底。',meta:'船体结构 · 船底中线',url:'shape.html',cover:'',weight:85},
  {id:3,kind:'part',title:'硬帆',summary:'中国式硬帆以竹条为骨架，可调角度，逆风亦能行进，适合远洋航行。',meta:'船体结构 · 桅上',url:'shape.html',cover:'',weight:82},
  {id:4,kind:'part',title:'船首',summary:'尖底福船船首尖削前伸，便于劈波斩浪，提高远洋适航性，首部常绘龙目祈平安。',meta:'船体结构 · 前端',url:'shape.html',cover:'',weight:76},
  {id:5,kind:'part',title:'舵',summary:'大型平衡舵悬挂于艉部，舵面积大，操纵灵活，适合远洋巨船。',meta:'船体结构 · 艉部',url:'shape.html',cover:'',weight:74},

  {id:1,kind:'craft',title:'选料',summary:'良木择材，选取材质坚韧的硬木为龙骨与船肋，杉木为隔舱板与船壳。',meta:'造船技艺 · 第1道工序',url:'craft.html',cover:'assets/craft.jpg',weight:78},
  {id:2,kind:'craft',title:'放样',summary:'量体裁船，按设计比例画出船体型线，确定龙骨长度、船宽与吃水。',meta:'造船技艺 · 第2道工序',url:'craft.html',cover:'assets/bulkhead.jpg',weight:76},
  {id:3,kind:'craft',title:'安龙骨',summary:'立船之脊，将龙骨平置于船台确定中线，拼接首中尾三段，决定全船性能。',meta:'造船技艺 · 第3道工序',url:'craft.html',cover:'assets/hull.jpg',weight:80},
  {id:4,kind:'craft',title:'钉船壳',summary:'板缝相扣，将船壳板逐层钉接于肋骨，板缝以麻絮桐油灰填塞确保水密，耗时最长。',meta:'造船技艺 · 第4道工序',url:'craft.html',cover:'assets/craft.jpg',weight:79},
  {id:5,kind:'craft',title:'装隔舱',summary:'分舱立墙，按标记安装水密隔舱板，板缝嵌灰麻严格密封，形成独立水密舱室。',meta:'造船技艺 · 第5道工序',url:'craft.html',cover:'assets/bulkhead.jpg',weight:83},
  {id:6,kind:'craft',title:'竖桅挂帆',summary:'装上翅膀，竖立桅杆安装舵与帆具，调试帆索系统，福船基本成型。',meta:'造船技艺 · 第6道工序',url:'craft.html',cover:'assets/lineage.jpg',weight:77},

  {id:1,kind:'history',title:'郑和七下西洋',summary:'明1405年，郑和率庞大船队七次远航，福船型宝船为 flagship，最远抵达东非与红海。',meta:'历史事件 · 明·1405年',url:'origin.html',cover:'assets/famous.jpg',weight:93},
  {id:2,kind:'history',title:'泉州湾宋代海船沉没',summary:'南宋1274年，一艘满载香料与瓷器的福船在泉州湾沉没，1974年考古发掘。',meta:'历史事件 · 南宋',url:'origin.html',cover:'assets/lineage.jpg',weight:86},
  {id:3,kind:'history',title:'水密隔舱列入国家级非遗',summary:'2010年，水密隔舱福船制造技艺列入国家级非物质文化遗产名录，数字化保护全面启动。',meta:'历史事件 · 2010年',url:'origin.html',cover:'assets/craft.jpg',weight:90},
  {id:4,kind:'history',title:'泉州港兴起',summary:'唐代泉州港逐渐成为海上丝路重要节点，南方船型开始形成尖底、多舱的雏形。',meta:'历史事件 · 唐',url:'origin.html',cover:'assets/history.jpg',weight:75},
  {id:5,kind:'history',title:'耆英号远航欧美',summary:'清1846年，福船型商船耆英号横渡太平洋与大西洋，抵纽约、伦敦，震动西方造船界。',meta:'历史事件 · 清',url:'origin.html',cover:'assets/famous.jpg',weight:89},

  {id:1,kind:'inheritor',title:'陈芳财',summary:'国家级非遗代表性传承人，福建泉州人，从事福船建造五十余年，掌握选料放样钉壳装隔舱全套技艺。',meta:'传承人 · 国家级',url:'lineage.html',cover:'assets/craft.jpg',weight:88},
  {id:2,kind:'inheritor',title:'黄福来',summary:'省级非遗传承人，福建晋江人，专注福船型线设计与船体放样，为福船技艺图纸化传承作出贡献。',meta:'传承人 · 省级',url:'lineage.html',cover:'assets/hull.jpg',weight:80},
  {id:3,kind:'inheritor',title:'林文举',summary:'市级传承人，传承中国硬帆制作技艺，精通竹条骨架与帆布缝制。',meta:'传承人 · 市级',url:'lineage.html',cover:'assets/lineage.jpg',weight:74},
  {id:4,kind:'inheritor',title:'王金枝',summary:'非遗保护工作者，长期从事福船文化收集整理，参与数字化平台建设，推动福船走进校园。',meta:'传承人 · 泉州',url:'lineage.html',cover:'assets/history.jpg',weight:72},
  {id:5,kind:'inheritor',title:'郑志明',summary:'青年传承人，以制作精细福船船模见长，通过短视频向年轻人科普福船与水密隔舱原理。',meta:'传承人 · 厦门',url:'lineage.html',cover:'assets/famous.jpg',weight:70}
];

window.FUCHUAN_HOT = [
  {keyword:'水密隔舱',heat:9860,trend:'up'},
  {keyword:'郑和下西洋',heat:8420,trend:'up'},
  {keyword:'福船',heat:7650,trend:'flat'},
  {keyword:'耆英号',heat:6210,trend:'down'},
  {keyword:'非遗技艺',heat:5980,trend:'up'},
  {keyword:'海上丝绸之路',heat:5540,trend:'flat'},
  {keyword:'造船工艺',heat:4920,trend:'up'},
  {keyword:'尖底船型',heat:4380,trend:'down'},
  {keyword:'泉州港',heat:3960,trend:'flat'},
  {keyword:'传承人',heat:3510,trend:'up'}
];

window.FUCHUAN_KIND = {
  article:'词条', ship:'名船', type:'船型', part:'结构',
  craft:'技艺', history:'史事', inheritor:'传承人'
};
window.FUCHUAN_ACCENT = {
  article:'#5bbaff', ship:'#e3c169', type:'#4fc3f7', part:'#7c9fe8',
  craft:'#e8925a', history:'#d8a86a', inheritor:'#4dd0c4'
};
