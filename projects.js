// プロジェクト一覧。1 件足すときはここに追加するだけでよい。
// category: "hardware" (Instruments / Hardware) | "apps" (Apps / Tools)
// recent: true にするとページ上部の「Recent」にも出る (新しい順に並べる)
// image が無いものはタイトル入りのプレースホルダを表示する
window.PROJECTS = [
    {
        id: "m5-chiptune",
        category: "hardware",
        recent: true,
        date: { ja: "2026年12月", en: "Dec 2026" },
        title: { ja: "M5 ChipTune", en: "M5 ChipTune" },
        summary: {
            ja: "ロータリーエンコーダ 1 つとボタン 1 つだけで操作する、手のひらサイズのチップチューン楽器 3 種。M5Stack Din Meter のトラッカー (4ch × 32 ステップ) と TR 風ドラムマシン、AtomS3R のサンプラー。ブラウザのシミュレータで実機と同じシーケンサを試せます。",
            en: "Three palm-sized chiptune instruments, each played with one rotary encoder and one button: a 4-channel tracker and a TR-style drum machine on the M5Stack Din Meter, and a sampler on the AtomS3R. A browser simulator runs the real firmware's sequencer."
        },
        tags: ["M5Stack", "ESP32-S3", "C++", "Chiptune"],
        image: "https://raw.githubusercontent.com/naitsuku/m5-chiptune/main/docs/images/devices.jpg",
        links: [
            { label: { ja: "ブラウザで試す", en: "Try in browser" }, url: "https://naitsuku.github.io/m5-chiptune/", primary: true },
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/m5-chiptune" }
        ]
    },
    {
        id: "nature-remo-pc",
        category: "apps",
        recent: true,
        date: { ja: "2026年12月", en: "Dec 2026" },
        title: { ja: "Nature Remo PC", en: "Nature Remo PC" },
        summary: {
            ja: "Nature Remo を PC から操作する非公式アプリ。デスクトップアプリ・CLI・ローカル Web UI があり、エアコンの温度制御が主目的。本体は依存パッケージなしの Node.js で、macOS / Windows / Linux で同じコードが動きます。",
            en: "An unofficial desktop app, CLI and local web UI for controlling Nature Remo from a PC, focused on air conditioner temperature. Zero runtime dependencies on Node.js; the same code runs on macOS, Windows and Linux."
        },
        tags: ["Node.js", "Electron", "CLI", "MIT"],
        image: "https://raw.githubusercontent.com/naitsuku/nature-remo-pc/main/build/icon.png",
        imageFit: "contain",
        links: [
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/nature-remo-pc", primary: true }
        ]
    },
    {
        id: "ohrin",
        category: "apps",
        recent: true,
        date: { ja: "2026年11月", en: "Nov 2026" },
        title: { ja: "Ohrin (桜林)", en: "Ohrin" },
        summary: {
            ja: "Windows 用テキストエディタ「サクラエディタ」の非公式 macOS 移植版。wxWidgets で UI を作り直しました。名前は桜の一本を別の土地に植え替えて林に、という願いと、りんごの「王林」から。",
            en: "An unofficial macOS port of Sakura Editor, a Japanese text editor for Windows, with the UI rebuilt on wxWidgets. The name means \"cherry grove\" and sounds like Ohrin, a Japanese apple variety."
        },
        tags: ["C++", "wxWidgets", "macOS"],
        image: "https://naitsuku.github.io/ohrin/images/screenshot.jpg",
        links: [
            { label: { ja: "公開ページ", en: "Website" }, url: "https://naitsuku.github.io/ohrin/", primary: true },
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/ohrin" }
        ]
    },
    {
        id: "gitmiru",
        category: "apps",
        date: { ja: "2025年12月", en: "Dec 2025" },
        title: { ja: "GitMiru", en: "GitMiru" },
        summary: {
            ja: "Git リポジトリを GitHub 風の画面でプレビューし、ZIP でダウンロードできる Chrome 拡張。GitHub / GitLab のほか、Redmine や Gitea など社内の Git サーバーにも対応。",
            en: "A Chrome extension that previews Git repositories in a GitHub-style UI and downloads them as ZIP. Works with GitHub, GitLab and self-hosted servers such as Redmine and Gitea."
        },
        tags: ["Chrome Extension", "JavaScript", "isomorphic-git"],
        image: "https://raw.githubusercontent.com/naitsuku/GitMiru/main/icons/icon128.png",
        imageFit: "contain",
        links: [
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/GitMiru", primary: true }
        ]
    },
    {
        id: "linefuse",
        category: "apps",
        date: { ja: "2025年12月", en: "Dec 2025" },
        title: { ja: "LineFuse", en: "LineFuse" },
        summary: {
            ja: "IDE のプロジェクトファイルにあるインクルードパスや define のような、区切り文字で並んだ要素をまとめて 1 行に結合する小さなツール。",
            en: "A small tool that merges delimiter-separated elements, such as include paths and global defines in IDE project files, into a single line."
        },
        tags: ["Tool"],
        links: [
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/LineFuse", primary: true }
        ]
    },
    {
        id: "tankalert",
        category: "hardware",
        date: { ja: "2025年8月", en: "Aug 2025" },
        title: { ja: "TankAlert", en: "TankAlert" },
        summary: {
            ja: "M5Stack CoreS3 で水タンクの満水を知らせる装置。Grove センサーで水位を検知し、画面の警告とスピーカーで通知。最後に満水になった時刻も記録します。",
            en: "A water tank full alert built on the M5Stack CoreS3. A Grove sensor detects the water level, and the device warns on screen and with its speaker, recording when the tank was last full."
        },
        tags: ["M5Stack", "ESP32-S3", "Arduino", "LVGL"],
        links: [
            { label: { ja: "GitHub", en: "GitHub" }, url: "https://github.com/naitsuku/TankAlert_M5CoreS3", primary: true }
        ]
    },
    {
        id: "ywinth",
        category: "hardware",
        date: { ja: "2018年12月 - 2021年1月", en: "Dec 2018 - Jan 2021" },
        title: { ja: "YWinth - 電子管楽器", en: "YWinth - Electronic Wind Instrument" },
        summary: {
            ja: "管楽器への憧れから作った電子管楽器。息の強さを気圧センサーで、指をタッチセンサーで読み、FM 音源 YMF825 で鳴らします。大垣ミニメイカーフェアと Maker Faire Kyoto 2019 で展示し、ファームウェアと基板データを公開。音色と運指を変える PC アプリも作りました。",
            en: "An electronic wind instrument born from a love of wind instruments. A pressure sensor reads the breath, touch sensors read the fingers, and a Yamaha YMF825 FM chip makes the sound. Exhibited at Ogaki Mini Maker Faire and Maker Faire Kyoto 2019; firmware and PCB data are open source, along with a PC app for editing tones and fingerings."
        },
        tags: ["AVR ATmega1284P", "YMF825", "KiCad", "Fusion360"],
        image: "images/ywinth.webp",
        links: [
            { label: { ja: "動画", en: "Video" }, url: "https://www.youtube.com/watch?v=yLD-crLn37I", primary: true },
            { label: { ja: "記事", en: "Article" }, url: "https://naitsuku.hatenablog.com/entry/2018/12/08/115704" },
            { label: { ja: "ファームウェア", en: "Firmware" }, url: "https://github.com/naitsuku/YWinth" },
            { label: { ja: "基板", en: "PCB" }, url: "https://github.com/naitsuku/YWinth-PCB" },
            { label: { ja: "MFK2019 出展", en: "Maker Faire Kyoto 2019" }, url: "https://makezine.jp/event/makers-mfk2019/m0060/" }
        ]
    }
];
