/**
 * ポートフォリオ設定・作品データ
 * ---------------------------------------------------------------------------
 * 作品の追加・サムネ画像の差し替え・URL変更・開発中枠の表示切替は
 * このファイルを編集するだけで完結します。
 */

window.PORTFOLIO_DATA = {
  /** プロフィール・ヒーロー領域 */
  profile: {
    brandName: "KOUENISHI LAB",
    brandMark: "K",
    eyebrow: "Indie Web Apps & Games",
    catchphrase: "思いついたWebアプリとゲームをAIを利用してつくる実験室。",
    bio: "位置情報ゲーム、カメラ連動の筋トレ応援アプリ、デジタルデトックスタイマーなど、思いついたアイデアを小さく作って公開しています。気になった作品があれば、ぜひそのまま遊んでみてください。",
    copyrightName: "kouenishi"
  },

  /** 公開済み作品（上から順にカード表示されます） */
  works: [
    {
      id: "kokonohitobito",
      title: "『ココノヒトビト』",
      subtitle: "KOKONOHITOBITO",
      description:
        "位置情報連動の箱庭系Webゲーム。822個のSVGパーツと18種のバイオームで、今いる場所だけの小さな世界が広がります。",
      thumbnail: "./assets/images/kokonohitobito.jpg",
      tags: ["Webゲーム", "SVG", "Cloudflare Workers"],
      actions: [
        {
          label: "ブラウザで遊ぶ",
          url: "https://kokonohitobito.kouenishi.workers.dev/",
          primary: true
        }
      ]
    },
    {
      id: "pushup-cheer",
      title: "PUSH-UP CHEER",
      subtitle: "Push-up Tracker PWA",
      description:
        "カメラの顔検出＆加速度センサーで不正を防止する、アメコミ風バイリンガル腕立て伏せ応援PWA。",
      thumbnail: "./assets/images/pushup-cheer.jpg",
      tags: ["PWA", "顔検出", "バイリンガル"],
      actions: [
        {
          label: "アプリを開く",
          url: "https://pushup-cheer.kouenishi.workers.dev/",
          primary: true
        }
      ]
    },
    {
      id: "focusoni",
      title: "『集中鬼』",
      subtitle: "Focusoni",
      description:
        "オフラインで使える妖怪系デジタルデトックスタイマー。スマホを手放して集中したい時間を鬼が見守ります。",
      thumbnail: "./assets/images/focusoni.jpg",
      tags: ["Android", "Web", "デジタルデトックス"],
      actions: [
        {
          label: "itch.io (APK)",
          url: "https://kouenishi.itch.io/focusoni",
          primary: true
        },
        {
          label: "ブラウザ版",
          url: "https://focusoni-browser.kouenishi.workers.dev/",
          primary: false
        }
      ]
    },
    {
      id: "four-limb-ascent",
      title: "『四肢登攀』",
      subtitle: "FOUR-LIMB ASCENT",
      description:
        "指4本を使ってどれだけ早く登れるかを競うクライミングゲーム。隙間時間にサクッと挑めるタイムアタック向け暇つぶしアプリ。",
      thumbnail: "./assets/images/four-limb-ascent.jpg",
      tags: ["Webゲーム", "クライミング", "タイムアタック"],
      actions: [
        {
          label: "ブラウザで遊ぶ",
          url: "https://four-limb.kouenishi.workers.dev/",
          primary: true
        },
        {
          label: "itch.io",
          url: "https://kouenishi.itch.io/four-limb-ascent",
          primary: false
        }
      ]
    }
  ],

  /**
   * 開発中・プロトタイプ枠
   * セクションごと非表示にしたい場合は showWipSection を false にしてください。
   */
  showWipSection: true,
  wipWorks: [
    {
      id: "ukitoki",
      title: "親子トランシーバーアプリ『ウキトキ』",
      status: "開発中",
      description:
        "使っていないスマホを子どもに持たせ、テザリング有効範囲内だけで会話できる親子向けトランシーバーアプリ。",
      tags: ["モバイルアプリ", "テザリング", "親子向け"],
      visible: true
    },
    {
      id: "kozu",
      title: "構図先行型カメラアプリ『kozu』",
      status: "開発中",
      description:
        "その日の構図ガイドラインに沿って撮影できるカメラアプリ。日付で構図が決まるため、世界中の人が同じ構図で撮影します。",
      tags: ["カメラアプリ", "写真", "デイリー構図"],
      visible: true
    }
  ],

  /** スキル・使用技術（控えめ表示） */
  skills: [
    {
      category: "開発・エンジン",
      items: "Unity / Android Studio / HTML・CSS・JS / PHP"
    },
    {
      category: "ホスティング・運用",
      items: "Cloudflare Pages・Workers / Firebase / GitHub Actions"
    },
    {
      category: "AI活用",
      items: "Google AI Studio / ローカルLLM運用 / 画像・動画生成ワークフロー"
    }
  ],

  /** フッター外部リンク（urlが空の項目は自動で非表示になります） */
  links: [
    {
      label: "GitHub",
      url: "https://github.com/koji-ueni"
    },
    {
      label: "itch.io",
      url: "https://kouenishi.itch.io/"
    },
    {
      // X (Twitter) などのSNSリンクを使う場合はURLを入力してください
      label: "X (Twitter)",
      url: ""
    }
  ]
};
