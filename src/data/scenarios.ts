/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScenarioConfig, BlogItem } from '../types';
import nuubousanCharHibiki from '../assets/images/nuubousan_char_hibiki.jpg';
import nuubousanCharSatoshi from '../assets/images/nuubousan_char_satoshi.png';
import nuubousanBgStudyRoom from '../assets/images/nuubousan_bg_study_room.jpg';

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
  },
  "ぬうぼうさん": {
    id: "ぬうぼうさん",
    name: "ぬうぼうさん",
    themeColor: "slate",
    characters: {
      "ヒビキ": {
        key: "ヒビキ",
        displayName: "ヒビキ",
        avatarUrl: nuubousanCharHibiki,
        color: "#94a3b8",
        position: "left"
      },
      "サトシ": {
        key: "サトシ",
        displayName: "サトシ",
        avatarUrl: nuubousanCharSatoshi,
        color: "#dc2626",
        position: "right"
      }
    },
    scenes: {
      "標準": nuubousanBgStudyRoom,
      "勉強部屋": nuubousanBgStudyRoom
    },
    items: {}
  }
};

export const DEFAULT_BLOGS: BlogItem[] = [
  {
    id: "default-tutorial",
    title: "操作説明",
    category: "標準",
    description: "VisuNov（ビジュノベ）の基本操作とアセット連携を紹介する標準シナリオ",
    content: `【タイトル】
操作説明

【上司と部下】
【シーン】標準
【登場人物】上司、部下

上司: 脚本家になることにしたの
部下: 脚本家に？
上司: そして大ヒットドラマを手掛けて一儲けするの
部下: なにか嫌なことあったんですか？
上司: べべ別にないわよ何にも。ただ、天才的にも画期的なシステムを産み出してしまっただけ
部下: 画期的なシステム
上司: それがこれ、ビジュノベ（VisuNov）よ！
部下: すっごい通販臭い！
上司: これを使えば誰でもビジュアルノベルが作れてしまう超！画期的なシステムなの！
部下: ほほう
上司: 基本的にはブログに専用の書式で書くだけ！
部下: それだけ？
上司: それだけ！ただし、冒頭に【上司と部下】などとアセット名とタイトルを入れておくの
部下: それでアセットとタイトルが読み込まれるんですね
上司: 【シーン】オフィス、などとアセットに設定されたシーンを入れると背景が表示されるわ。【シーン】黒、と書いて真っ黒な背景にすることも可能よ
部下: 簡単ですね
上司: そして会話劇に登場する人物をアセットから【登場人物】上司、部下、と並べて書けば準備は完了。あとは上司：◯◯、部下：◯◯、と記入するだけで会話劇が進んで、行頭何もなしで文だけ書けばナレーション扱いになるわ
部下: あ、じゃあ中身だけで見れば殆ど普通のブログと変わらないですね
上司: その通り！それがこのビジュノベのすごいところよ！
部下: 表情とかは？
上司: …
部下: 画面が振動したりとか
上司: …
部下: …ないんですね
上司: そういうのは暇な人が足せばいいと思うの
部下: 言い方
上司: シーンや登場人物は途中で何度でも変更可能よ！
【シーン】黒
【登場人物】部下
部下: 先輩？先輩？
ふふふ。心細いでしょう
部下: むっちゃ怖いんですけど！
【シーン】給湯室
【登場人物】上司、部下
【スポット】上司
上司: 【スポット】人物、というタグでスポット表示も可能よ！
部下: 突然でましたね！
上司: どう？機能はあまりないけど、凄くシンプルなのがウリよ！
部下: よく出来てますね。先輩1人で作ったんですか？
上司: AIよ！
部下: AI！今っぽい！
【アイテム】パソコン
AIが得意なパソコンだよ
上司: この様に！【アイテム】◯◯、とすればアイテムも表示できるの
部下: あ、このパソコンがAIのイメージですね
上司: そして最後に【おわり】を置けば、そこまでを読んで終了よ
部下: なるほどー。よく出来てますねー
上司: え？なんて？
部下: よく出来てますねー
上司: そうなのよ！
部下: （わざと聞き返したな）ま、AIですけどね。
上司: あとねあとね、複数のアセットをまたぐこともできるの！
部下: 聞き流したな
【シーン】（ファンタジー）標準
【登場人物】（ファンタジー）姫、部下
姫：こんなファンタジー世界の冒険も！
部下：わぁ！
【シーン】（汎用）標準
【登場人物】（汎用）女性、部下
女性：なにいたちの夜風のアドベンチャーも！
部下：おお！
【シーン】オフィス
【登場人物】上司、部下
上司: 自由自在ってわけ！
部下: びっくりした！
上司: 気になった貴方は早速、カスタマイズ仕放題の基本コードをゲットしてね！
部下: やっぱり通販臭い！

【おわり】`
  }
];
