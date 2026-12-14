# Yoshilinguo Lesson 39　前置詞①

## GitHub Pages に置く

1. ZIP を展開し、index.html が見えるフォルダを開きます。
2. GitHub の公開元フォルダで Add file → Upload files を選びます。
3. 展開した中身を assets フォルダごとドラッグし、Commit changes で保存します。
4. リポジトリの Settings → Pages で Deploy from a branch を選択します。main の直下に置いた場合は main と /(root)、docs に置いた場合は main と /docs を指定して Save を押します。
5. Pages に表示されたサイトを開きます。既存のサイトに lesson39 フォルダとして追加した場合は、公開 URL の末尾に /lesson39/ を付けます。

## ファイル

- index.html が入口です。jindex.html も同じ入口へ転送します。
- app.js が解説・演習・ゲームの処理、login.js が解錠処理、lesson39.js が暗号化した教材です。
- style.css と login.css は画面表示用です。assets にはキャラクターと全問の画像が入っています。
- 進捗と得点は各ブラウザに保存します。音声は端末の英語読み上げ機能を使います。
- パスワードは授業内で別途共有してください。画像ファイルは公開先から直接参照できます。
