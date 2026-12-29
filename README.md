# すぐ使える！かんたん韓国語 音声ページ

松山商工会議所「すぐ使える！かんたん韓国語」シートの音声ページです。
シートのQRコードを読み取ると、その文の発音が聞けます。

| ページ | URL |
|---|---|
| 接客フレーズ60 | https://csrich010-ux.github.io/matsuyama-korean-phrases/ |
| シチュエーション別60 | https://csrich010-ux.github.io/matsuyama-korean-phrases/situations/ |
| 両面版（全120） | https://csrich010-ux.github.io/matsuyama-korean-phrases/all/ |

## 講座の復習ページ

みんなの接客2027 韓国語（2027年2月、全4回）

| 回 | 日にち | 内容 | URL |
|---|---|---|---|
| 第1回 | 2月3日 | あいさつと自己紹介 | https://csrich010-ux.github.io/matsuyama-korean-phrases/class/2027/r1/ |
| 第2回 | 2月10日 | お迎えとご案内 | https://csrich010-ux.github.io/matsuyama-korean-phrases/class/2027/r2/ |
| 第3回 | 2月17日 | 数字・値段・時間 | https://csrich010-ux.github.io/matsuyama-korean-phrases/class/2027/r3/ |
| 第4回 | 2月24日 | 業種別のひとことと、全4回のまとめ | https://csrich010-ux.github.io/matsuyama-korean-phrases/class/2027/r4/ |

2026年11月の第4回は https://csrich010-ux.github.io/matsuyama-korean-phrases/class/r4/ にあります。

## フォルダ

- phrases.json　フレーズ（カタカナ、ハングル、日本語）
- audio　音声
- situations　シチュエーション別60
- all　両面版（全120）
- a4、sheet　A4会話シート用の音声ページ
- class　講座の復習ページ
- tools/make_qr.py　QRコードを作るスクリプト

## QRコードの作り方

```
pip install qrcode pillow
python3 tools/make_qr.py https://csrich010-ux.github.io/matsuyama-korean-phrases/
python3 tools/make_qr.py https://csrich010-ux.github.io/matsuyama-korean-phrases/situations/ situations
python3 tools/make_qr.py https://csrich010-ux.github.io/matsuyama-korean-phrases/all/ all
```

## お問い合わせ

松山商工会議所 総合企画部　TEL 089-941-4111
