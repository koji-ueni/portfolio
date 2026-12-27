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
    bio: "位置情報ゲーム、AIで動きを判定する筋トレアプリ、デジタルデトックスタイマーなど、思いついたアイデアを小さく作って公開しています。気になった作品があれば、ぜひそのまま遊んでみてください。",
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
      subtitle: "AI Push-up Tracker PWA",
      description:
        "AI顔認識＆加速度センサーで不正を防止する、アメコミ風バイリンガル腕立て伏せ応援PWA。",
      thumbnail: "./assets/images/pushup-cheer.jpg",
      tags: ["PWA", "AIトラッキング", "バイリンガル"],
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
          // Firebase Hosting のURLが決まったら "" の中に入力してください。
          // 空文字のままにすると「ブラウザ版（準備中）」としてグレーアウト表示されます。
          label: "ブラウザ版",
          url: "",
          comingSoonLabel: "ブラウザ版 (準備中)",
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
