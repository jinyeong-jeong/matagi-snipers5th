// =========================================================================
// MATAGI SNIPERS 5TH ANNIVERSARY - INTERACTION ENGINE
// Architecture: Staged Section Choreographer & Interactive Archive
// =========================================================================

/**
 * Master Application Controller
 */
class MatagiApp {
  constructor() {
    this.navProgressBar = document.getElementById('navProgressBar');
    this.navEditorialItems = document.querySelectorAll('.nav-editorial-item');

    this.init();
  }

  init() {
    this.setupSectionObserver();
    this.setupScrollReveal();
    this.setupHistoryScopeDial();
    this.setupRosterInterviewSelector();
    this.setupArchiveBoard();
    this.setupPartnersAndSupporters();
  }

  setupScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sectionRevealGroups = [
      {
        section: '#sec-interview',
        selectors: ['.torn-section-header', '.iv-leadership-stage .iv-part-head', '.iv-white-box', '.iv-roster-head', '.iv-slanted-carousel', '.iv-speech-box']
      },
      {
        section: '#sec-behind',
        selectors: ['.unsorted-header', '.unsorted-note-block']
      },
      {
        section: '#sec-archives',
        selectors: ['.memory-board-header', '.polaroid-board-canvas', '.archive-more-action']
      },
      {
        section: '#sec-partners',
        selectors: ['.partners-showcase-header', '.partner-logo-stage']
      },
      {
        section: '#sec-crowdfunding',
        selectors: ['.supporters-header-wrap', '.patron-marquee-stage']
      },
      {
        section: '#sec-goods',
        selectors: ['.goods-top-banner-head', '.goods-editorial-header']
      }
    ];

    const targets = [];
    sectionRevealGroups.forEach((group) => {
      const root = document.querySelector(group.section);
      if (!root) return;
      let order = 0;
      group.selectors.forEach((sel) => {
        root.querySelectorAll(sel).forEach((el) => {
          el.classList.add('sr-reveal');
          el.style.transitionDelay = `${Math.min(order, 4) * 110}ms`;
          order += 1;
          targets.push(el);
        });
      });
    });

    if (!targets.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });
  }

  setupSectionObserver() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navTrack = document.querySelector('.nav-progress-track');
    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const focusLine = window.innerHeight * 0.45;
      let currentIndex = 0;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > focusLine) {
          currentIndex = i;
          break;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
        currentIndex = sections.length - 1;
      }

      const currentSection = sections[currentIndex];
      const id = currentSection.id;
      const theme = currentSection.getAttribute('data-theme') || 'light';

      const messageSec = document.getElementById('sec-message');
      if (messageSec) {
        const msgRect = messageSec.getBoundingClientRect();
        if (msgRect.top < window.innerHeight * 0.75 && msgRect.bottom > 0) {
          messageSec.classList.add('is-inview');
        }
      }

      if (theme === 'dark') {
        document.body.classList.remove('theme-light');
        document.body.classList.add('theme-dark');
      } else {
        document.body.classList.remove('theme-dark');
        document.body.classList.add('theme-light');
      }

      // 03 HISTORY 구간에서는 우측 플로팅 // INDEX 네비를 완전히 숨기고 전용 < 버튼으로 호출
      const isHistoryNow = id === 'sec-history';
      document.body.classList.toggle('is-history-active', isHistoryNow);
      if (!isHistoryNow && document.body.classList.contains('is-history-nav-open')) {
        document.body.classList.remove('is-history-nav-open');
        const navRevealBtn = document.getElementById('historyNavRevealBtn');
        if (navRevealBtn) {
          navRevealBtn.setAttribute('aria-expanded', 'false');
          navRevealBtn.setAttribute('aria-label', 'ナビゲーションを開く');
          const glyph = navRevealBtn.querySelector('.history-nav-reveal-glyph');
          if (glyph) glyph.textContent = '<';
        }
      }

      let activeItem = null;
      this.navEditorialItems.forEach((item) => {
        if (item.getAttribute('data-target') === id) {
          item.classList.add('is-active');
          activeItem = item;
        } else {
          item.classList.remove('is-active');
        }
      });

      if (this.navProgressBar && activeItem && navTrack) {
        const trackRect = navTrack.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const offsetTop = itemRect.top - trackRect.top;

        this.navProgressBar.style.top = `${offsetTop}px`;
        this.navProgressBar.style.height = `${itemRect.height}px`;
      }
    };

    let navRafPending = false;
    const scheduleUpdateActiveSection = () => {
      if (navRafPending) return;
      navRafPending = true;
      window.requestAnimationFrame(() => {
        navRafPending = false;
        updateActiveSection();
      });
    };

    window.addEventListener('scroll', scheduleUpdateActiveSection, { passive: true });
    window.addEventListener('resize', scheduleUpdateActiveSection, { passive: true });
    updateActiveSection();
  }

  setupHistoryScopeDial() {
    const section = document.getElementById('sec-history');
    const arcItemsWrap = document.getElementById('historyArcItems');

    const bgLayer = document.getElementById('historyWideBgLayer');
    const wideImg = document.getElementById('historyWideImg');
    const wideFallback = document.getElementById('historyWideFallback');
    const fallbackKicker = document.getElementById('wideFallbackKicker');
    const fallbackYear = document.getElementById('wideFallbackYear');

    const copyWrap = document.getElementById('historyWideCopy');
    const badgeEl = document.getElementById('historyWideBadge');
    const periodEl = document.getElementById('historyWidePeriod');
    const eventsCountEl = document.getElementById('historyWideEventsCount');
    const titleEl = document.getElementById('historyWideTitle');
    const summaryEl = document.getElementById('historyWideSummary');
    const yearCounterEl = document.getElementById('historyYearCounter');
    const detailOpenBtn = document.getElementById('historyDetailOpenBtn');
    const ctaLabelPc = document.getElementById('historyCtaLabelPc');
    const ctaLabelSp = document.getElementById('historyCtaLabelSp');
    const navRevealBtn = document.getElementById('historyNavRevealBtn');

    // Stage 2: 지그재그 가로 타임라인 모달 요소
    const modal = document.getElementById('historyZigzagModal');
    const modalBackdrop = document.getElementById('zzModalBackdrop');
    const modalCloseBtn = document.getElementById('zzModalCloseBtn');
    const modalTitle = document.getElementById('zzModalTitle');
    const modalSubtitle = document.getElementById('zzModalSubtitle');
    const modalYearTabs = Array.from(document.querySelectorAll('.zz-year-tab'));
    const modalCount = document.getElementById('zzModalCount');
    const scrollViewport = document.getElementById('zzScrollViewport');
    const scrollTrack = document.getElementById('zzScrollTrack');
    const scrollPrevBtn = document.getElementById('zzScrollPrevBtn');
    const scrollNextBtn = document.getElementById('zzScrollNextBtn');

    if (!section || !arcItemsWrap || !modal || !scrollTrack) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad2 = (n) => String(n).padStart(2, '0');

    // 2021〜2026 公式ヒストリー年表データ（全6年間・34トピック — メイン概要＋詳細ジグザグタイムライン完全収録）
    const HISTORY_ARCHIVE_DATA = [
      {
        year: '2021',
        badge: '2021 — 1ST YEAR',
        period: '2021.09 – 2021.11',
        archiveLabel: '2021 ARCHIVE // 創設期（4 EVENTS）',
        headline: 'チーム創設と新たな挑戦の始まり',
        summary: '秋田の株式会社S2が日本初のシニアプロeスポーツチームを発足。平均年齢69歳の1期生8名が基礎訓練から挑み、国内外メディアの注目を集めた原点の一年。',
        heroImageUrl: './img/21活動/history_2021.webp',
        heroPosition: 'center 52%',
        events: [
          {
            month: 'SEPTEMBER',
            monthNum: '09.21',
            tag: 'FOUNDING',
            title: '日本初のシニアプロeスポーツチーム発足',
            description: '秋田県秋田市のIT企業・株式会社S2（エスツー）が「孫にも一目置かれる存在」をスローガンに、日本初となるシニアプロeスポーツチームの創設を発表。',
            imageUrl: './img/21活動/2021_01.webp'
          },
          {
            month: 'OCTOBER',
            monthNum: '10',
            tag: '1ST GEN',
            isPressNote: true,
            pressOutlet: '1期創設メンバー8名',
            pressCategory: 'FOUNDING ROSTER // TRAINING',
            pressBadge: '平均年齢69歳',
            title: '1期創設メンバー8名合流＆基礎訓練スタート',
            description: '60代〜70代の創設メンバー8名（平均年齢69歳）が集結。PCの基本操作やマウス・キーボード操作の基礎から一歩ずつプロへの道を歩み始める。'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11',
            tag: 'DOMESTIC PRESS',
            isPressNote: true,
            pressOutlet: '4Gamer・ファミ通・秋田魁新報',
            pressCategory: 'DOMESTIC MEDIA // PRESS',
            pressBadge: '国内主要媒体掲載',
            title: '4Gamer・ファミ通・秋田魁新報など国内主要媒体で多数掲載',
            description: '地元紙・秋田魁新報をはじめ、国内主要ゲームメディア（4Gamer、ファミ通等）で創設インタビューが相次ぎ掲載され、全国から大きな注目を集める。'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11',
            tag: 'GLOBAL PRESS',
            isPressNote: true,
            pressOutlet: 'SCMP・Kotaku',
            pressCategory: 'GLOBAL MEDIA // TRAINING',
            pressBadge: '海外メディア注目',
            title: '初期タイトル訓練開始と海外メディアからの注目',
            description: '『Fortnite』『Apex Legends』等で本格的な練習を開始。創設直後から香港SCMPやKotakuなど海外主要メディアにも「日本初のシニアプロチーム」として紹介される。'
          }
        ]
      },
      {
        year: '2022',
        badge: '2022 — 2ND YEAR',
        period: '2022.09 // 1ST ANNIVERSARY',
        archiveLabel: '2022 ARCHIVE // 基盤構築期（2 EVENTS）',
        headline: '創設1周年を迎え、主力タイトル『VALORANT』へ本格転向',
        summary: '発足1周年の節目に、チーム連携と戦略性が求められるタクティカルFPS『VALORANT』を主力タイトルに確定。世界基準の競技シーンへ向けた新たな挑戦が幕を開ける。',
        heroImageUrl: '',
        heroTypoVisual: {
          kicker: '2022.09 // 1ST ANNIVERSARY',
          prefix: 'SHIFT TO',
          main: 'VALORANT',
          sub: 'TACTICAL FPS ERA — MATAGI SNIPERS'
        },
        events: [
          {
            month: 'SEPTEMBER',
            monthNum: '09',
            tag: 'VALORANT',
            isPressNote: true,
            pressOutlet: 'VALORANT転向',
            pressCategory: 'MAIN TITLE // TACTICAL FPS',
            pressBadge: '本格戦術練習',
            title: '主力タイトル『VALORANT』へ転向＆本格戦術練習スタート',
            description: '創設1周年を節目に、チーム単位の連携と戦略が鍵を握るタクティカルFPS『VALORANT』を主力タイトルに確定。本格的な戦術研究とスクリム（練習試合）へ突入。'
          },
          {
            month: 'SEPTEMBER',
            monthNum: '09',
            tag: '1ST ANNIV.',
            isPressNote: true,
            pressOutlet: '創設1周年記念',
            pressCategory: 'SPECIAL PROGRAM // INTERVIEW',
            pressBadge: '特別番組配信',
            title: '創設1周年記念特別番組＆メンバーインタビュー公開',
            description: 'チーム発足1周年を記念した特別番組を配信。激動の1年を駆け抜けた創設メンバーたちの挑戦の軌跡と本音インタビューを公開し、全国へ発信。'
          }
        ]
      },
      {
        year: '2023',
        badge: '2023 — 3RD YEAR',
        period: '2023.03 – 2023.09',
        archiveLabel: '2023 ARCHIVE // 対外拡張期（3 EVENTS）',
        headline: '初の自主主催大会「マタギスナイパーズカップ」開催',
        summary: 'チームの長年の目標だった初の自主主催大会「マタギスナイパーズカップ」を開催し、全国の若年層プレイヤーとの世代を超えた対戦を実現。内閣官房「冬のDigi田甲子園」本選進出・政府事例集掲載や「ゆるe」出演など、対外的な実績を大きく広げた。',
        heroImageUrl: './img/23活動/2023_03.webp',
        heroTone: 'light',
        heroPosition: 'center 42%',
        events: [
          {
            month: 'MARCH',
            monthNum: '03',
            tag: 'DIGIDEN',
            isPressNote: true,
            pressOutlet: '冬のDigi田甲子園',
            pressCategory: '内閣官房 // 政府事例集掲載',
            pressBadge: '本選進出・9位',
            title: '内閣官房「冬のDigi田甲子園」本選進出＆政府事例集掲載',
            description: 'デジタル技術を活用した地域活性化の優良事例として秋田県代表で出場。全国172事例中インターネット投票9位を記録し、政府の優良事例集に掲載される。'
          },
          {
            month: 'MARCH',
            monthNum: '03.26',
            tag: 'YURU-E',
            title: '世代間交流eスポーツイベント「ゆるe」参加',
            description: '年齢や経験を問わず誰もが気軽に参加できるeスポーツ交流イベント「ゆるe」に出演し、来場者との対戦・体験を通じてシニアeスポーツの魅力を発信。',
            imageUrl: './img/23活動/2023_01.webp'
          },
          {
            month: 'SEPTEMBER',
            monthNum: '09.09',
            tag: 'TOURNAMENT',
            title: '初の自主主催大会「マタギスナイパーズカップ」開催',
            description: 'チームの長年の目標だった公式大会を自ら主催。全国の若年層プレイヤーを迎え、世代の壁を超えた白熱の対戦と交流を実現。',
            imageUrl: './img/23活動/2023_02.webp'
          }
        ]
      },
      {
        year: '2024',
        badge: '2024 — 4TH YEAR',
        period: '2024.01 – 2024.11',
        archiveLabel: '2024 ARCHIVE // 社会発信・公益活動（5 EVENTS）',
        headline: '北広島福祉会キャリアパス支援研修に登壇・講演',
        summary: '社会福祉法人北広島福祉会の研修事業に招かれ、福祉・介護分野とシニアeスポーツの可能性について講演。Xでの439万回再生バイラル、秋田県警の防犯啓発、韓国MBC取材など活動の幅を大きく広げた。',
        heroImageUrl: './img/24活動/2024_05.jpg',
        heroTone: 'light',
        heroPosition: 'center 34%',
        events: [
          {
            month: 'JANUARY',
            monthNum: '01',
            tag: '4.39M VIEWS',
            isPressNote: true,
            pressOutlet: '439万回再生突破',
            pressCategory: 'X（旧Twitter） // VIRAL',
            pressBadge: 'SNS話題',
            title: 'X（旧Twitter）プレイ動画が439万回再生を突破',
            description: '公式アカウントに投稿した『VALORANT』クラッチ（逆転）プレイ動画が439万回超の再生を記録。年齢を超えたスーパープレイが日本全国で爆発的な話題に。'
          },
          {
            month: 'JUNE',
            monthNum: '06',
            tag: 'NATIONAL NETWORK',
            isPressNote: true,
            pressOutlet: '全国シニア交流戦',
            pressCategory: 'NATIONAL NETWORK // MATCH',
            pressBadge: '交流戦拡大',
            title: '東京・大阪・福岡など国内他地域シニアチームと交流戦拡大',
            description: '全国各地に誕生したシニアeスポーツチームとの交流戦を積極的に展開し、日本のシニアeスポーツシーン全体の活性化を牽引。'
          },
          {
            month: 'AUGUST',
            monthNum: '08.26',
            tag: 'PUBLIC SAFETY',
            title: '秋田県警察協力・サイバー犯罪予防キャンペーン出演',
            description: 'メンバー自らがSNS詐欺・サイバー犯罪予防の啓発映像に出演。秋田市・大仙市のデジタルサイネージで放映され、地域社会への公益活動を展開。',
            imageLayout: 'collage',
            images: [
              './img/24活動/2024_01.webp',
              './img/24活動/2024_02.webp'
            ]
          },
          {
            month: 'SEPTEMBER',
            monthNum: '09.29',
            tag: 'MBC DOCU',
            title: '韓国公共放送「MBCドキュプライム」現地取材・出演',
            description: '韓国の公共放送局MBCのドキュメンタリー番組「MBCドキュプライム」による現地取材を受け出演。日本のシニアeスポーツの先駆者として海外へ発信。',
            imageUrl: './img/24活動/2024_03.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.08',
            tag: 'WELFARE LECTURE',
            title: '北広島福祉会「令和6年度キャリアパス支援研修事業」登壇',
            description: '社会福祉法人北広島福祉会主催の「令和6年度キャリアパス支援研修事業」に招かれ、福祉・介護分野とシニアeスポーツの可能性について講演・交流を実施。',
            imageUrl: './img/24活動/2024_04.webp'
          }
        ]
      },
      {
        year: '2025',
        badge: '2025 — 5TH YEAR',
        period: '2025.02 – 2025.12',
        archiveLabel: '2025 ARCHIVE // 全国遠征・国際交流（14 EVENTS）',
        headline: '「GAME ON! SHIZUOKA 2025」ゲスト出演・全国遠征',
        summary: '静岡県で開催された大型eスポーツイベント「GAME ON！SHIZUOKA 2025」に招待参加し、エキシビション対戦やトークステージで会場を盛り上げた。シンガポール国際交流戦や男鹿ナマハゲロックフェス、NHKラジオ出演など全国へ活動を広げた飛躍の一年。',
        heroImageUrl: './img/25活動/2025_15.webp',
        heroPosition: 'center 32%',
        events: [
          {
            month: 'FEBRUARY',
            monthNum: '02.23',
            tag: 'GUEST EVENT',
            isPressNote: true,
            pressOutlet: '日本薬科大学eスポーツDAY',
            pressCategory: 'SPECIAL GUEST // EVENT',
            pressBadge: 'ゲスト出演',
            title: '「日本薬科大学eスポーツDAY」スペシャルゲスト出演',
            description: '日本薬科大学主催の「日本薬科大学eスポーツDAY」に特別ゲストとして出演し、多彩な出演者とともにエキシビション企画・世代間交流イベントに参加。'
          },
          {
            month: 'MARCH',
            monthNum: '03.14',
            tag: 'RADIO',
            title: 'ラジオ番組「キミッシーの人物漫遊記！わくわくラジオ」出演',
            description: 'ラジオ番組「キミッシーの人物漫遊記！わくわくラジオ」にゲスト出演し、シニアプロeスポーツチームとしての活動秘話や挑戦への思いをトーク形式で発信。',
            imageUrl: './img/25活動/2025_01.webp'
          },
          {
            month: 'MAY',
            monthNum: '05.04',
            tag: 'ABS AKITA',
            title: 'ABS秋田放送「なんてったって日曜はスポーツ」出演',
            description: '地元・ABS秋田放送のスポーツ番組「なんてったって日曜はスポーツ」に出演し、秋田発のシニアプロアスリートとしての活動や競技への取り組みを紹介。',
            imageUrl: './img/25活動/2025_02.webp'
          },
          {
            month: 'MAY',
            monthNum: '05.10',
            tag: 'AGE-WELL',
            title: '「Age-Well AKITA」イベント参加・シニアeスポーツ体験実施',
            description: '秋田県内のエイジウェル推進プロジェクト「Age-Well AKITA」に参加し、体験・交流プログラムを通じてシニア世代の新たなチャレンジを発信。',
            imageUrl: './img/25活動/2025_03.webp'
          },
          {
            month: 'MAY',
            monthNum: '05.25',
            tag: 'INTL MATCH',
            title: 'シンガポール「Old Guards of the Straits」との国際交流戦を実施',
            description: 'シンガポールのシニアeスポーツチーム「Old Guards of the Straits」とオンライン国際親善マッチを実施。国境を超えたシニアプレイヤー同士の交流を実現。',
            imageUrl: './img/25活動/2025_04.webp'
          },
          {
            month: 'JUNE',
            monthNum: '06.21',
            tag: 'OKAYAMA',
            title: '「Digital Academy in OKAYAMA」ゲスト出演・交流イベント参加',
            description: '岡山県で開催された「Digital Academy in OKAYAMA」に特別ゲストとして参加し、トークセッションやエキシビション対戦を通じてシニアeスポーツの魅力を発信。',
            imageUrl: './img/25活動/2025_05.webp'
          },
          {
            month: 'JULY',
            monthNum: '07.26',
            tag: 'NAMAHAGE FES',
            title: '「男鹿ナマハゲロックフェスティバル」出展・対戦イベント実施',
            description: '秋田県を代表する大型野外音楽フェス「男鹿ナマハゲロックフェスティバル」に特別参加し、来場者とのeスポーツ対戦・体験企画を通じて世代を超えた交流を実現。',
            images: ['./img/25活動/2025_06.webp', './img/25活動/2025_07.webp']
          },
          {
            month: 'SEPTEMBER',
            monthNum: '09.15',
            tag: 'NHK RADIO',
            title: 'NHKラジオ特別番組「ゲーム実況者と語る夜」に出演',
            description: 'NHKラジオの特別番組「ゲーム実況者と語る夜」にゲスト出演し、人気ゲーム実況者とともに世代を超えたゲームの魅力やチームの活動を全国に向けて発信。',
            imageUrl: './img/25活動/2025_08.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.06',
            tag: 'CITY COUNCIL',
            title: '千葉県市川市議会議員団による活動視察を受け入れ',
            description: '千葉県市川市議会議員団がチーム拠点を訪問し、シニアeスポーツを通じた介護予防・地域活性化の取り組みについて視察および意見交換を実施。',
            imageUrl: './img/25活動/2025_09.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.08',
            tag: 'ESPORTS 2DAYS',
            title: '「eスポーツ2days 2025 プレイベント」出演・対戦交流会実施',
            description: '「eスポーツ2days 2025」のプレイベントに参加し、エキシビションマッチや体験交流を通じて幅広い世代にシニアeスポーツの魅力を発信。',
            imageUrl: './img/25活動/2025_10.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.24',
            tag: 'SUNSHINE',
            title: '「SUNSHINE eスポーツフェスタ2025」ゲスト出演',
            description: '「SUNSHINE eスポーツフェスタ2025」にゲスト出演し、ステージイベントや対戦企画を通じて会場の来場者と熱い交流を展開。',
            imageUrl: './img/25活動/2025_11.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.30',
            tag: 'AGE-WELL',
            title: '「Age-Well AKITA」ステージ登壇・交流企画参加',
            description: '春に続き「Age-Well AKITA」に継続参加し、超高齢社会におけるシニアeスポーツの社会的意義と実践事例を発信。',
            imageUrl: './img/25活動/2025_12.webp'
          },
          {
            month: 'DECEMBER',
            monthNum: '12.06',
            tag: 'SUMMIT',
            title: '「シニアeスポーツサミット」登壇・セッション参加',
            description: '「シニアeスポーツサミット」に登壇し、パイオニアチームとしてのこれまでの歩みや今後の展望についてパネルディスカッションを実施。',
            imageUrl: './img/25活動/2025_13.webp'
          },
          {
            month: 'DECEMBER',
            monthNum: '12.13',
            tag: 'SHIZUOKA',
            title: '「GAME ON！SHIZUOKA 2025」ゲスト出演・遠征参加',
            description: '静岡県で開催された大型eスポーツイベント「GAME ON！SHIZUOKA 2025」に招待参加し、エキシビション対戦やトークステージで会場を盛り上げた。',
            imageUrl: './img/25活動/2025_14.webp'
          }
        ]
      },
      {
        year: '2026',
        badge: '2026 — 5TH ANNIVERSARY',
        period: '2026.01 – 2026.11',
        archiveLabel: '2026 ARCHIVE // 5周年・世界舞台（20 EVENTS）',
        headline: '国内主要メディア・TGS登壇＆シンガポール世界遠征',
        summary: '新春特集や東京eスポーツフェスタから、テレビ朝日・NHK WORLD国際放送、高知工科大学との実証実験、東京ゲームショウ2026登壇を経て、シンガポール「Silver Showdown 2026」で初の海外遠征を達成。',
        heroImageUrl: './img/26活動/2026_19.webp',
        events: [
          {
            month: 'JANUARY',
            monthNum: '01.02',
            tag: 'FISTBUMP',
            title: 'eスポーツ専門メディア「FISTBUMP」新春特集インタビュー掲載',
            description: 'eスポーツ専門メディア「FISTBUMP」の取材を受け、5年目を迎えるシニアプロeスポーツチームの歩みと新たな挑戦が新春企画として特集。',
            imageUrl: './img/26活動/2026_01.webp'
          },
          {
            month: 'JANUARY',
            monthNum: '01.09',
            tag: 'TOKYO FESTA',
            title: '「東京eスポーツフェスタ2026」出展・ステージイベント参加',
            description: '東京ビッグサイトで開催された「東京eスポーツフェスタ2026」に参加し、世代を超えた対戦企画やステージプログラムを通じてシニアeスポーツの魅力を発信。',
            imageUrl: './img/26活動/2026_02.webp'
          },
          {
            month: 'JANUARY',
            monthNum: '01.30',
            tag: 'PRESS',
            isPressNote: true,
            pressOutlet: 'ニッキン',
            pressCategory: '金融総合専門紙 // 記事掲載',
            title: '金融総合専門紙「ニッキン」に代表インタビュー掲載',
            description: '金融業界専門紙「ニッキン」にて、シニアeスポーツ事業を通じた地域活性化と新たなコミュニティ創出の取り組みが掲載。'
          },
          {
            month: 'FEBRUARY',
            monthNum: '02.14',
            tag: 'MAGAZINE',
            isPressNote: true,
            pressOutlet: '婦人公論',
            pressCategory: 'ライフスタイル誌 // 記事掲載',
            title: '雑誌「婦人公論」にインタビュー記事掲載',
            description: '中央公論新社のライフスタイル誌「婦人公論」にて、シニア世代がプロとして挑戦し続ける日常とチームの絆が特集。'
          },
          {
            month: 'FEBRUARY',
            monthNum: '02.20',
            tag: 'ARROWS LAB',
            title: 'DENBA連携企画にて「アローズラボ」を訪問・測定体験',
            description: 'DENBAとのコラボレーション企画の一環としてスポーツ科学測定施設「アローズラボ」を訪問し、選手のフィジカル・認知コンディション計測を実施。',
            imageUrl: './img/26活動/2026_03.webp'
          },
          {
            month: 'FEBRUARY',
            monthNum: '02.21',
            tag: 'ROHTO CM',
            title: 'ロート製薬「ロートV5アクトビジョン」インフォマーシャル広告出演',
            description: 'ロート製薬のアイケア製品インフォマーシャル広告撮影に参加。プロeスポーツに挑むシニア世代の代表として出演。',
            imageUrl: './img/26活動/2026_04.webp'
          },
          {
            month: 'MARCH',
            monthNum: '03.10',
            tag: 'CIVIC PRIDE',
            title: '地域創生メディア「CIVIC PRIDE® ポータルサイト」特集掲載',
            description: '秋田発のシニアプロeスポーツチームとして、地域への誇りや多世代交流を生み出す取り組みが特集記事として公開。',
            imageUrl: './img/26活動/2026_05.webp'
          },
          {
            month: 'MARCH',
            monthNum: '03.12',
            tag: 'TV ASAHI',
            title: 'テレビ朝日「林修の今知りたいでしょ！」番組協力・出演',
            description: '全国ネット番組「林修の今知りたいでしょ！」にて、シニアプロeスポーツチームとしての活動や健康・脳活性化への取り組みが紹介。',
            imageUrl: './img/26活動/2026_06.webp'
          },
          {
            month: 'MAY',
            monthNum: '05.07',
            tag: 'NEWSPAPER',
            isPressNote: true,
            pressOutlet: '東京新聞',
            pressCategory: '新聞紙面 // 記事掲載',
            title: '「東京新聞」にチーム活動記事が掲載',
            description: '「東京新聞」紙面にて、年齢にとらわれず挑戦を続けるシニアeスポーツ選手の活躍と社会的意義が紹介。'
          },
          {
            month: 'MAY',
            monthNum: '05.26',
            tag: 'RESEARCH',
            title: '高知工科大学との共同研究・実証実験に協力',
            description: '高知工科大学（ジョン助教）による研究実験にチームとして参加し、シニア世代におけるeスポーツの有効性検証に協力。',
            images: ['./img/26活動/2026_07.webp', './img/26活動/2026_08.webp']
          },
          {
            month: 'JUNE',
            monthNum: '06.03',
            tag: 'GLOBAL TV',
            title: 'ロシアTV局による来社取材・特集番組放送',
            description: '海外メディアとしてロシアのテレビ局がチーム拠点を訪問取材。日本の先進的なシニアeスポーツ文化として現地で放送（2026年8月27日放送）。',
            imageUrl: './img/26活動/2026_09.webp'
          },
          {
            month: 'JUNE',
            monthNum: '06.23',
            tag: 'NHK WORLD',
            title: 'NHK WORLD-JAPAN「Science View」取材・国際放送出演',
            description: '国際放送番組「Science View」の取材を受け、シニアeスポーツの取り組みや選手の挑戦が世界に向けて発信。',
            imageUrl: './img/26活動/2026_10.webp'
          },
          {
            month: 'JULY',
            monthNum: '07.14',
            tag: 'YOUTUBE',
            title: 'YouTube番組「おとなeスポーツアカデミー」出演',
            description: 'YouTubeチャンネル「おとなeスポーツアカデミー」に出演し、シニア世代ならではのプレイスタイルや楽しみ方を紹介。',
            imageUrl: './img/26活動/2026_11.webp',
            linkUrl: 'https://youtu.be/OZ8Y1YaCg1c?si=lvRnoe3Uvtl9yN7I',
            linkLabel: 'YouTube動画を見る'
          },
          {
            month: 'AUGUST',
            monthNum: '08.01',
            tag: 'CAMPUS SCRIM',
            title: 'ノースアジア大学「高杉祭」内エキシビションスクリム開催',
            description: 'ノースアジア大学の大学祭「高杉祭」内イベントとしてエキシビションマッチを実施し、現役大学生との世代を超えた対戦交流を実現。',
            imageUrl: './img/26活動/2026_12.webp'
          },
          {
            month: 'AUGUST',
            monthNum: '08.29',
            tag: 'KEIGO STAGE',
            title: '「KEIGO COLLECTION」ステージイベント出演',
            description: '「KEIGO COLLECTION」に出演し、ファッションやカルチャーと融合した新たなシニア世代の魅力を発信。',
            images: ['./img/26活動/2026_13.webp', './img/26活動/2026_14.webp']
          },
          {
            month: 'SEPTEMBER',
            monthNum: '09.17',
            tag: 'TGS 2026',
            title: '「東京ゲームショウ2026（TGS2026）」出展・ステージ登壇',
            description: '国内最大級のゲームイベント「東京ゲームショウ2026」に参加し、ブースイベントやエキシビションを通じて国内外の来場者と交流。',
            imageUrl: './img/26活動/2026_15.webp'
          },
          {
            month: 'OCTOBER',
            monthNum: '10.05',
            tag: 'AGE-WELL',
            title: '「Age-Well Conference 2026」登壇・セッション参加',
            description: '超高齢社会の新たな価値創造をテーマとした「Age-Well Conference 2026」に参加し、eスポーツを通じたエイジウェル実践事例を発信。',
            imageUrl: './img/26活動/2026_16.webp'
          },
          {
            month: 'OCTOBER',
            monthNum: '10.22',
            tag: 'STEELSERIES',
            title: 'SteelSeries 新製品発表記念パーティー招待参加',
            description: 'パートナーブランドであるSteelSeriesの新製品発表記念パーティーに公式招待を受け参加。',
            imageUrl: './img/26活動/2026_17.webp'
          },
          {
            month: 'OCTOBER',
            monthNum: '10.27',
            tag: 'VALORANT',
            title: '「VALORANT SEASON 2026 ACT6 LAUNCH PARTY」参加',
            description: '「VALORANT SEASON 2026 ACT6」公式ローンチパーティーに参加し、コミュニティや関係者との交流を実施。',
            imageUrl: './img/26活動/2026_18.webp'
          },
          {
            month: 'NOVEMBER',
            monthNum: '11.13',
            tag: 'SINGAPORE',
            title: 'シンガポール「Silver Showdown 2026」日本代表として遠征参加',
            description: '日本・シンガポール外交関係樹立60周年記念事業およびシンガポールサイバースポーツ協会（SCOGA）主催の国家規模アクティブエイジングイベント「Silver Showdown 2026」に招聘され、初の海外遠征・国際交流試合を達成。',
            images: ['./img/26活動/2026_19.webp', './img/26活動/2026_20.webp']
          }
        ]
      }
    ];

    let activeYearIdx = 0;
    let scrollTicking = false;
    let waitingForGestureEnd = false;
    let lastStepTime = 0;
    let entryGraceUntil = 0;
    let lastWheelEventTime = 0;
    let prevAbsDelta = 0;
    let wheelAccum = 0;
    let suppressScrollSyncUntil = 0;
    let navAnchorJumpingUntil = 0;
    let wasPinned = false;
    let lastSectionTop = section.getBoundingClientRect().top;
    const totalYears = HISTORY_ARCHIVE_DATA.length;
    const isDesktopSticky = () => window.innerWidth >= 960;

    const stickyVp = section.querySelector('.history-sticky-viewport');
    const heroSlideImgs = [];
    const heroSlideFailed = new Array(totalYears).fill(false);

    const MS_SYMBOL_SVG = `
      <svg class="history-typo-symbol" viewBox="0 0 163.33 63.09" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path fill="#A83897" d="M20.97,60.45c-.46.24-.65.8-.41,1.26l.44.87c.24.46.8.65,1.26.41l37.65-19.18-3.11-1.59-35.84,18.23Z"/>
        <path fill="#A83897" d="M125.81,10.23c.46-.24.65-.8.41-1.26l-.44-.87c-.24-.46-.8-.65-1.26-.41l-23.12,11.78,3.12,1.61,21.29-10.85Z"/>
        <path fill="#A83897" d="M142.75,0l-6.54,5.78-2.17,1.1-5.99,2.28c.41-.21.69-1.1.31-1.84h0c-.38-.74-1.26-1.04-1.67-.83l5.37-3.51,2.17-1.1,8.52-1.89"/>
        <path fill="#FFFFFF" d="M13.02,37.88l-.68-6.7-4.52,7.23-4.5-7.16-.65,6.63H0l1.8-13.56,6.04,9.57,6.02-9.55,1.82,13.55h-2.65Z"/>
        <path fill="#FFFFFF" d="M28.85,37.88l-1.15-2.43h-5.99l-1.15,2.43h-2.76l6.91-13.79,6.91,13.79h-2.78ZM24.7,29.19l-1.97,4.19h3.98l-2.01-4.19Z"/>
        <path fill="#FFFFFF" d="M35.83,37.88v-10.96h-3.89v-2.23h10.28v2.23h-3.91v10.96h-2.48Z"/>
        <path fill="#FFFFFF" d="M53.58,37.88l-1.15-2.43h-5.99l-1.15,2.43h-2.76l6.91-13.79,6.91,13.79h-2.78ZM49.42,29.19l-1.97,4.19h3.98l-2.01-4.19Z"/>
        <path fill="#FFFFFF" d="M64.63,32.87v-2.16h5.94c0,5.62-3.25,7.47-6.37,7.47-4.07,0-7.38-3-7.38-6.83,0-4.05,3.07-6.98,7.14-6.98,3.23,0,5.01,1.62,5.11,1.73l-1.22,1.87c-.09-.12-1.47-1.36-3.86-1.36-2.78,0-4.54,2.02-4.54,4.71,0,2.44,1.94,4.63,4.77,4.63,2.01,0,3.61-1.36,3.75-3.07h-3.33Z"/>
        <path fill="#FFFFFF" d="M73.5,37.88v-13.22h2.48v13.22h-2.48Z"/>
        <path fill="#FFFFFF" d="M85.35,34.51c.68.63,1.92,1.43,3.4,1.43,1.34,0,2.06-.63,2.06-1.59,0-2.79-5.87-2.36-5.87-6.39,0-2.36,2.11-3.61,4.31-3.61,2.04,0,3.49,1.26,3.75,1.54l-1.2,1.85c-.68-.68-1.64-1.17-2.53-1.17s-1.75.38-1.75,1.29c0,2.32,5.92,1.8,5.92,6.46,0,2.04-1.8,3.86-4.89,3.86-1.9,0-3.79-1.13-4.5-1.89l1.29-1.78Z"/>
        <path fill="#FFFFFF" d="M99.06,29.82l.03,8.07h-2.48l.04-13.58,9.71,8.78-.02-8.41h2.48l-.04,13.7-9.72-8.55Z"/>
        <path fill="#FFFFFF" d="M112.67,37.88v-13.22h2.48v13.22h-2.48Z"/>
        <path fill="#FFFFFF" d="M119.03,37.88v-13.22h2.95c3.32,0,5.73,1,5.73,4.26,0,2.64-1.68,4.38-5.27,4.38h-.93v4.57h-2.48ZM122.38,31.06c1.82,0,2.71-.82,2.71-2.13,0-1.2-.77-2.01-2.43-2.01h-1.15v4.14h.87Z"/>
        <path fill="#FFFFFF" d="M130.7,37.87v-13.18h7.86v2.23h-5.38v2.85h4.33v2.25h-4.33v3.6h5.92v2.25h-8.4Z"/>
        <path fill="#FFFFFF" d="M149.94,37.88l-4.96-4.92h-.26v4.92h-2.48v-13.22h2.72c2.55,0,5.95.51,5.95,4.07,0,2.5-1.45,3.56-3.18,4l5.62,5.15h-3.42ZM145.56,30.71c1.87,0,2.74-.65,2.74-1.96,0-1.1-.79-1.83-2.67-1.83h-.91v3.79h.84Z"/>
        <path fill="#FFFFFF" d="M155.23,34.51c.68.63,1.92,1.43,3.4,1.43,1.34,0,2.06-.63,2.06-1.59,0-2.79-5.87-2.36-5.87-6.39,0-2.36,2.11-3.61,4.31-3.61,2.04,0,3.49,1.26,3.75,1.54l-1.2,1.85c-.68-.68-1.64-1.17-2.53-1.17s-1.75.38-1.75,1.29c0,2.32,5.92,1.8,5.92,6.46,0,2.04-1.8,3.86-4.89,3.86-1.9,0-3.79-1.13-4.5-1.89l1.29-1.78Z"/>
      </svg>
    `;

    // 6개 연도 대표 이미지를 초기 로드 시점에 미리 GPU 텍스처로 디코딩해 두고, 전환 시 src 교체·리플로우 없이 슬라이드만 실행
    if (bgLayer && wideImg) {
      HISTORY_ARCHIVE_DATA.forEach((item, idx) => {
        if (!item.heroImageUrl && item.heroTypoVisual) {
          const typoEl = document.createElement('div');
          typoEl.className = `history-wide-slide history-wide-typo-slide ${idx === 0 ? 'is-active' : 'is-below'}`;
          typoEl.setAttribute('aria-hidden', 'true');
          typoEl.innerHTML = `
            <div class="history-typo-stage">
              ${MS_SYMBOL_SVG}
              <span class="history-typo-kicker">${item.heroTypoVisual.kicker}</span>
              <div class="history-typo-headline">
                <span class="history-typo-prefix">${item.heroTypoVisual.prefix}</span>
                <span class="history-typo-main">${item.heroTypoVisual.main}</span>
              </div>
              <span class="history-typo-rule"></span>
              <span class="history-typo-sub">${item.heroTypoVisual.sub}</span>
            </div>
          `;
          heroSlideFailed[idx] = false;
          bgLayer.insertBefore(typoEl, wideFallback || null);
          heroSlideImgs.push(typoEl);
          return;
        }
        const imgEl = idx === 0 ? wideImg : document.createElement('img');
        imgEl.className = `history-wide-slide ${idx === 0 ? 'is-active' : 'is-below'}`;
        imgEl.alt = `${item.year} ${item.headline}`;
        imgEl.decoding = 'async';
        imgEl.loading = 'eager';
        if (item.heroPosition) {
          imgEl.style.objectPosition = item.heroPosition;
        }
        imgEl.addEventListener('error', () => {
          heroSlideFailed[idx] = true;
          imgEl.style.display = 'none';
          if (idx === activeYearIdx && wideFallback) {
            wideFallback.classList.add('is-shown');
          }
        });
        imgEl.addEventListener('load', () => {
          if (imgEl.naturalWidth > 0) {
            heroSlideFailed[idx] = false;
            imgEl.style.display = 'block';
            if (typeof imgEl.decode === 'function') {
              imgEl.decode().catch(() => {});
            }
            if (idx === activeYearIdx && wideFallback) {
              wideFallback.classList.remove('is-shown');
            }
          }
        });
        if (!item.heroImageUrl) {
          heroSlideFailed[idx] = true;
          imgEl.style.display = 'none';
          if (idx > 0) {
            bgLayer.insertBefore(imgEl, wideFallback || null);
          } else {
            imgEl.removeAttribute('src');
          }
          heroSlideImgs.push(imgEl);
          return;
        }
        const encodedHeroUrl = encodeURI(item.heroImageUrl);
        if (idx > 0) {
          imgEl.src = encodedHeroUrl;
          bgLayer.insertBefore(imgEl, wideFallback || null);
        } else {
          if (imgEl.getAttribute('src') !== encodedHeroUrl) {
            imgEl.src = encodedHeroUrl;
          }
          if (imgEl.complete && imgEl.naturalWidth > 0 && typeof imgEl.decode === 'function') {
            imgEl.decode().catch(() => {});
          }
        }
        heroSlideImgs.push(imgEl);
      });
    }

    // 특정 연도의 스크롤 좌표 계산 (PC 스티키 모드 전용: 0.00 / 0.20 / 0.40 / 0.60 / 0.80 / 1.00 균등 매핑)
    const getScrollYForYear = (idx) => {
      const clamped = Math.max(0, Math.min(totalYears - 1, idx));
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = totalYears > 1 ? clamped / (totalYears - 1) : 0;
      return sectionTop + progress * scrollable;
    };

    // 중요: html { scroll-behavior: smooth; } 와의 충돌을 막기 위해 반드시 behavior: 'instant' 사용 (450ms 지연·버벅임 원천 제거)
    const syncWindowScrollToYear = (idx, smooth = false) => {
      if (!isDesktopSticky()) return;
      const targetY = getScrollYForYear(idx);
      suppressScrollSyncUntil = performance.now() + (smooth ? 420 : 80);
      window.scrollTo({
        top: targetY,
        behavior: smooth && !prefersReducedMotion ? 'smooth' : 'instant'
      });
    };

    // 좌측 끝 밀착 곡선 연도 다이얼 / 모바일 가로 탭 버튼 생성 (2021 ~ 2025-26)
    arcItemsWrap.innerHTML = '';
    const yearDialButtons = HISTORY_ARCHIVE_DATA.map((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'option';
      btn.className = 'history-arc-item';
      btn.dataset.yearIndex = String(idx);
      btn.innerHTML = `<span class="history-arc-idx">${pad2(idx + 1)}</span><span>${item.year}</span>`;
      btn.addEventListener('click', () => {
        selectYear(idx, true);
        if (isDesktopSticky()) {
          syncWindowScrollToYear(idx, true);
        }
      });
      arcItemsWrap.appendChild(btn);
      return btn;
    });

    // 좌측 연도 다이얼 중앙 스냅 정렬 (PC: 활성 연도 + 위/아래 1개 총 최대 3개, 과한 스케일/회전 없이 차분하게 전환)
    const positionYearArcDial = () => {
      const desktopMode = isDesktopSticky();
      const radius = 230;
      const stepAngle = 24;

      yearDialButtons.forEach((btn, idx) => {
        const delta = idx - activeYearIdx;
        const isActive = delta === 0;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');

        if (!desktopMode) {
          btn.style.transform = '';
          btn.style.opacity = '';
          btn.style.pointerEvents = '';
          btn.style.visibility = '';
          btn.removeAttribute('aria-hidden');
          btn.tabIndex = 0;
          return;
        }

        const isVisibleIn3Slot = Math.abs(delta) <= 1;
        const deg = delta * stepAngle;
        const rad = (deg * Math.PI) / 180;
        const x = (Math.cos(rad) - 1) * radius * 0.42;
        const y = Math.sin(rad) * radius;
        const tilt = deg * 0.14;
        const scale = isActive ? 1 : isVisibleIn3Slot ? 0.86 : 0.78;
        const opacity = isActive ? 1 : isVisibleIn3Slot ? 0.46 : 0;

        btn.style.transform = `translate3d(${x.toFixed(1)}px, calc(-50% + ${y.toFixed(1)}px), 0) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(2)})`;
        btn.style.opacity = String(opacity);
        btn.style.pointerEvents = isVisibleIn3Slot ? 'auto' : 'none';
        btn.style.visibility = isVisibleIn3Slot ? 'visible' : 'hidden';
        btn.tabIndex = isVisibleIn3Slot ? 0 : -1;
        if (isVisibleIn3Slot) {
          btn.removeAttribute('aria-hidden');
        } else {
          btn.setAttribute('aria-hidden', 'true');
        }
      });
    };

    const selectYear = (yearIdx, animate = true) => {
      const clamped = Math.max(0, Math.min(totalYears - 1, yearIdx));
      if (animate && clamped === activeYearIdx) return;
      activeYearIdx = clamped;

      const data = HISTORY_ARCHIVE_DATA[clamped];
      positionYearArcDial();

      if (badgeEl) badgeEl.textContent = data.badge;
      if (periodEl) periodEl.textContent = data.period;
      if (eventsCountEl) eventsCountEl.textContent = `${pad2(data.events.length)} EVENTS`;
      if (titleEl) titleEl.textContent = data.headline;
      if (summaryEl) summaryEl.textContent = data.summary;
      if (yearCounterEl) yearCounterEl.textContent = `${pad2(clamped + 1)} / ${pad2(totalYears)}`;
      if (ctaLabelPc) ctaLabelPc.textContent = `${data.year}年の活動記録を見る（全${data.events.length}件）`;
      if (ctaLabelSp) ctaLabelSp.textContent = `活動詳細を見る（全${data.events.length}件）`;
      if (fallbackKicker) fallbackKicker.textContent = data.badge;
      if (fallbackYear) fallbackYear.textContent = data.year;

      if (stickyVp) {
        stickyVp.classList.toggle('is-light-hero', data.heroTone === 'light');
      }
      if (bgLayer) {
        bgLayer.classList.toggle('is-contain-fit', data.heroFit === 'contain');
        bgLayer.classList.toggle('is-no-anim', !animate || prefersReducedMotion);
      }

      // 사전 디코딩된 6개 GPU 슬라이드 레이어 클래스만 교체 (src 변경/재디코딩/리플로우 0회)
      heroSlideImgs.forEach((imgEl, i) => {
        imgEl.classList.toggle('is-active', i === clamped);
        imgEl.classList.toggle('is-above', i < clamped);
        imgEl.classList.toggle('is-below', i > clamped);
      });

      if (wideFallback) {
        wideFallback.classList.toggle('is-shown', Boolean(heroSlideFailed[clamped]));
      }
    };

    // PC 스티키 모드 전용: 자연스럽게 sticky(top:0)에 도달한 뒤에만 내부 트랙 동기화 (사전 순간이동 제거)
    const syncYearWithScroll = () => {
      scrollTicking = false;
      if (!isDesktopSticky()) return;

      const now = performance.now();
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const isPinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;

      if (window.scrollY <= 2 && now < suppressScrollSyncUntil) {
        suppressScrollSyncUntil = 0;
        navAnchorJumpingUntil = 0;
      }

      if (now < suppressScrollSyncUntil) {
        wasPinned = isPinned;
        lastSectionTop = rect.top;
        return;
      }

      // 이미 sticky가 화면 top:0에 자연스럽게 붙은 뒤 최초 진입 순간에만 보이지 않는 트랙 좌표를 2021(상단)/2026(하단)으로 조용히 맞춤 (화면 순간이동 0px)
      if (isPinned && !wasPinned && now >= navAnchorJumpingUntil) {
        const enteredFromAbove = lastSectionTop > 1;
        const enteredFromBelow = lastSectionTop < -scrollable - 1;
        if (enteredFromAbove) {
          wasPinned = true;
          lastSectionTop = 0;
          wheelAccum = 0;
          waitingForGestureEnd = true;
          lastStepTime = now;
          entryGraceUntil = now + 260;
          selectYear(0, false);
          syncWindowScrollToYear(0, false);
          return;
        }
        if (enteredFromBelow) {
          wasPinned = true;
          lastSectionTop = -scrollable;
          wheelAccum = 0;
          waitingForGestureEnd = true;
          lastStepTime = now;
          entryGraceUntil = now + 260;
          selectYear(totalYears - 1, false);
          syncWindowScrollToYear(totalYears - 1, false);
          return;
        }
      }

      wasPinned = isPinned;
      lastSectionTop = rect.top;

      const rawProgress = -rect.top / scrollable;
      const scrollYProgress = Math.max(0, Math.min(1, rawProgress));
      const mappedIdx = Math.max(0, Math.min(totalYears - 1, Math.round(scrollYProgress * (totalYears - 1))));
      if (mappedIdx !== activeYearIdx) {
        selectYear(mappedIdx, true);
      }
    };

    const onWindowScroll = () => {
      if (!isDesktopSticky()) return;
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(syncYearWithScroll);
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });

    // PC 전용: 사전 점프 없이 자연 진입 + 트랙패드 관성 감쇠 물리 감지(1스와이프 = 무조건 1년, 마우스 휠도 즉각 반응)
    window.addEventListener('wheel', (e) => {
      if (!isDesktopSticky()) return;
      if (modal.classList.contains('is-open')) return;
      const absDelta = Math.abs(e.deltaY);
      if (absDelta < 2) return;

      const now = performance.now();
      if (now < navAnchorJumpingUntil) return;

      const rect = section.getBoundingClientRect();
      const isPinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;

      // 섹션이 화면 top:0에 자연스럽게 붙기 전(rect.top > 1)에는 절대 가로채거나 순간이동시키지 않음
      if (!isPinned) {
        wheelAccum = 0;
        prevAbsDelta = absDelta;
        lastWheelEventTime = now;
        return;
      }

      // 방금 자연스럽게 sticky(top:0)에 진입한 첫 휠 이벤트 처리 (화면 이동 없이 2021/2026 안착)
      if (!wasPinned) {
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        wasPinned = true;
        wheelAccum = 0;
        waitingForGestureEnd = true;
        lastStepTime = now;
        entryGraceUntil = now + 260;
        lastWheelEventTime = now;
        prevAbsDelta = absDelta;
        if (lastSectionTop > 1) {
          lastSectionTop = 0;
          selectYear(0, false);
          syncWindowScrollToYear(0, false);
          e.preventDefault();
          return;
        }
        if (lastSectionTop < -scrollable - 1) {
          lastSectionTop = -scrollable;
          selectYear(totalYears - 1, false);
          syncWindowScrollToYear(totalYears - 1, false);
          e.preventDefault();
          return;
        }
      }

      const gap = now - lastWheelEventTime;
      lastWheelEventTime = now;

      // 1) 최초 진입 유예(260ms) 동안은 경계 탈출 포함 모든 관성을 흡수
      if (now < entryGraceUntil) {
        e.preventDefault();
        wheelAccum = 0;
        prevAbsDelta = absDelta;
        return;
      }

      // 2) 경계 탈출 검사보다 먼저 관성 종료 여부를 판별!
      //    (2025→2026 또는 2022→2021 강한 스와이프의 잔여 관성이 2026/2021을 건너뛰고 바로 다음 섹션으로 넘어가는 현상 차단)
      if (waitingForGestureEnd) {
        const elapsed = now - lastStepTime;
        const isDistinctPause = gap >= 75 && elapsed >= 200;
        const isFreshSwipeSpike = elapsed >= 260 && absDelta >= 22 && absDelta > prevAbsDelta * 1.55;
        const isSafetyExpired = elapsed >= 1100;

        if (isDistinctPause || isFreshSwipeSpike || isSafetyExpired) {
          waitingForGestureEnd = false;
          wheelAccum = 0;
        } else {
          e.preventDefault();
          wheelAccum = 0;
          prevAbsDelta = absDelta;
          return;
        }
      }

      const dir = e.deltaY > 0 ? 1 : -1;
      const nextIdx = activeYearIdx + dir;

      // 3) 이전 스와이프 관성이 완전히 끝난 뒤 새로 굴린 입력일 때만 2021 상향 / 2026 하향 섹션 통과 허용
      if (nextIdx < 0 || nextIdx >= totalYears) {
        wheelAccum = 0;
        prevAbsDelta = absDelta;
        return;
      }

      // 섹션 내부 연도 전환 중에는 기본 스크롤 차단
      e.preventDefault();
      prevAbsDelta = absDelta;

      // 방향이 바뀌면 누적치 초기화
      if ((wheelAccum > 0 && e.deltaY < 0) || (wheelAccum < 0 && e.deltaY > 0)) {
        wheelAccum = 0;
      }
      wheelAccum += e.deltaY;

      // 56px 임계치 도달 시 정확히 1칸만 이동하고, 해당 스와이프의 잔여 관성이 끝날 때까지 대기
      if (Math.abs(wheelAccum) < 56) return;

      wheelAccum = 0;
      waitingForGestureEnd = true;
      lastStepTime = now;
      selectYear(nextIdx, true);
      syncWindowScrollToYear(nextIdx, false);
    }, { passive: false });

    // Stage 2: 수직 에디토리얼 포스터 연혁 모달 렌더링 (순백 배경 + 중앙 #8B2A7D 스파인 + 대형 2단 숫자 + 좌우 교차 사진/텍스트)
    const renderZigzagModalYear = (yearIdx) => {
      const clampedYear = Math.max(0, Math.min(totalYears - 1, yearIdx));
      const yearData = HISTORY_ARCHIVE_DATA[clampedYear];
      if (!yearData) return;

      if (modalTitle) modalTitle.textContent = yearData.archiveLabel;
      if (modalSubtitle) modalSubtitle.textContent = yearData.headline;
      if (modalCount) modalCount.textContent = `${pad2(yearData.events.length)} EVENTS`;

      modalYearTabs.forEach((tab, idx) => {
        const isActive = idx === clampedYear;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      scrollTrack.innerHTML = '';

      const yearShort = String(yearData.year).slice(-2);

      yearData.events.forEach((ev, idx) => {
        const isOdd = idx % 2 === 0;
        const imageList = Array.isArray(ev.images) && ev.images.length
          ? ev.images
          : (ev.imageUrl ? [ev.imageUrl] : []);
        const isPressOnly = Boolean(ev.isPressNote || !imageList.length);

        const item = document.createElement('article');
        item.className = `zz-item ${isOdd ? 'is-odd' : 'is-even'}${isPressOnly ? ' is-press-only' : ''}`;
        item.dataset.eventIndex = String(idx);

        // 중앙 #8B2A7D 스파인 2단 대형 숫자 (상단: 월 2자리, 하단: 일자 또는 연도 2자리)
        const numParts = String(ev.monthNum).split('.');
        const topDigits = numParts[0].slice(0, 2);
        const bottomDigits = numParts[1] ? numParts[1].slice(0, 2) : yearShort;

        const spineCell = document.createElement('div');
        spineCell.className = 'zz-spine-cell';
        spineCell.innerHTML = `
          <div class="zz-stacked-num" aria-label="${yearData.year}.${ev.monthNum}">
            <span>${topDigits}</span>
            <span>${bottomDigits}</span>
          </div>
        `;

        // 사진 컬럼 (단일/다중 풀컬러 사진 또는 이미지 없는 신문·잡지 게재 전용 미니 프레스 카드)
        const photoCol = document.createElement('div');
        photoCol.className = 'zz-photo-col';

        if (isPressOnly) {
          const pressCard = document.createElement('div');
          pressCard.className = 'zz-press-plaque';
          pressCard.innerHTML = `
            <span class="zz-press-meta">${ev.pressCategory || 'MEDIA COVERAGE // PRINT'}</span>
            <strong class="zz-press-outlet">${ev.pressOutlet || ev.tag}</strong>
            <span class="zz-press-note">${ev.pressBadge || '記事掲載'}</span>
          `;
          photoCol.appendChild(pressCard);
        } else {
          const isCollage = ev.imageLayout === 'collage' && imageList.length > 1;
          const container = imageList.length > 1 ? document.createElement('div') : photoCol;
          if (imageList.length > 1) {
            container.className = isCollage ? 'zz-photo-collage' : 'zz-photo-multi';
            photoCol.appendChild(container);
          }

          imageList.forEach((entry, photoIdx) => {
            const rawUrl = typeof entry === 'string' ? entry : entry.url;
            const fitMode = typeof entry === 'string' ? ev.imageFit : (entry.fit || ev.imageFit);
            const photoCard = document.createElement('div');
            const collageRole = isCollage ? (photoIdx === 0 ? ' is-collage-wide' : ' is-collage-portrait') : '';
            photoCard.className = `zz-photo-card${fitMode === 'contain' ? ' is-contain-photo' : ''}${collageRole}`;
            const altSuffix = imageList.length > 1 ? ` (${photoIdx + 1}/${imageList.length})` : '';
            photoCard.innerHTML = `
              <img src="${encodeURI(rawUrl)}" alt="${yearData.year}.${ev.monthNum} ${ev.title}${altSuffix}" loading="lazy" />
              <div class="zz-photo-pending">
                <strong>${yearData.year}.${ev.monthNum} // ${ev.tag}</strong>
                <span>OFFICIAL ARCHIVE — PHOTO SLOT</span>
              </div>
            `;
            const imgEl = photoCard.querySelector('img');
            const pendingEl = photoCard.querySelector('.zz-photo-pending');
            if (imgEl && pendingEl) {
              const showPending = () => {
                imgEl.style.display = 'none';
                pendingEl.classList.add('is-shown');
              };
              if (imgEl.complete && imgEl.naturalWidth === 0) showPending();
              imgEl.addEventListener('error', showPending);
            }
            container.appendChild(photoCard);
          });
        }

        // 텍스트 컬럼 (블랙 키커 + 굵은 #8B2A7D 타이틀 + 차콜 본문 + 선택적 외부 링크)
        const textCol = document.createElement('div');
        textCol.className = 'zz-text-col';

        const kickerEl = document.createElement('span');
        kickerEl.className = 'zz-kicker';
        kickerEl.textContent = `${yearData.year}.${ev.monthNum} // ${ev.tag}`;

        const headingEl = document.createElement('h4');
        headingEl.textContent = ev.title;

        const descEl = document.createElement('p');
        descEl.textContent = ev.description;

        textCol.appendChild(kickerEl);
        textCol.appendChild(headingEl);
        textCol.appendChild(descEl);

        if (ev.linkUrl) {
          const extLink = document.createElement('a');
          extLink.className = 'zz-ext-link';
          extLink.href = ev.linkUrl;
          extLink.target = '_blank';
          extLink.rel = 'noopener noreferrer';
          extLink.innerHTML = `<span>▶ ${ev.linkLabel || '関連リンクを見る'}</span><span aria-hidden="true">↗</span>`;
          textCol.appendChild(extLink);
        }

        // 은은한 초대형 배경 워터마크
        const watermarkEl = document.createElement('span');
        watermarkEl.className = 'zz-row-watermark';
        watermarkEl.setAttribute('aria-hidden', 'true');
        watermarkEl.textContent = ev.tag;

        item.appendChild(watermarkEl);
        item.appendChild(photoCol);
        item.appendChild(spineCell);
        item.appendChild(textCol);
        scrollTrack.appendChild(item);
      });

      if (scrollViewport) {
        scrollViewport.scrollTop = 0;
      }
    };

    const isModalOpen = () => modal.classList.contains('is-open');

    const openZigzagModal = () => {
      renderZigzagModalYear(activeYearIdx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-detail-modal-open');
      document.documentElement.style.overflow = 'hidden';
    };

    const closeZigzagModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-detail-modal-open');
      document.documentElement.style.overflow = '';
    };

    // 03 HISTORY 전용 우측 < 네비 호출/닫기 토글
    const setHistoryNavOpen = (open) => {
      document.body.classList.toggle('is-history-nav-open', open);
      if (navRevealBtn) {
        navRevealBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        navRevealBtn.setAttribute('aria-label', open ? 'ナビゲーションを閉じる' : 'ナビゲーションを開く');
        const glyph = navRevealBtn.querySelector('.history-nav-reveal-glyph');
        if (glyph) glyph.textContent = open ? '>' : '<';
      }
    };
    if (navRevealBtn) {
      navRevealBtn.addEventListener('click', () => {
        const isOpen = document.body.classList.contains('is-history-nav-open');
        setHistoryNavOpen(!isOpen);
      });
    }
    document.querySelectorAll('a[href^="#"]').forEach((anchorLink) => {
      anchorLink.addEventListener('click', (e) => {
        const href = anchorLink.getAttribute('href');
        navAnchorJumpingUntil = performance.now() + 2500;
        setHistoryNavOpen(false);
        if (href === '#') {
          e.preventDefault();
          suppressScrollSyncUntil = performance.now() + 2500;
          if (isModalOpen()) closeZigzagModal();
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? 'instant' : 'smooth'
          });
        }
      });
    });

    if (detailOpenBtn) {
      detailOpenBtn.addEventListener('click', openZigzagModal);
    }
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeZigzagModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeZigzagModal);

    modalYearTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        selectYear(idx, true);
        renderZigzagModalYear(idx);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (!isModalOpen()) return;
      if (e.key === 'Escape') {
        closeZigzagModal();
      } else if (e.key === 'ArrowRight') {
        const nextY = Math.min(totalYears - 1, activeYearIdx + 1);
        selectYear(nextY, true);
        renderZigzagModalYear(nextY);
      } else if (e.key === 'ArrowLeft') {
        const prevY = Math.max(0, activeYearIdx - 1);
        selectYear(prevY, true);
        renderZigzagModalYear(prevY);
      }
    });

    window.addEventListener('resize', () => {
      positionYearArcDial();
      syncYearWithScroll();
    }, { passive: true });

    selectYear(0, false);
    syncYearWithScroll();
  }

  setupRosterInterviewSelector() {
    const rosterTrack = document.getElementById('ivRosterGrid');
    const viewport = document.getElementById('ivSlantedViewport');
    const divisionWrap = document.getElementById('ivDivisionFilters');
    const showcase = document.getElementById('ivSlashShowcase');
    const speechPointer = document.getElementById('ivSpeechPointer');
    const prevBtn = document.getElementById('ivCarouselPrev');
    const nextBtn = document.getElementById('ivCarouselNext');
    const counterEl = document.getElementById('ivCarouselCounter');
    const badgeEl = document.getElementById('ivShowcaseBadge');
    const nameEl = document.getElementById('ivShowcaseName');
    const catchEl = document.getElementById('ivShowcaseCatch');
    const qaListEl = document.getElementById('ivShowcaseQaList');
    const tagTextEl = document.getElementById('ivShowcaseTagText');

    if (!rosterTrack || !viewport || !showcase || !qaListEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad2 = (n) => String(n).padStart(2, '0');

    // 확장 가능한 선수 인터뷰 배열:
    // 기본 4명 동시 노출 · 5명 이상 추가 시 자동으로 1명씩 가로 슬라이드(‹ / ›)가 활성화됩니다.
    const ROSTER_INTERVIEWS = [
      {
        id: 'player-hiro',
        num: 'HUNTER #01',
        code: '#01',
        division: 'SENIOR',
        mono: 'HB',
        name: 'ひろ　Boo',
        catchphrase: '「諦めない背中を、次の世代へ見せ続ける。」',
        portraitUrl: './img/ひろBoo_prof.webp',
        cutoutUrl: './img/ひろBoo_prof.webp',
        cutoutPos: 'center top',
        cutoutScale: 0.98,
        tagBar: '#01 COLLECTED // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. 5年間で最も印象に残る瞬間は？',
            a: 'A. 初めて公式戦で勝利を掴んだ瞬間、仲間と声を上げて喜び合った記憶が今も鮮明です。'
          },
          {
            q: 'Q. ファンの皆様へ一言',
            a: 'A. 年齢を言い訳にせず、これからも一撃必殺の精神で戦い抜きます。'
          }
        ]
      },
      {
        id: 'player-mark25',
        num: 'HUNTER #02',
        code: '#02',
        division: 'SENIOR',
        mono: 'M25',
        name: 'mark25',
        catchphrase: '「一撃に懸ける、ベテランの静かなる闘志。」',
        portraitUrl: './img/mark25_prof.webp',
        cutoutUrl: './img/mark25_prof.webp',
        cutoutPos: 'center top',
        cutoutScale: 1.05,
        tagBar: '#02 COLLECTED // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. チーム結成からの一番の変化は？',
            a: 'A. 毎日のエイム練習が生活の張りになり、若いコーチ陣との会話で心まで若返りました。'
          },
          {
            q: 'Q. ファンの皆様へ一言',
            a: 'A. 画面越しに届く温かい声援が、引き金を引く最大の力になっています。'
          }
        ]
      },
      {
        id: 'player-nagi',
        num: 'HUNTER #03',
        code: '#03',
        division: 'SENIOR',
        mono: 'NG',
        name: 'NAGI',
        catchphrase: '「挑戦し続ける限り、年齢はただの数字。」',
        portraitUrl: './img/NAGI_prof.webp',
        cutoutUrl: './img/NAGI_prof.webp',
        cutoutPos: 'center top',
        cutoutScale: 0.94,
        tagBar: '#03 COLLECTED // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. eスポーツの魅力とは？',
            a: 'A. 孫世代の若者たちと対等なルールで真剣勝負ができる、唯一無二の舞台であることです。'
          },
          {
            q: 'Q. ファンの皆様へ一言',
            a: 'A. 5周年は通過点。さらなる高みを目指して狩りを続けます。'
          }
        ]
      },
      {
        id: 'player-caitsith',
        num: 'HUNTER #04',
        code: '#04',
        division: 'SENIOR',
        mono: 'CS',
        name: 'CaitSith',
        catchphrase: '「仲間のカバーがあるから、前へ踏み出せる。」',
        portraitUrl: './img/CaitSith_prof.webp',
        cutoutUrl: './img/CaitSith_prof.webp',
        cutoutPos: 'center top',
        cutoutScale: 0.98,
        tagBar: '#04 COLLECTED // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. 試合中に心がけていることは？',
            a: 'A. どんな劣勢でも冷静に状況を報告し、チーム全員で活路を切り開くことです。'
          },
          {
            q: 'Q. ファンの皆様へ一言',
            a: 'A. 秋田の雪山のように揺るぎない結束で、これからも皆様に感動をお届けします。'
          }
        ]
      },
      {
        id: 'player-slot-05',
        num: 'HUNTER #05',
        code: '#05',
        division: 'SENIOR',
        mono: '05',
        name: 'MEMBER #05',
        isPlaceholder: true,
        catchphrase: '「インタビュー公開準備中 — COMING SOON」',
        portraitUrl: './img/player_05.jpg',
        cutoutUrl: './img/player_05_cutout.png',
        tagBar: '#05 SLOT // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. インタビュー準備中',
            a: 'A. 追加メンバーのプロフィール写真および5周年記念インタビューは近日公開予定です。'
          }
        ]
      },
      {
        id: 'player-slot-06',
        num: 'HUNTER #06',
        code: '#06',
        division: 'SENIOR',
        mono: '06',
        name: 'MEMBER #06',
        isPlaceholder: true,
        catchphrase: '「インタビュー公開準備中 — COMING SOON」',
        portraitUrl: './img/player_06.jpg',
        cutoutUrl: './img/player_06_cutout.png',
        tagBar: '#06 SLOT // MATAGI SNIPERS ROSTER',
        qa: [
          {
            q: 'Q. インタビュー準備中',
            a: 'A. 追加メンバーのプロフィール写真および5周年記念インタビューは近日公開予定です。'
          }
        ]
      }
    ];

    let activeDivision = 'ALL';
    let filteredRoster = ROSTER_INTERVIEWS.slice();
    let activeIdx = 0;
    let cardElements = [];
    let cardSlots = [];

    const normalizeLogicalIdx = (idx) => {
      const len = filteredRoster.length;
      return len ? ((idx % len) + len) % len : 0;
    };

    // 중앙 스포트라이트 구조: 활성 선수가 항상 정중앙(50%)에 위치하므로 말풍선 꼬리도 정중앙 정렬
    const updateSpeechPointer = () => {
      if (!speechPointer || !showcase) return;
      speechPointer.style.left = '50%';
    };

    // 프로 e스포츠 상반신 컷아웃 실루엣 SVG (원+반원 아이콘 제거 · 실제 누끼 PNG 교체 전까지 고품질 인물 컷아웃 슬롯 유지)
    const buildProBustSvg = (variantIdx, uniqueKey = variantIdx) => {
      const uid = `ivBust${variantIdx}_${uniqueKey}`;
      const variants = [
        // 0: 클래식 베테랑 프로 저지 포즈 (정면 안정 스탠스 + 카라/어깨 라인 + 림라이트)
        `
        <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="${uid}Skin" x1="130" y1="26" x2="130" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F6DFD2" />
              <stop offset="62%" stop-color="#DEB49F" />
              <stop offset="100%" stop-color="#B98772" />
            </linearGradient>
            <linearGradient id="${uid}Suit" x1="50" y1="145" x2="215" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#3C2942" />
              <stop offset="52%" stop-color="#1E1724" />
              <stop offset="100%" stop-color="#110E16" />
            </linearGradient>
            <linearGradient id="${uid}Rim" x1="130" y1="20" x2="130" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F6D8F0" stop-opacity="0.9" />
              <stop offset="45%" stop-color="#D87AC8" stop-opacity="0.45" />
              <stop offset="100%" stop-color="#8B2A7D" stop-opacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M22 320 L34 218 C39 183 68 164 102 156 L112 146 L148 146 L158 156 C192 164 221 183 226 218 L238 320 Z" fill="url(#${uid}Suit)" />
          <path d="M98 158 L130 228 L162 158 L149 148 L130 184 L111 148 Z" fill="#F4F1F6" fill-opacity="0.92" />
          <path d="M88 160 L124 238 L108 242 L74 176 Z" fill="#8B2A7D" fill-opacity="0.88" />
          <path d="M172 160 L136 238 L152 242 L186 176 Z" fill="#6D2062" fill-opacity="0.88" />
          <path d="M113 128 L147 128 L149 156 C140 166 120 166 111 156 Z" fill="url(#${uid}Skin)" />
          <path d="M93 74 C93 42 108 24 130 24 C152 24 167 42 167 74 C167 104 152 134 130 138 C108 134 93 104 93 74 Z" fill="url(#${uid}Skin)" />
          <path d="M89 72 C88 38 106 18 132 18 C158 18 173 36 171 69 C165 55 154 45 138 43 C118 41 102 49 89 72 Z" fill="#2A2430" />
          <path d="M98 78 L123 78 L121 91 L100 91 Z M137 78 L162 78 L160 91 L139 91 Z M123 82 L137 82" stroke="#1E1824" stroke-width="2.6" stroke-linejoin="round" fill="rgba(255,255,255,0.16)" />
          <path d="M34 218 C39 183 68 164 102 156 M226 218 C221 183 192 164 158 156" stroke="url(#${uid}Rim)" stroke-width="2" />
        </svg>`,
        // 1: 헤드셋 착용 에임 마스터 포즈 (약간 비스듬한 어깨 각도 + 스튜디오 헤드셋)
        `
        <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="${uid}Skin" x1="130" y1="24" x2="130" y2="156" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F2D7C7" />
              <stop offset="64%" stop-color="#D5A992" />
              <stop offset="100%" stop-color="#AE7D68" />
            </linearGradient>
            <linearGradient id="${uid}Jersey" x1="40" y1="150" x2="225" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#35243C" />
              <stop offset="55%" stop-color="#191420" />
              <stop offset="100%" stop-color="#0E0C14" />
            </linearGradient>
          </defs>
          <path d="M18 320 L32 212 C38 176 72 158 106 152 L114 142 L152 142 L162 152 C196 160 224 180 230 218 L244 320 Z" fill="url(#${uid}Jersey)" />
          <path d="M52 214 L118 168 L132 198 L68 252 Z" fill="#8B2A7D" fill-opacity="0.72" />
          <path d="M168 160 L216 210 L204 238 L156 184 Z" fill="#A83897" fill-opacity="0.52" />
          <path d="M104 148 C118 176 146 176 160 148 L150 140 L114 140 Z" fill="#120F18" stroke="#D87AC8" stroke-width="2" />
          <path d="M115 126 L149 126 L151 154 C140 164 124 164 113 154 Z" fill="url(#${uid}Skin)" />
          <path d="M94 74 C94 40 110 22 132 22 C154 22 169 40 169 74 C169 105 154 134 132 138 C110 134 94 105 94 74 Z" fill="url(#${uid}Skin)" />
          <path d="M91 68 C92 34 109 16 134 16 C159 16 174 34 173 68 C164 49 149 42 131 43 C112 44 100 52 91 68 Z" fill="#3B3542" />
          <path d="M84 74 C84 32 104 12 132 12 C160 12 180 32 180 74" stroke="#221A28" stroke-width="7" stroke-linecap="round" />
          <rect x="78" y="68" width="16" height="36" rx="7" fill="#2A2031" stroke="#D87AC8" stroke-width="2" />
          <rect x="170" y="68" width="16" height="36" rx="7" fill="#2A2031" stroke="#D87AC8" stroke-width="2" />
          <path d="M86 102 C92 118 106 122 122 120" stroke="#D87AC8" stroke-width="2.5" stroke-linecap="round" />
        </svg>`,
        // 2: 어그레시브 팀 재킷 포즈 (하이 칼라 + 사선 브랜드 스트라이프)
        `
        <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="${uid}Skin" x1="130" y1="22" x2="130" y2="154" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F5DDD0" />
              <stop offset="65%" stop-color="#DAAFA0" />
              <stop offset="100%" stop-color="#B18273" />
            </linearGradient>
            <linearGradient id="${uid}Coat" x1="36" y1="148" x2="226" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#402C47" />
              <stop offset="50%" stop-color="#211828" />
              <stop offset="100%" stop-color="#120E18" />
            </linearGradient>
          </defs>
          <path d="M20 320 L34 208 C40 174 70 156 104 150 L114 138 L148 138 L158 150 C192 156 222 174 228 208 L242 320 Z" fill="url(#${uid}Coat)" />
          <path d="M130 158 L130 320" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
          <path d="M62 178 L112 222 L106 254 L46 206 Z" fill="#8B2A7D" fill-opacity="0.82" />
          <path d="M198 178 L148 222 L154 254 L214 206 Z" fill="#A83897" fill-opacity="0.65" />
          <path d="M100 142 L114 136 L130 166 L146 136 L160 142 L152 172 L130 186 L108 172 Z" fill="#2A1D32" stroke="#D87AC8" stroke-width="1.6" />
          <path d="M114 122 L146 122 L148 150 C138 160 122 160 112 150 Z" fill="url(#${uid}Skin)" />
          <path d="M94 70 C94 38 110 20 130 20 C150 20 166 38 166 70 C166 102 151 130 130 134 C109 130 94 102 94 70 Z" fill="url(#${uid}Skin)" />
          <path d="M89 66 C87 30 107 14 132 14 C157 14 173 30 171 64 C160 44 147 38 128 40 C110 42 99 48 89 66 Z" fill="#27212E" />
        </svg>`,
        // 3: 침착한 오더/서포터 실루엣 (스마트 블레이저 + V넥 이너 + 단정한 보브/미디엄 라인)
        `
        <svg class="iv-slant-bust-svg" viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="${uid}Skin" x1="130" y1="26" x2="130" y2="158" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F7E2D6" />
              <stop offset="62%" stop-color="#DFB6A3" />
              <stop offset="100%" stop-color="#B98B78" />
            </linearGradient>
            <linearGradient id="${uid}Blazer" x1="48" y1="152" x2="218" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#392840" />
              <stop offset="56%" stop-color="#1D1624" />
              <stop offset="100%" stop-color="#100D16" />
            </linearGradient>
          </defs>
          <path d="M26 320 L40 218 C45 184 72 164 104 156 L114 148 L146 148 L156 156 C188 164 215 184 220 218 L234 320 Z" fill="url(#${uid}Blazer)" />
          <path d="M104 156 L130 236 L156 156 Z" fill="#F8F5FA" fill-opacity="0.92" />
          <path d="M92 160 L126 244 L112 248 L78 180 Z" fill="#A83897" fill-opacity="0.82" />
          <path d="M168 160 L134 244 L148 248 L182 180 Z" fill="#8B2A7D" fill-opacity="0.85" />
          <path d="M84 78 C84 36 102 18 130 18 C158 18 176 36 176 78 L179 138 C172 146 162 148 152 144 L108 144 C98 148 88 146 81 138 Z" fill="#2A2231" />
          <path d="M115 128 L145 128 L147 156 C138 165 122 165 113 156 Z" fill="url(#${uid}Skin)" />
          <path d="M97 76 C97 44 111 28 130 28 C149 28 163 44 163 76 C163 104 149 132 130 136 C111 132 97 104 97 76 Z" fill="url(#${uid}Skin)" />
          <path d="M94 68 C102 44 116 32 136 30 C152 29 162 38 166 56 C155 44 142 40 126 42 C110 44 101 53 94 68 Z" fill="#2A2231" />
        </svg>`
      ];
      return variants[variantIdx % variants.length];
    };

    // 각 선수의 중앙(0) 기준 상대 슬롯(-2, -1, 0, +1, +2 및 백도어 ±3) 계산
    const computeSlotFor = (idx, centerIdx, moveDir = 1) => {
      const len = filteredRoster.length;
      if (len <= 1) return 0;
      const diff = ((idx - centerIdx) % len + len) % len;
      if (diff === 0) return 0;
      if (diff === 1) return 1;
      if (diff === len - 1) return -1;
      if (len >= 5 && diff === 2) return 2;
      if (len >= 5 && diff === len - 2) return -2;
      // 숨김 백도어 슬롯: 이동 방향 반대로 퇴장(-3/+3)하도록 배치
      return moveDir >= 0 ? -3 : 3;
    };

    const applySpotlightSlots = (newActiveIdx, stepDir = 0, animate = true) => {
      const len = filteredRoster.length;
      if (!len) return;
      const targetIdx = normalizeLogicalIdx(newActiveIdx);
      const nextSlots = filteredRoster.map((_, idx) => computeSlotFor(idx, targetIdx, stepDir >= 0 ? 1 : -1));

      // 뒤쪽에서 반대편으로 건너뛰는 카드가 중앙을 가로지르지 않도록 진입 쪽 백도어(±3)로 무트랜지션 사전 배치
      if (animate && !prefersReducedMotion && stepDir !== 0 && cardSlots.length === len) {
        let needsReflow = false;
        cardElements.forEach((btn, idx) => {
          const prevSlot = cardSlots[idx];
          const nextSlot = nextSlots[idx];
          if (Math.abs(nextSlot - prevSlot) > Math.max(1, Math.abs(stepDir))) {
            const entrySlot = stepDir > 0 ? 3 : -3;
            btn.classList.add('is-instant');
            btn.dataset.slot = String(entrySlot);
            needsReflow = true;
          }
        });
        if (needsReflow) {
          void rosterTrack.offsetWidth;
          cardElements.forEach((btn) => btn.classList.remove('is-instant'));
        }
      } else if (!animate || prefersReducedMotion) {
        cardElements.forEach((btn) => btn.classList.add('is-instant'));
      }

      activeIdx = targetIdx;
      cardSlots = nextSlots;

      cardElements.forEach((btn, idx) => {
        const slot = nextSlots[idx];
        const isPrimary = slot === 0;
        const isVisible = Math.abs(slot) <= 2;
        btn.dataset.slot = String(slot);
        btn.classList.toggle('is-active', isPrimary);
        btn.setAttribute('aria-selected', isPrimary ? 'true' : 'false');
        btn.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
        btn.tabIndex = isPrimary ? 0 : -1;
        if (isPrimary && btn.id) {
          showcase.setAttribute('aria-labelledby', btn.id);
        }
      });

      if (!animate || prefersReducedMotion) {
        void rosterTrack.offsetWidth;
        cardElements.forEach((btn) => btn.classList.remove('is-instant'));
      }

      const player = filteredRoster[activeIdx];
      if (badgeEl) badgeEl.textContent = player.num;
      if (nameEl) nameEl.textContent = player.name;
      if (catchEl) catchEl.textContent = player.catchphrase;
      if (tagTextEl) tagTextEl.textContent = player.tagBar;

      qaListEl.innerHTML = '';
      player.qa.forEach((item) => {
        const block = document.createElement('div');
        block.className = 'iv-showcase-qa-item';

        const qEl = document.createElement('p');
        qEl.className = 'iv-showcase-q';
        qEl.textContent = item.q;

        const aEl = document.createElement('p');
        aEl.className = 'iv-showcase-a';
        aEl.textContent = item.a;

        block.appendChild(qEl);
        block.appendChild(aEl);
        qaListEl.appendChild(block);
      });

      if (counterEl) {
        counterEl.textContent = `${pad2(activeIdx + 1)} / ${pad2(len)}`;
      }
      if (prevBtn) prevBtn.disabled = len <= 1;
      if (nextBtn) nextBtn.disabled = len <= 1;

      updateSpeechPointer();

      if (animate && stepDir !== 0 && !prefersReducedMotion) {
        showcase.classList.remove('is-switching');
        void showcase.offsetWidth;
        showcase.classList.add('is-switching');
      }
    };

    const handleCardClick = (clickedIdx) => {
      if (clickedIdx === activeIdx) return;
      const currentSlot = cardSlots[clickedIdx] || 1;
      applySpotlightSlots(clickedIdx, currentSlot, true);
    };

    const stepSlide = (dir) => {
      if (filteredRoster.length <= 1) return;
      applySpotlightSlots(activeIdx + dir, dir, true);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

    // 모바일/터치 기기 가로 스와이프 1명씩 무한 루프 넘기기 지원
    let touchStartX = 0;
    viewport.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) >= 42) {
        stepSlide(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    const renderRosterGrid = () => {
      filteredRoster = activeDivision === 'ALL'
        ? ROSTER_INTERVIEWS.slice()
        : ROSTER_INTERVIEWS.filter((p) => p.division === activeDivision);

      activeIdx = 0;
      cardSlots = [];
      rosterTrack.innerHTML = '';

      cardElements = filteredRoster.map((player, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.id = `iv-roster-tab-${idx}`;
        btn.className = 'iv-slanted-card';
        btn.dataset.playerId = player.id;
        btn.dataset.logicalIdx = String(idx);
        btn.setAttribute('aria-controls', 'ivSlashShowcase');
        btn.setAttribute('aria-selected', 'false');

        const imgStyle = `--iv-img-pos:${player.cutoutPos || 'center top'};--iv-img-scale:${player.cutoutScale || 1};`;
        const imgMarkup = player.isPlaceholder
          ? ''
          : `<img class="iv-slant-img" src="${encodeURI(player.cutoutUrl)}" alt="${player.name} 選手カットアウト" style="${imgStyle}" loading="eager" decoding="async" />`;

        btn.innerHTML = `
          <span class="iv-slant-cutout-mask">
            <span class="iv-slant-unskew">
              <span class="iv-slant-visual">
                ${imgMarkup}
                <span class="iv-slant-fallback${player.isPlaceholder ? ' is-shown' : ''}" aria-hidden="true">
                  ${buildProBustSvg(idx, idx)}
                </span>
              </span>
            </span>
          </span>
          <span class="iv-slant-nameplate">${player.name}</span>
        `;

        const imgEl = btn.querySelector('.iv-slant-img');
        const fallbackEl = btn.querySelector('.iv-slant-fallback');
        if (imgEl && fallbackEl) {
          const showFallback = () => {
            imgEl.style.display = 'none';
            fallbackEl.classList.add('is-shown');
          };
          imgEl.addEventListener('error', showFallback);
          imgEl.addEventListener('load', () => {
            if (imgEl.naturalWidth > 0) {
              imgEl.style.display = 'block';
              fallbackEl.classList.remove('is-shown');
            }
          });
          if (imgEl.complete && imgEl.naturalWidth === 0) {
            showFallback();
          }
        }

        btn.addEventListener('click', () => handleCardClick(idx));
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepSlide(1);
            if (cardElements[activeIdx]) cardElements[activeIdx].focus({ preventScroll: true });
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepSlide(-1);
            if (cardElements[activeIdx]) cardElements[activeIdx].focus({ preventScroll: true });
          }
        });

        rosterTrack.appendChild(btn);
        return btn;
      });

      applySpotlightSlots(0, 0, false);
    };

    window.addEventListener('resize', () => {
      updateSpeechPointer();
    }, { passive: true });

    // 아카데미 등 다중 디비전 존재 시 자동으로 필터 탭 노출
    const divisions = Array.from(new Set(ROSTER_INTERVIEWS.map((p) => p.division)));
    if (divisionWrap && divisions.length > 1) {
      divisionWrap.hidden = false;
      ['ALL', ...divisions].forEach((divKey) => {
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.role = 'tab';
        tabBtn.className = `iv-div-btn${divKey === activeDivision ? ' is-active' : ''}`;
        tabBtn.textContent = divKey;
        tabBtn.addEventListener('click', () => {
          activeDivision = divKey;
          divisionWrap.querySelectorAll('.iv-div-btn').forEach((b) => {
            b.classList.toggle('is-active', b.textContent === activeDivision);
          });
          renderRosterGrid();
        });
        divisionWrap.appendChild(tabBtn);
      });
    }

    renderRosterGrid();
  }

  setupPartnersAndSupporters() {
    // 파트너 공식 로고 이미지 슬롯 안전 폴백 처리
    const partnerCards = document.querySelectorAll('.partner-slot-card');
    partnerCards.forEach((card) => {
      const img = card.querySelector('.partner-slot-media img');
      const fallback = card.querySelector('.partner-slot-fallback');
      if (!img || !fallback) return;
      const showFallback = () => {
        img.style.display = 'none';
        fallback.classList.add('is-shown');
      };
      if (img.complete && img.naturalWidth === 0) showFallback();
      img.addEventListener('error', showFallback);
    });

    // 후원자 명단 정적 목록 토글
    const toggleBtn = document.getElementById('togglePatronStaticBtn');
    const staticWall = document.getElementById('patronStaticWall');
    if (toggleBtn && staticWall) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = staticWall.hasAttribute('hidden');
        if (isHidden) {
          staticWall.removeAttribute('hidden');
          toggleBtn.setAttribute('aria-expanded', 'true');
          toggleBtn.textContent = '一覧を閉じる −';
        } else {
          staticWall.setAttribute('hidden', '');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.textContent = '全員のお名前を一覧で見る +';
        }
      });
    }
  }

  setupArchiveBoard() {
    const allCards = document.querySelectorAll('.polaroid-card');
    const vaultItems = document.querySelectorAll('.archive-vault-item');
    const lightbox = document.getElementById('archiveLightbox');
    const backdrop = document.getElementById('lightboxBackdrop');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const lbMedia = document.getElementById('lightboxMediaText');
    const openFullBtn = document.getElementById('openFullArchiveBtn');
    const fullModal = document.getElementById('fullArchiveModal');
    const fullBackdrop = document.getElementById('fullModalBackdrop');
    const closeFullBtn = document.getElementById('closeFullArchiveBtn');
    const filterBtns = document.querySelectorAll('.year-filter-btn');

    // 1. 순수 사진 전용 풀뷰 확대 열기
    const openPhotoZoom = (imgEl, fallbackText, altText) => {
      if (!lightbox || !lbMedia) return;
      lbMedia.innerHTML = '';

      if (imgEl) {
        const clonedImg = document.createElement('img');
        clonedImg.src = imgEl.src;
        clonedImg.alt = altText || 'Archive Photo';
        lbMedia.appendChild(clonedImg);
      } else {
        lbMedia.textContent = fallbackText || 'ARCHIVE PHOTO';
      }

      lightbox.removeAttribute('hidden');
    };

    // 보드 위 폴라로이드 9장 클릭 시 확대
    if (lightbox && allCards.length) {
      allCards.forEach((card) => {
        card.addEventListener('click', () => {
          const imgEl = card.querySelector('.polaroid-photo-box img');
          const visualLabel = card.querySelector('.photo-mock-visual')?.textContent || 'ARCHIVE PHOTO';
          openPhotoZoom(imgEl, visualLabel, card.getAttribute('data-photo-title'));
        });
      });

      const closeLightbox = () => lightbox.setAttribute('hidden', '');
      if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
      if (backdrop) backdrop.addEventListener('click', closeLightbox);

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!lightbox.hasAttribute('hidden')) {
            closeLightbox();
          } else if (fullModal && !fullModal.hasAttribute('hidden')) {
            fullModal.setAttribute('hidden', '');
          }
        }
      });
    }

    // 2. 2021–2026 전체 연도별 아카이브 모달 열기/닫기 및 연도 필터 + 내부 사진 확대
    if (openFullBtn && fullModal) {
      openFullBtn.addEventListener('click', () => {
        fullModal.removeAttribute('hidden');
      });

      const closeFullModal = () => fullModal.setAttribute('hidden', '');
      if (closeFullBtn) closeFullBtn.addEventListener('click', closeFullModal);
      if (fullBackdrop) fullBackdrop.addEventListener('click', closeFullModal);

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const year = btn.getAttribute('data-filter-year');
          filterBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');

          vaultItems.forEach((item) => {
            if (year === 'all' || item.getAttribute('data-year') === year) {
              item.removeAttribute('hidden');
            } else {
              item.setAttribute('hidden', '');
            }
          });
        });
      });

      vaultItems.forEach((item) => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
          const imgEl = item.querySelector('.vault-thumb img');
          const visualLabel = item.querySelector('.vault-thumb')?.textContent || 'ARCHIVE PHOTO';
          const titleText = item.querySelector('h4')?.textContent || '';
          openPhotoZoom(imgEl, visualLabel, titleText);
        });
      });
    }
  }
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  new MatagiApp();
});