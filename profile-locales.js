/* The six homepage languages share the same profile facts and bibliography. */
(function () {
  'use strict';
  var ui = {
    zh:{experience:'经历',projects:'科研项目与基金',selected:'代表论文：',equal:'共同第一作者',corresponding:'通讯作者',coCorresponding:'共同通讯作者',authorNote:'* 共同第一作者；† 通讯作者。',search:'搜索论文',trail:'经历足迹',institutions:'主要学习与工作机构',countries:['中国','中国香港','新加坡','爱尔兰','巴基斯坦'],patentCategories:['大模型安全与对齐','大模型版权保护与指纹','大模型能力增强与干预','神经渲染与计算机视觉','上下文协议与攻击防御','区块链与数据安全'],granted:'已授权',pending:'在审'},
    zhtw:{experience:'經歷',projects:'科研項目與基金',selected:'代表論文：',equal:'共同第一作者',corresponding:'通訊作者',coCorresponding:'共同通訊作者',authorNote:'* 共同第一作者；† 通訊作者。',search:'搜尋論文',trail:'經歷足跡',institutions:'主要學習與工作機構',countries:['中國','中國香港','新加坡','愛爾蘭','巴基斯坦'],patentCategories:['大模型安全與對齊','大模型版權保護與指紋','大模型能力增強與干預','神經渲染與電腦視覺','上下文協議與攻擊防禦','區塊鏈與資料安全'],granted:'已授權',pending:'審查中'},
    en:{experience:'Experience',projects:'Research projects & grants',selected:'Selected publications: ',equal:'Equal contribution',corresponding:'Corresponding author',coCorresponding:'Co-corresponding author',authorNote:'* Equal contribution; † Corresponding author.',search:'Search publications',trail:'Places of study and work',institutions:'Main study and work institutions',countries:['China','Hong Kong, China','Singapore','Ireland','Pakistan'],patentCategories:['LLM safety & alignment','LLM copyright & fingerprinting','LLM capability enhancement & intervention','Neural rendering & computer vision','Context protocol & attack defense','Blockchain & data security'],granted:'Granted',pending:'Pending'},
    ja:{experience:'経歴',projects:'研究プロジェクト・助成金',selected:'代表論文：',equal:'共同第一著者',corresponding:'責任著者',coCorresponding:'共同責任著者',authorNote:'* 共同第一著者；† 責任著者。',search:'論文を検索',trail:'学習・勤務した地域',institutions:'主な所属・出身機関',countries:['中国','中国香港','シンガポール','アイルランド','パキスタン'],patentCategories:['大規模言語モデルの安全性・アラインメント','大規模言語モデルの著作権保護・フィンガープリント','大規模言語モデルの能力向上・介入','ニューラルレンダリング・コンピュータビジョン','コンテキストプロトコル・攻撃防御','ブロックチェーン・データセキュリティ'],granted:'登録済み',pending:'審査中'},
    ko:{experience:'경력',projects:'연구 프로젝트 및 지원 과제',selected:'대표 논문: ',equal:'공동 제1저자',corresponding:'교신저자',coCorresponding:'공동 교신저자',authorNote:'* 공동 제1저자; † 교신저자.',search:'논문 검색',trail:'학업 및 근무 지역',institutions:'주요 학업 및 근무 기관',countries:['중국','중국 홍콩','싱가포르','아일랜드','파키스탄'],patentCategories:['대규모 언어 모델 안전성 및 정렬','대규모 언어 모델 저작권 보호 및 지문','대규모 언어 모델 성능 향상 및 개입','뉴럴 렌더링 및 컴퓨터 비전','컨텍스트 프로토콜 및 공격 방어','블록체인 및 데이터 보안'],granted:'등록',pending:'심사 중'},
    th:{experience:'ประสบการณ์',projects:'โครงการวิจัยและทุนสนับสนุน',selected:'ผลงานเด่น: ',equal:'ผู้ประพันธ์อันดับแรกร่วม',corresponding:'ผู้ประพันธ์รับผิดชอบ',coCorresponding:'ผู้ประพันธ์รับผิดชอบร่วม',authorNote:'* ผู้ประพันธ์อันดับแรกร่วม; † ผู้ประพันธ์รับผิดชอบ',search:'ค้นหาผลงานตีพิมพ์',trail:'ประเทศและภูมิภาคที่เคยศึกษาและทำงาน',institutions:'สถาบันการศึกษาและสถานที่ทำงานหลัก',countries:['จีน','ฮ่องกง ประเทศจีน','สิงคโปร์','ไอร์แลนด์','ปากีสถาน'],patentCategories:['ความปลอดภัยและการจัดแนวโมเดลภาษา','ลิขสิทธิ์และลายนิ้วมือโมเดลภาษา','การเพิ่มความสามารถและการแทรกแซงโมเดลภาษา','การเรนเดอร์แบบนิวรัลและคอมพิวเตอร์วิทัศน์','โปรโตคอลบริบทและการป้องกันการโจมตี','บล็อกเชนและความปลอดภัยของข้อมูล'],granted:'ได้รับสิทธิบัตรแล้ว',pending:'อยู่ระหว่างพิจารณา'}
  };
  window.PROFILE_UI = ui;
  var summaries = {
    zhtw:'現為浙江大學濱江研究院博士後、助理研究員，獲香港浸會大學電腦科學博士學位，博士師從陳杰副教授；曾在新加坡 A*STAR 開展博士交流，師從 Zaifeng Yang 博士，並曾在亞馬遜 AWS 實習。曾與 Meng Han 博士共事。已發表及獲接收論文 {total} 篇，其中第一作者（含共同第一作者）或通訊作者論文 17 篇，發表與接收期刊包括 IEEE TIP、IEEE TNNLS、ACM Computing Surveys、Machine Intelligence Research，會議包括 ACM MM、ECCV、EMNLP、ICASSP、ICME 及 Findings of ACL／EMNLP 等。參與申請中國發明專利 40 項以上，其中已授權 11 項；曾主持浙江省自然科學基金探索項目，並參與廣東省重點研發計劃及浙江省「尖兵」「領雁」攻關計劃。',
    ja:'浙江大学浜江研究院の博士研究員・助理研究員です。香港浸会大学で Jie Chen 准教授の指導のもとコンピュータサイエンスの博士号を取得し、シンガポールの A*STAR で Zaifeng Yang 博士の指導のもと博士課程の交流研究を行い、Amazon AWS でインターンを経験しました。Meng Han 博士と共に働いた経験もあります。発表・採択論文は{total}編で、うち第一著者（共同第一著者を含む）または責任著者の論文は17編です。掲載・採択先には IEEE TIP、IEEE TNNLS、ACM Computing Surveys、Machine Intelligence Research、ACM MM、ECCV、EMNLP、ICASSP、ICME、Findings of ACL/EMNLP などがあります。中国の発明特許を40件以上共同出願し、11件が登録済みです。浙江省自然科学基金探索プロジェクトを主宰し、広東省および浙江省の重点研究開発プロジェクトにも参加してきました。',
    ko:'저장대학교 빈장연구원의 박사후연구원 겸 조리연구원입니다. 홍콩 침회대학교에서 Jie Chen 부교수의 지도로 컴퓨터과학 박사학위를 받았으며, 싱가포르 A*STAR에서 Zaifeng Yang 박사의 지도로 박사과정 교류 연구를 수행하고 Amazon AWS에서 인턴으로 근무했습니다. Meng Han 박사와 함께 근무한 경험도 있습니다. 게재 또는 게재 승인된 논문은 {total}편이며, 이 중 제1저자·공동 제1저자 또는 교신저자 논문은 17편입니다. 주요 발표 지면은 IEEE TIP, IEEE TNNLS, ACM Computing Surveys, Machine Intelligence Research, ACM MM, ECCV, EMNLP, ICASSP, ICME, Findings of ACL/EMNLP 등입니다. 중국 발명특허 40건 이상을 공동 출원했으며 11건이 등록되었습니다. 저장성 자연과학기금 탐색 과제의 책임자를 맡았고 광둥성 및 저장성의 중점 연구개발 과제에도 참여했습니다.',
    th:'ปัจจุบันเป็นนักวิจัยหลังปริญญาเอกและผู้ช่วยนักวิจัยที่สถาบัน Binjiang แห่งมหาวิทยาลัยเจ้อเจียง สำเร็จปริญญาเอกด้านวิทยาการคอมพิวเตอร์จาก Hong Kong Baptist University ภายใต้การดูแลของรองศาสตราจารย์ Jie Chen เคยทำวิจัยแลกเปลี่ยนระดับปริญญาเอกที่ A*STAR ประเทศสิงคโปร์ ภายใต้การดูแลของ Dr. Zaifeng Yang และฝึกงานที่ Amazon AWS และเคยทำงานร่วมกับ Dr. Meng Han มีบทความที่ตีพิมพ์หรือได้รับการตอบรับ {total} เรื่อง โดยเป็นผู้ประพันธ์อันดับแรก ผู้ประพันธ์อันดับแรกร่วม หรือผู้ประพันธ์รับผิดชอบ 17 เรื่อง ผลงานปรากฏใน IEEE TIP, IEEE TNNLS, ACM Computing Surveys, Machine Intelligence Research, ACM MM, ECCV, EMNLP, ICASSP, ICME และ Findings of ACL/EMNLP ร่วมยื่นคำขอสิทธิบัตรการประดิษฐ์ในจีนมากกว่า 40 รายการ โดยได้รับสิทธิบัตรแล้ว 11 รายการ เคยเป็นหัวหน้าโครงการสำรวจของกองทุนวิทยาศาสตร์ธรรมชาติมณฑลเจ้อเจียง และร่วมโครงการวิจัยและพัฒนาหลักของมณฑลกวางตุ้งและเจ้อเจียง'
  };
  var themes = {
    zhtw:[['三維重建與神經渲染','圍繞多視圖影像的新視角合成，研究光場融合、顯式輻射場表示與動態場景建模，以及光照、材質與場景表示的聯合最佳化。'],['大語言模型安全與智能體防護','研究潛在表徵與推理過程中的越獄攻擊，分析安全防護失效的原因，並探索面向模型上下文協議（MCP）和工具互動的安全防禦。'],['大模型幻覺檢測與可信推理','研究檢索證據與模型記憶衝突下的回答生成、基於模型內部訊號的幻覺檢測，以及事實知識與組合推理能力的關係。'],['具身智能安全','梳理具身智能系統的安全漏洞與攻擊方式，分析感知、規劃與執行環節的風險及其關聯，關注智能體與物理環境互動時的安全問題。']],
    ja:[['三次元再構成とニューラルレンダリング','多視点画像からの新規視点合成を対象に、ライトフィールド融合、陽的な放射輝度場表現、動的シーンのモデリング、照明・材質・シーン表現の同時最適化を研究しています。'],['大規模言語モデルとエージェントの安全性','潜在表現や推論時の介入を通じた脱獄攻撃と安全機構の失敗を分析し、Model Context Protocol（MCP）やツールとの連携に対する防御を研究しています。'],['ハルシネーション検出と信頼できる推論','検索証拠とモデルの記憶が矛盾する状況での応答生成、内部信号を用いたハルシネーション検出、事実知識と構成的推論の関係を研究しています。'],['身体性を持つAIの安全性','身体性を持つAIの脆弱性と攻撃を整理し、知覚・計画・実行の各段階におけるリスクとその関連、物理環境との相互作用に伴う安全上の問題を調べています。']],
    ko:[['3차원 재구성과 뉴럴 렌더링','다중 시점 영상의 새로운 시점 합성을 중심으로 라이트 필드 융합, 명시적 방사장 표현, 동적 장면 모델링과 조명·재질·장면 표현의 공동 최적화를 연구합니다.'],['대규모 언어 모델 및 에이전트 보안','잠재 표현과 추론 과정의 탈옥 공격 및 안전장치의 실패 원인을 분석하고, Model Context Protocol(MCP)과 도구 상호작용을 위한 방어 기법을 연구합니다.'],['환각 탐지와 신뢰할 수 있는 추론','검색 증거와 모델 기억이 충돌할 때의 응답 생성, 모델 내부 신호를 활용한 환각 탐지, 사실 지식과 조합 추론 능력의 관계를 연구합니다.'],['체화 AI 보안','체화 AI의 취약점과 공격을 정리하고 인식·계획·실행 단계의 위험 및 연관성과 물리 환경과의 상호작용에서 발생하는 보안 문제를 연구합니다.']],
    th:[['การสร้างภาพสามมิติและการเรนเดอร์แบบนิวรัล','ศึกษาการสังเคราะห์มุมมองใหม่จากภาพหลายมุมมอง โดยครอบคลุมการผสานสนามแสง การแทนสนามรังสีแบบชัดแจ้ง การจำลองฉากพลวัต และการปรับแสง วัสดุ และการแทนฉากร่วมกัน'],['ความปลอดภัยของโมเดลภาษาและเอเจนต์','ศึกษาการโจมตีแบบเจลเบรกผ่านตัวแทนแฝงและการแทรกแซงขณะอนุมาน วิเคราะห์สาเหตุที่กลไกความปลอดภัยล้มเหลว และพัฒนาการป้องกันสำหรับ Model Context Protocol (MCP) และการโต้ตอบกับเครื่องมือ'],['การตรวจจับการหลอนและการให้เหตุผลที่เชื่อถือได้','ศึกษาการสร้างคำตอบเมื่อหลักฐานที่ค้นคืนขัดแย้งกับความจำของโมเดล การตรวจจับการหลอนจากสัญญาณภายในโมเดล และความสัมพันธ์ระหว่างความรู้ข้อเท็จจริงกับการให้เหตุผลแบบผสมองค์ประกอบ'],['ความปลอดภัยของ Embodied AI','ทบทวนช่องโหว่และการโจมตีระบบ Embodied AI วิเคราะห์ความเสี่ยงและความเชื่อมโยงระหว่างการรับรู้ การวางแผน และการดำเนินการ โดยเน้นความปลอดภัยเมื่อเอเจนต์โต้ตอบกับสภาพแวดล้อมทางกายภาพ']]
  };
  var work = {
    zhtw:[['浙江大學企業博士後 · 助理研究員','浙江大學濱江研究院 · 國產信創技術研究中心','杭州濱江區',''],['博士海外交流項目','新加坡科技研究局（A*STAR）','新加坡',''],['軟件開發工程師實習生','愛爾蘭亞馬遜資料服務有限公司（AWS）','愛爾蘭都柏林','資料中心網絡工程團隊'],['工程師','中國建築第三工程局有限公司','巴基斯坦伊斯蘭堡、木爾坦','巴基斯坦白沙瓦至卡拉奇高速公路項目']],
    ja:[['企業博士研究員・助理研究員','浙江大学浜江研究院','杭州・浜江区','国産情報技術研究センター'],['博士課程海外交流研究','A*STAR（シンガポール科学技術研究庁）','シンガポール',''],['ソフトウェア開発エンジニア・インターン','Amazon Data Services Ireland Ltd.（AWS）','ダブリン、アイルランド','データセンターネットワークエンジニアリングチーム'],['エンジニア','中国建築第三工程局有限公司','イスラマバード・ムルタン、パキスタン','ペシャワール–カラチ高速道路プロジェクト']],
    ko:[['기업 박사후연구원 · 조리연구원','저장대학교 빈장연구원','항저우 빈장구','국산 정보기술 연구센터'],['박사과정 해외 교류 연구','싱가포르 과학기술연구청(A*STAR)','싱가포르',''],['소프트웨어 개발 엔지니어 인턴','Amazon Data Services Ireland Ltd.(AWS)','더블린, 아일랜드','데이터센터 네트워크 엔지니어링 팀'],['엔지니어','중국건축 제3공정국 유한공사','이슬라마바드·물탄, 파키스탄','페샤와르–카라치 고속도로 프로젝트']],
    th:[['นักวิจัยหลังปริญญาเอกภาคอุตสาหกรรม · ผู้ช่วยนักวิจัย','สถาบัน Binjiang แห่งมหาวิทยาลัยเจ้อเจียง','เขต Binjiang เมืองหางโจว','ศูนย์วิจัยเทคโนโลยีสารสนเทศภายในประเทศ'],['โครงการแลกเปลี่ยนวิจัยระดับปริญญาเอก','Agency for Science, Technology and Research (A*STAR)','สิงคโปร์',''],['นักศึกษาฝึกงานวิศวกรรมพัฒนาซอฟต์แวร์','Amazon Data Services Ireland Ltd. (AWS)','ดับลิน ไอร์แลนด์','ทีมวิศวกรรมเครือข่ายศูนย์ข้อมูล'],['วิศวกร','China Construction Third Engineering Bureau Co., Ltd.','อิสลามาบัดและมุลตาน ปากีสถาน','โครงการทางหลวงเปชาวาร์–การาจี']]
  };
  var projects = {
    zhtw:[['多模態大模型安全體系研究及應用','廣東省重點研發計劃 · 項目骨幹，單位內排名 2'],['基於時空分解與結構化約束的動態三維高斯潑濺層次化重建研究','浙江省自然科學基金探索項目 · 項目負責人 · 已終止'],['人工智能安全機理與風險防控技術研究','浙江省「尖兵」「領雁」攻關計劃 · 項目成員']],
    ja:[['マルチモーダル大規模モデルのセキュリティ体系の研究と応用','広東省重点研究開発計画・主要メンバー、所属機関内順位2位'],['時空間分解と構造制約による動的3D Gaussian Splattingの階層的再構成','浙江省自然科学基金探索プロジェクト・研究代表者・終了（中止）'],['AIの安全機構とリスク予防・制御技術','浙江省「尖兵」「領雁」重点研究開発計画・プロジェクトメンバー']],
    ko:[['멀티모달 대규모 모델 보안 체계의 연구 및 응용','광둥성 중점 연구개발 계획 · 핵심 참여자, 기관 내 순위 2위'],['시공간 분해와 구조 제약에 기반한 동적 3D 가우시안 스플래팅의 계층적 재구성','저장성 자연과학기금 탐색 과제 · 연구책임자 · 중도 종료'],['AI 안전 메커니즘과 위험 예방·통제 기술 연구','저장성 첨병·영안 중점 연구개발 계획 · 참여 연구원']],
    th:[['การวิจัยและประยุกต์ใช้ระบบความปลอดภัยของโมเดลขนาดใหญ่แบบหลายสื่อ','แผนวิจัยและพัฒนาหลักมณฑลกวางตุ้ง · ผู้ร่วมวิจัยหลัก ลำดับ 2 ภายในหน่วยงาน'],['การสร้างฉาก 3D Gaussian Splatting แบบพลวัตเชิงลำดับชั้นด้วยการแยกองค์ประกอบเชิงพื้นที่และเวลาและข้อจำกัดเชิงโครงสร้าง','โครงการสำรวจของกองทุนวิทยาศาสตร์ธรรมชาติมณฑลเจ้อเจียง · หัวหน้าโครงการ · ยุติแล้ว'],['การวิจัยกลไกความปลอดภัยของ AI และเทคโนโลยีป้องกันและควบคุมความเสี่ยง','แผนวิจัยหลักมณฑลเจ้อเจียง “尖兵”“领雁” · ผู้ร่วมโครงการ']]
  };
  var present={zh:'至今',zhtw:'至今',en:'Present',ja:'現在',ko:'현재',th:'ปัจจุบัน'};
  // A single chronological list keeps dates, search terms and translations together.
  var news = [
    {
      date:'2026-12', query:'ICLR 2027',
      zh:'2 篇合作论文被 ICLR 2027 接收',
      zhtw:'2 篇合作論文獲 ICLR 2027 錄用',
      en:'Two co-authored papers accepted to ICLR 2027',
      ja:'共著論文2編が ICLR 2027 に採択',
      ko:'공동 연구 논문 2편이 ICLR 2027에 채택',
      th:'บทความวิจัยร่วม 2 เรื่องได้รับการตอบรับจาก ICLR 2027'
    },
    {
      date:'2026-12', query:'Latent Fusion Jailbreak',
      zh:'Latent Fusion Jailbreak 被 IEEE TNNLS 接收',
      zhtw:'Latent Fusion Jailbreak 獲 IEEE TNNLS 錄用',
      en:'Latent Fusion Jailbreak accepted by IEEE TNNLS',
      ja:'Latent Fusion Jailbreak が IEEE TNNLS に採択',
      ko:'Latent Fusion Jailbreak 논문이 IEEE TNNLS에 게재 승인',
      th:'บทความ Latent Fusion Jailbreak ได้รับการตอบรับจาก IEEE TNNLS'
    },
    {
      date:'2026-10', query:'EMNLP 2026',
      zh:'6 篇合作论文发表于 EMNLP 2026（主会 3 篇，Findings 3 篇）',
      zhtw:'6 篇合作論文發表於 EMNLP 2026（主會 3 篇，Findings 3 篇）',
      en:'Six co-authored papers at EMNLP 2026 (three in the main proceedings and three in Findings)',
      ja:'共著論文6編を EMNLP 2026 で発表（本会議3編、Findings 3編）',
      ko:'공동 연구 논문 6편이 EMNLP 2026에 게재 (본회의 3편, Findings 3편)',
      th:'บทความวิจัยร่วม 6 เรื่องตีพิมพ์ใน EMNLP 2026 (การประชุมหลัก 3 เรื่อง และ Findings 3 เรื่อง)'
    },
    {
      date:'2026-09', query:'EmbedGuard',
      zh:'合作论文 EmbedGuard 在线发表于 Neurocomputing',
      zhtw:'合作論文 EmbedGuard 線上發表於 Neurocomputing',
      en:'Co-authored paper EmbedGuard published online in Neurocomputing',
      ja:'共著論文 EmbedGuard が Neurocomputing にオンライン掲載',
      ko:'공동 연구 논문 EmbedGuard가 Neurocomputing에 온라인 게재',
      th:'บทความวิจัยร่วม EmbedGuard ตีพิมพ์ออนไลน์ใน Neurocomputing'
    },
    {
      date:'2026-07', query:'IEEE SSE 2026',
      zh:'3 篇合作论文发表于 IEEE SSE 2026',
      zhtw:'3 篇合作論文發表於 IEEE SSE 2026',
      en:'Three co-authored papers at IEEE SSE 2026',
      ja:'共著論文3編を IEEE SSE 2026 で発表',
      ko:'공동 연구 논문 3편이 IEEE SSE 2026에 게재',
      th:'บทความวิจัยร่วม 3 เรื่องตีพิมพ์ใน IEEE SSE 2026'
    },
    {
      date:'2026-05', query:'Towards Robust and Secure Embodied AI',
      zh:'具身智能安全综述在线发表于 ACM Computing Surveys',
      zhtw:'具身智慧安全綜述線上發表於 ACM Computing Surveys',
      en:'Survey on embodied AI security published online in ACM Computing Surveys',
      ja:'身体性 AI のセキュリティに関するサーベイ論文が ACM Computing Surveys にオンライン掲載',
      ko:'체화 AI 보안에 관한 서베이 논문이 ACM Computing Surveys에 온라인 게재',
      th:'บทความปริทัศน์ด้านความปลอดภัยของ Embodied AI ตีพิมพ์ออนไลน์ใน ACM Computing Surveys'
    },
    {
      date:'2026-05', query:'ICASSP 2026',
      zh:'5 篇合作论文发表于 IEEE ICASSP 2026',
      zhtw:'5 篇合作論文發表於 IEEE ICASSP 2026',
      en:'Five co-authored papers at IEEE ICASSP 2026',
      ja:'共著論文5編を IEEE ICASSP 2026 で発表',
      ko:'공동 연구 논문 5편이 IEEE ICASSP 2026에 게재',
      th:'บทความวิจัยร่วม 5 เรื่องตีพิมพ์ใน IEEE ICASSP 2026'
    },
    {
      date:'2026-04', query:'Findings of ACL 2026',
      zh:'2 篇论文获 ACL 2026 Findings 录用',
      zhtw:'2 篇論文獲 ACL 2026 Findings 錄用',
      en:'Two papers accepted to Findings of ACL 2026',
      ja:'論文2編が Findings of ACL 2026 に採択',
      ko:'논문 2편이 Findings of ACL 2026에 게재 승인',
      th:'บทความ 2 เรื่องได้รับการตอบรับใน Findings of ACL 2026'
    },
    {
      date:'2025-11', query:'EMNLP 2025',
      zh:'2 篇合作论文发表于 EMNLP 2025（主会 1 篇，Findings 1 篇）',
      zhtw:'2 篇合作論文發表於 EMNLP 2025（主會 1 篇，Findings 1 篇）',
      en:'Two co-authored papers at EMNLP 2025 (one in the main proceedings and one in Findings)',
      ja:'共著論文2編を EMNLP 2025 で発表（本会議1編、Findings 1編）',
      ko:'공동 연구 논문 2편이 EMNLP 2025에 게재 (본회의 1편, Findings 1편)',
      th:'บทความวิจัยร่วม 2 เรื่องตีพิมพ์ใน EMNLP 2025 (การประชุมหลัก 1 เรื่อง และ Findings 1 เรื่อง)'
    }
  ];
  var total = window.PAPERS.journal.length + window.PAPERS.conference.length;
  var patentCopies = {};
  Object.keys(ui).forEach(function(lang){patentCopies[lang]=JSON.parse(JSON.stringify(window.PATENTS_FULL[lang]));});
  Object.keys(ui).forEach(function(lang){
    window.PATENTS_FULL[lang]=patentCopies[lang];
    var d=window.RESUME[lang],L=ui[lang];
    d.nav.piLead=L.experience;
    d.pi.workExperience.forEach(function(w,i){
      w.period=['2024.07 — '+present[lang],'2023.09 — 2023.12','2020.03 — 2020.08','2017.07 — 2019.08'][i];
      if(work[lang]){var t=work[lang][i];w.position=t[0];w.organization=t[1];w.location=t[2];w.description=t[3];}
    });
    d.pi.projects.forEach(function(p,i){p.period=['2026.01 — 2028.12','2026.01 — 2026.07','2024.01 — 2025.12'][i];if(projects[lang]){p.title=projects[lang][i][0];p.description=projects[lang][i][1];}});
    d.pi.education.forEach(function(e,i){e.period=['2020.08 — 2024.06','2019.09 — 2020.06','2013.08 — 2017.07'][i];});
    if(summaries[lang])d.pi.summary=summaries[lang];
    if(lang==='zhtw')d.pi.summaryLinks[0].label='陳杰副教授';
    if(lang==='ja')d.pi.summaryLinks=[{label:'Jie Chen 准教授',href:'https://jchenhkg.github.io/'},{label:'Zaifeng Yang 博士',href:'https://scholar.google.com/citations?user=JPlDaUIAAAAJ'}];
    if(lang==='ko')d.pi.summaryLinks=[{label:'Jie Chen 부교수',href:'https://jchenhkg.github.io/'},{label:'Zaifeng Yang 박사',href:'https://scholar.google.com/citations?user=JPlDaUIAAAAJ'}];
    if(lang==='th')d.pi.summaryLinks=[{label:'รองศาสตราจารย์ Jie Chen',href:'https://jchenhkg.github.io/'},{label:'Dr. Zaifeng Yang',href:'https://scholar.google.com/citations?user=JPlDaUIAAAAJ'}];
    if(themes[lang])window.HIGHLIGHTS[lang]=themes[lang].map(function(t,i){return {title:t[0],desc:t[1],works:window.HIGHLIGHTS.en[i].works.map(function(w){return Object.assign({},w);})};});
    if(lang==='zhtw'){d.pubTitle='論文';d.pubJournalLabel='期刊論文';d.pubConfLabel='會議論文';d.patentsTitle='發明專利';d.pubPreprintLabel='預印本與在審稿件';d.newsTitle='近期動態';}
    if(lang==='zh')d.pubPreprintLabel='预印本与在审稿件';
    if(lang==='en')d.pubPreprintLabel='Preprints & manuscripts under review';
    if(lang==='ja'){d.pubPreprintLabel='プレプリント・査読中論文';d.newsTitle='最近の活動';}
    if(lang==='ko'){d.pubPreprintLabel='프리프린트 및 심사 중 논문';d.newsTitle='최근 소식';}
    if(lang==='th'){d.pubPreprintLabel='บทความก่อนตีพิมพ์และบทความระหว่างพิจารณา';d.newsTitle='ข่าวล่าสุด';}
    d.pi.summary = d.pi.summary.replace('{total}', total);
    d.news = news.map(function (item) {
      return {date:item.date, dateLabel:item.date.replace('-', '.'), title:item[lang], query:item.query, link:'#publications'};
    });
    // Patent titles retain the Chinese originals / existing English translations.
    // Category membership and grant status always come from the same ordered list.
    window.PATENTS_FULL[lang].categories.forEach(function(c,i){c.title=L.patentCategories[i];});
    // Current appointment and prior postdoc dates follow the user's submitted CV.
    var cityu = {
      zh:['博士后研究员','香港城市大学','香港九龙塘','现为浙江大学滨江研究院博士后、助理研究员，','现为香港城市大学博士后研究员，曾任浙江大学滨江研究院企业博士后、助理研究员，'],
      zhtw:['博士後研究員','香港城市大學','香港九龍塘','現為浙江大學濱江研究院博士後、助理研究員，','現為香港城市大學博士後研究員，曾任浙江大學濱江研究院企業博士後、助理研究員，'],
      en:['Postdoctoral Fellow','City University of Hong Kong','Kowloon Tong, Hong Kong','I am a postdoctoral researcher and assistant researcher at the Binjiang Institute of Zhejiang University.','I am a Postdoctoral Fellow at City University of Hong Kong. Previously, I was an enterprise postdoctoral fellow and assistant researcher at the Binjiang Institute of Zhejiang University.'],
      ja:['博士研究員','香港城市大学','香港・九龍塘','浙江大学浜江研究院の博士研究員・助理研究員です。','香港城市大学の博士研究員です。以前は浙江大学浜江研究院で企業博士研究員・助理研究員を務めました。'],
      ko:['박사후연구원','홍콩시립대학교','가우룽통, 홍콩','저장대학교 빈장연구원의 박사후연구원 겸 조리연구원입니다.','현재 홍콩시립대학교 박사후연구원입니다. 이전에는 저장대학교 빈장연구원에서 기업 박사후연구원 겸 조리연구원으로 근무했습니다.'],
      th:['นักวิจัยหลังปริญญาเอก','City University of Hong Kong','เกาลูนตง ฮ่องกง','ปัจจุบันเป็นนักวิจัยหลังปริญญาเอกและผู้ช่วยนักวิจัยที่สถาบัน Binjiang แห่งมหาวิทยาลัยเจ้อเจียง','ปัจจุบันเป็นนักวิจัยหลังปริญญาเอกที่ City University of Hong Kong ก่อนหน้านี้เป็นนักวิจัยหลังปริญญาเอกภาคอุตสาหกรรมและผู้ช่วยนักวิจัยที่สถาบัน Binjiang แห่งมหาวิทยาลัยเจ้อเจียง']
    }[lang];
    if (!d.pi.summary.includes(cityu[3])) throw new Error('Missing profile opening for ' + lang);
    d.pi.summary=d.pi.summary.replace(cityu[3],cityu[4]);
    d.pi.role=cityu[0];
    d.heroSubtitle=cityu[0]+' · '+cityu[1];
    d.pi.workExperience[0].period='2024.07 — 2026.06';
    d.pi.workExperience.unshift({period:'2026.07 — '+present[lang],position:cityu[0],organization:cityu[1],location:cityu[2]});
    delete d.aboutTitle;delete d.aboutContent;delete d.nav.about;
  });
})();
