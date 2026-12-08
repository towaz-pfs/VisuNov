/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScenarioConfig, BlogItem } from '../types';

export const DEFAULT_SCENARIOS: Record<string, ScenarioConfig> = {
  "汎用": {
    id: "汎用",
    name: "汎用",
    themeColor: "slate",
    characters: {
      "男性": {
        key: "男性",
        displayName: "男性",
        avatarUrl: "./assets/images/human_male_silhouette_1782368530945.jpg",
        color: "#475569", // slate-600
        position: "left"
      },
      "女性": {
        key: "女性",
        displayName: "女性",
        avatarUrl: "./assets/images/human_female_silhouette_1782368561164.jpg",
        color: "#f43f5e", // rose-500
        position: "right"
      }
    },
    scenes: {
      "標準": "./assets/images/anime_horizon_background_1782368496132.jpg",
      "地平線": "./assets/images/anime_horizon_background_1782368496132.jpg"
    }
  },
  "上司と部下": {
    id: "上司と部下",
    name: "上司と部下",
    themeColor: "amber",
    characters: {
      "上司": {
        key: "上司",
        displayName: "上司",
        avatarUrl: "./assets/images/anime_female_boss_1781746518604.jpg",
        color: "#d97706", // amber-600
        position: "left"
      },
      "部下": {
        key: "部下",
        displayName: "部下",
        avatarUrl: "./assets/images/anime_male_subordinate_1781746532145.jpg",
        color: "#2563eb", // blue-600
        position: "right"
      }
    },
    scenes: {
      "標準": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "オフィス": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "給湯室": "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80"
    },
    items: {
      "パソコン": {
        key: "パソコン",
        name: "パソコン",
        imageUrl: "./assets/images/office_laptop_item_1796698731879.jpg"
      }
    }
  },
  "ファンタジー": {
    id: "ファンタジー",
    name: "ファンタジー",
    themeColor: "indigo",
    characters: {
      "姫": {
        key: "姫",
        displayName: "姫",
        avatarUrl: "./assets/images/anime_princess_character_1781857495287.jpg",
        color: "#f472b6", // pink-400
        position: "left"
      },
      "勇者": {
        key: "勇者",
        displayName: "勇者",
        avatarUrl: "./assets/images/anime_hero_character_1781857522707.jpg",
        color: "#ef4444", // red-500
        position: "left"
      },
      "騎士": {
        key: "騎士",
        displayName: "騎士",
        avatarUrl: "./assets/images/anime_knight_character_1781857508769.jpg",
        color: "#94a3b8", // slate-400
        position: "right"
      },
      "魔王": {
        key: "魔王",
        displayName: "魔王",
        avatarUrl: "./assets/images/anime_demon_king_character_1781857533496.jpg",
        color: "#a855f7", // purple-500
        position: "right"
      }
    },
    scenes: {
      "標準": "./assets/images/anime_fantasy_road_background_1781857544323.jpg",
      "平原": "./assets/images/anime_fantasy_road_background_1781857544323.jpg",
      "王宮": "./assets/images/medieval_palace_1782112684164.jpg"
    }
  }
};

export const DEFAULT_BLOGS: BlogItem[] = [
  {
    id: "preset-general",
    title: "汎用",
    category: "プリセット",
    description: "シンプルなシルエットキャラクターと地平線背景を使った基本プリセット",
    content: `【タイトル】
VisuNov（ビジュノベ）：汎用プリセット

【汎用】
【シーン】標準「VisuNovへようこそ」
【登場人物】男性、女性

男性: こんにちは。こちらは VisuNov（ビジュノベ）の「汎用」プリセットです。
女性: シンプルなシルエットのキャラクターと背景を使って、どんなジャンルの記事でも手軽に会話劇を作成できます。

男性: 名前を書かずに本文だけを入力すると、ナレーションとして表示されます。
画面のどこでもクリック（またはタップ）すると、次のセリフへ進みます。

【スポット】女性
女性: 「【スポット】役名」を使うと、指定したキャラクターを画面中央にクローズアップできます。

【スポット終了】
男性: 「【スポット終了】」または別のキャラクターが話し始めると、元の立ち位置に戻ります。
女性: ぜひこの本文を自由に編集して、あなただけの会話劇を作ってみてください。
【おわり】`
  },
  {
    id: "preset-office",
    title: "上司と部下",
    category: "プリセット",
    description: "オフィスと給湯室を切り替えるビジネス会話プリセット",
    content: `【タイトル】
オフィスでの会話劇：上司と部下

【上司と部下】
【シーン】標準「ゲームスタート」
【登場人物】上司

上司: お疲れ様。ここでは、記事に書いたテキストから自動生成される会話劇の基本的な機能を説明するわ。
上司: 基本は「名前: セリフ」と書くこと。これだけで、自動的にキャラクターのアイコンや色が割り当てられるの。
上司: この画面のどこでもクリックすれば先に進むわ。試してみて。

【シーン】黒「背景とシーンの切り替え」
上司: 「【シーン】黒」と指定すれば、このように背景をカラーで塗りつぶすことができます。

【シーン】給湯室「画像の切り替えとテロップ」
上司: 「【シーン】給湯室」など、あらかじめ設定しておいたシーン名に変更すれば、背景画像をぱっと切り替えられるわ。
上司: このとき、「テロップ」のように括弧でくくった文字があれば、画面中央に演出付きで表示もできるのよ。

【登場人物】上司、部下
部下: お疲れ様です！……って、あれ？ いつもと背景が違いますね。それに僕も突然呼び出されて……。

上司: 「【登場人物】上司、部下」と指定することで、途中で新しいキャラクターを登場させることも可能というわけ。

部下: なるほど！最初は一人でしたが、複数人での会話も再現できるんですね！最大4人までなら、画面サイズに合わせて自動で重なりを抑えた配置に調整されるんでしたっけ。

上司: その通り。スマホの縦画面やPCの横画面に合わせて、最適なレイアウトで自動調整されるのよ。

部下: それは便利ですね！

上司: では、ぜひ他のプリセットも試してみてね。
【おわり】`
  },
  {
    id: "preset-fantasy",
    title: "ファンタジー",
    category: "プリセット",
    description: "姫・勇者・騎士・魔王の4人が登場するファンタジー会話プリセット",
    content: `【タイトル】
王宮の邂逅：ファンタジー

【ファンタジー】
【登場人物】姫
【シーン】標準

姫: こちらの「ファンタジー」プリセットでは、大人数での会話劇をお見せしますわ。
姫: では、さっそく皆さんに集まってもらいましょうか。

【登場人物】姫、勇者、騎士、魔王
【シーン】王宮「全員集合！」

勇者: うおっ！いきなり王宮に呼び出されたぞ！

騎士: 姫様、ご無事ですか！……って、なぜ魔王までここに！？

魔王: ふっ、我を呼び出すとは、なかなか豪胆なシステムだな。

姫: 「【登場人物】姫、勇者、騎士、魔王」と指定すると、このように4人が一堂に会することができますの。
姫: スマホのような縦幅の狭い画面では自動的に2列で表示され、横幅が広い画面なら横に広がって表示される仕様ですわ。

勇者: おお、なるほど！狭いスマホだと、自動的に縮小されて全員が表示されるのか！

魔王: うむ。それに、現在誰が喋っているかに応じて顔がハイライトされるから、誰のセリフかひと目で分かるぞ。

勇者、騎士: 複数人の名前を並べれば、こうして同時にハイライトさせることもできるんだな！

騎士: 「設定」タブからは、これらキャラクター達の画像やカラー設定を確認・追加できます。

姫: さあ、ぜひあなただけのオリジナル会話劇を作ってみてくださいな！
【おわり】`
  }
];
