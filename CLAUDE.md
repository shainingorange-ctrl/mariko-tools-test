# mariko-tools-test

まりこ用のツールやゲームを置くリポジトリ。ゲームは1フォルダに1つの `index.html` で作り、スマホ（タッチ操作）で遊べるようにする。

## 作業の進め方（まりことの約束）

- PRを作って止まらない。競合（mergeable の状態）、チェック結果（CI）、変更内容（diff）を確認する
- 問題がなければ、下書きを外してマージまで行う
- 問題が見つかった場合や、マージで既存の機能に悪影響が出る可能性がある場合は、勝手に進めずまりこに確認する
- 権限がなくてできない時は、その旨をまりこに伝える
- マージ後は、ゲームをブラウザで遊ぶ方法とURLを必ず伝える

同じ内容は Notion の Memories「GitHubでの作業の進め方」にもある（ゲーム以外の作業にも共通）。

## 遊べるURL

- GitHub Pages：`https://shainingorange-ctrl.github.io/mariko-tools-test/<フォルダ名>/`
  - Settings → Pages で `main` / `(root)` を公開している場合のみ。未設定なら、まりこに設定方法を伝える
- Claude のアーティファクトとして公開したリンクでも遊べる

## ゲーム一覧

| フォルダ | 名前 | アーティファクト |
| --- | --- | --- |
| `flying-game/` | 夕焼けフライト | https://claude.ai/artifact/CEwJsZArNo2aTEBw3oxxit |
| `kaede-game/` | かえちゃんごう（かえちゃん専用） | https://claude.ai/artifact/C1PjAB57LtF76HNjGM1f5T |
| `world-rpg/` | テラルート（世界を旅する3D RPG、第一章ウユニ塩湖・第二章カッパドキア・第三章アンコール・ワット） | https://claude.ai/artifact/2zTM1NthEHyz8K7G2xfrp2 |
| `uchuu-tabi/` | 宇宙の旅（太陽系から銀河まで、ずんだもんの声つきかえちゃんモードあり） | https://claude.ai/artifact/Cca6rpsR5uJxVWX8j17ywN |

## 続きから作業する時

- テラルート（`world-rpg/`）は、まず `world-rpg/NEXT_SESSION.md` を読む。できたもの、ファイルの中の区切り、確かめ方、次にやることが書いてある
