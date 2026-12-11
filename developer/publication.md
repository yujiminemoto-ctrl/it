# 公開状態の管理

公開状態は `.vitepress/publication.mjs` の `pages` で管理します。キーはサイトのベースパスを含まないルートです。例えば `/network/vlan` は `network/vlan.md`、`/network/` は `network/index.md` に対応します。

1. 本文のない新規テーマは `planned` として登録します。
2. 原稿を作り始めたら `draft` にします。未登録のMarkdownも正式ビルドでは公開されません。案内に出す場合はサイドバー・カテゴリ・関連ページへ追加し、公開状態でリンクが変わる箇所には `PublicationLink` を使います。
3. `npm run docs:dev` で、文章・技術内容・図・デザインを確認します。レビュー中は `draft` のままにします。
4. 正式レビューの明示的な承認後にだけ `published` に変更し、リンク先・検索・前後ページを確認します。
5. `npm run docs:build` で正式成果物を生成し、`npm run docs:preview` で確認します。GitHub Pagesには `.vitepress/dist` のみを配布します。原稿は削除しません。

README、AGENTS、`developer/` 配下は知識ページとして生成しません。追加の管理文書は `developer/` に置きます。この運用は公開サイトの品質管理であり、リポジトリの原稿自体を非公開にする機能ではありません。
