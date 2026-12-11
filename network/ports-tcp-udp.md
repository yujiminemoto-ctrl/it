---
title: TCP・UDPとポート番号
description: TCPとUDPの違い、サービスとポート番号の関係、社内ITでの通信確認を図解します。
outline: false
pageClass: wsus-page ports-page
lastUpdated: false
---

# TCP・UDPとポート番号

<div class="port-intro">
<p class="article-summary">Webサイトの閲覧、ファイル共有、メールの送受信など、私たちが日常的に利用しているITサービスは、ネットワークを通じたデータのやり取りによって成り立っています。</p>
<p class="article-summary">その通信を支えている代表的な仕組みがTCPとUDPです。また、通信データを適切なサービスやアプリケーションに届けるために、ポート番号が使用されています。</p>
<p class="article-summary">これらは、社内システムの導入やファイアウォールの設定、ネットワーク障害の調査を行ううえで欠かせない基礎知識です。</p>
</div>

<div class="wsus-meta-standard">
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 4.5 6.2 4.5 9S15 17.8 12 21M12 3c-3 3.2-4.5 6.2-4.5 9S9 17.8 12 21"/></svg></span><span>対象環境</span><strong>社内ネットワーク、Windows<br>Linux、クラウド環境</strong></div>
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span><span>読了目安</span><strong>15～20分</strong></div>
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 9h16"/></svg></span><span>更新基準</span><strong>2026年12月</strong></div>
</div>

<nav class="wsus-nav-standard" aria-label="このページの内容">
<p><span class="wsus-nav-standard__title-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5a3 3 0 0 0-3-3H6.5A3.5 3.5 0 0 0 3 5.5v16A3.5 3.5 0 0 1 6.5 18H9a3 3 0 0 1 3 3V5Z"/><path d="M12 5a3 3 0 0 1 3-3h2.5A3.5 3.5 0 0 1 21 5.5v16a3.5 3.5 0 0 0-3.5-3.5H15a3 3 0 0 0-3 3V5Z"/></svg></span>このページの内容</p>
<a href="#why-important"><span class="wsus-nav-standard__icon is-green" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.8 1.95c-1.2.8-1.6 1.3-1.6 2.55M12 17h.01"/></svg></span><span>なぜ重要なのか</span></a>
<a href="#typical-scenarios"><span class="wsus-nav-standard__icon is-cyan" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3.5 20c.4-4.2 2.3-6.3 5.5-6.3s5.1 2.1 5.5 6.3M14.5 14.5c3.5-.4 5.5 1.4 6 5.5"/></svg></span><span>実際の利用シーン</span></a>
<a href="#how-it-works"><span class="wsus-nav-standard__icon is-purple" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 14.8 6L14.5 3h-5l-.3 3A8 8 0 0 0 7.5 7L5 6.1 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 1.7 1l.3 3h5l.3-3a8 8 0 0 0 1.7-1l2.5 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z"/></svg></span><span>基本的な仕組み</span></a>
<a href="#administrator-checks"><span class="wsus-nav-standard__icon is-orange" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 12l2.2 2.2 4.8-5"/></svg></span><span>管理者のポイント</span></a>
<a href="#common-issues"><span class="wsus-nav-standard__icon is-red" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 6h8M9 6V4h6v2M7 10h10v6a5 5 0 0 1-10 0v-6Z"/><path d="M3 13h4M17 13h4M4 18l3-1M20 18l-3-1"/></svg></span><span>よくあるトラブル</span></a>
<a href="#page-summary"><span class="wsus-nav-standard__icon is-blue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></span><span>まとめ</span></a>
</nav>

## <span class="wsus-section-heading-icon is-green" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.8 1.95c-1.2.8-1.6 1.3-1.6 2.55M12 17h.01"/></svg></span>TCP・UDPとポート番号はなぜ重要なのか {#why-important}

### IPアドレスだけではサービスを特定できない

IPアドレスは、ネットワーク上の通信先を識別するための情報です。しかし、1台のサーバーでWebサイト、ファイル共有、リモートデスクトップなど、複数のサービスが同時に動作していることがあります。

これらのサービスが同じIPアドレスを使用している場合、IPアドレスだけでは、どのサービスにデータを届けるのか判断できません。そこで使用されるのがポート番号です。

IPアドレスを建物の住所に例えると、ポート番号は建物内の部屋番号のようなものです。また、データをどのような方法でやり取りするのかを定める通信の仕組みとして、TCPやUDPが使用されます。

### IT管理者が理解しておくべき理由

社内ITの業務では、以下のような場面に遭遇することがあります。

- サーバーにPingは通るが、共有フォルダーを開けない。
- 新しい業務システムの導入に伴い、ファイアウォールの設定変更を依頼された。
- サーバー上のサービスが、ポート番号の競合によって起動できない。
- 特定のネットワークからのみ、社内システムに接続できない。

こうした問題を調査するには、IPアドレスだけでなく、通信プロトコルやポート番号についても理解しておく必要があります。

<div class="standard-callout standard-callout--key"><strong>重要ポイント</strong><p>通信相手に到達できることと、目的のサービスを利用できることは別の問題です。</p></div>

## <span class="wsus-section-heading-icon is-cyan" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3.5 20c.4-4.2 2.3-6.3 5.5-6.3s5.1 2.1 5.5 6.3M14.5 14.5c3.5-.4 5.5 1.4 6 5.5"/></svg></span>実際の利用シーン {#typical-scenarios}

システムを導入・運用するときは、どのサービスがどのプロトコルとポート番号を使うかを確認します。

<div class="dns-scenario-grid">
<div class="scenario-card"><p class="scenario-kicker">利用シーン 01</p><h3>Webサイトへのアクセス</h3><p>ブラウザーでWebサイトを閲覧するとき、一般的なHTTPSはTCP 443を使用します。HTTP/3では、UDPをベースとしたQUIC（クイック）という通信プロトコルを使用します。一般的にはUDPの443番ポートが使用されます。</p><p class="scenario-point"><strong>主な通信：</strong><code>TCP 443</code><br><strong>HTTP/3：</strong><code>UDP 443</code></p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 02</p><h3>社内ファイルサーバーへのアクセス</h3><p>Windowsの共有フォルダーでは一般にSMBを使います。クライアントPCはTCP 445でファイルサーバーに接続し、ファイルを閲覧・保存します。</p><p class="scenario-point"><strong>主な通信：</strong><code>TCP 445</code></p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 03</p><h3>DNSによる名前解決</h3><p>Webサイトや社内サーバーの名前からIPアドレスを調べます。一般的な問い合わせはUDPで、応答内容や処理の種類に応じてTCPも使います。</p><p class="scenario-point"><strong>主な通信：</strong><code>TCP・UDP 53</code></p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 04</p><h3>リモートデスクトップ</h3><p>WindowsサーバーやPCを遠隔操作する際に利用します。既定は3389番で、通信環境に応じてTCPやUDPを使います。</p><p class="scenario-point"><strong>主な通信：</strong><code>TCP・UDP 3389</code></p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 05</p><h3>業務システムの導入</h3><p>クライアントから業務システムへの接続、データベースへの接続、Active Directoryでの認証、外部サービスとの連携などが考えられます。製品資料で必要なプロトコルとポート番号を確認します。</p><p class="scenario-point"><strong>主な通信：</strong>製品やシステムによって異なる</p></div>
</div>

## <span class="wsus-section-heading-icon is-purple" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 14.8 6L14.5 3h-5l-.3 3A8 8 0 0 0 7.5 7L5 6.1 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 1.7 1l.3 3h5l.3-3a8 8 0 0 0 1.7-1l2.5 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z"/></svg></span>基本的な仕組み {#how-it-works}

### IPアドレス・プロトコル・ポート番号の関係

ネットワーク通信では、複数の仕組みがそれぞれ異なる役割を担当しています。

<div class="wsus-cloud-table port-table">

| 要素 | 役割 |
|---|---|
| IPアドレス | どの通信先に届けるのか |
| TCP・UDP | どのような方法でデータをやり取りするのか |
| ポート番号 | どのサービスやアプリケーションに届けるのか |
| HTTP・DNS・SMBなど | サービスのデータをどのようなルールでやり取りするのか |

</div>

プロトコルとは、ネットワーク上で通信を行うためのルールのことです。

例えば、ブラウザーからWebサーバーにアクセスする場合、IPアドレスで通信先を指定し、TCPやUDPを使用して通信を行い、ポート番号によって接続先のサービスを識別します。

これらの仕組みが組み合わさることで、ネットワーク上のサービスを利用できます。

ポート番号は、LANケーブルを差し込む物理的なポートではなく、通信を区別するための論理的な番号です。下図では、同じサーバー上の3つのサービスをTCPの宛先ポート番号で区別しています。

<figure class="diagram-panel port-diagram">
<svg viewBox="8 0 404 220" width="404" role="img" aria-labelledby="port-services-title port-services-desc">
<title id="port-services-title">クライアントPCがTCP 443でWebサイトに接続する例</title>
<desc id="port-services-desc">クライアントPCはサーバー192.168.1.10のTCP 443へ接続し、HTTPSでWebサイトを利用します。同じサーバーのTCP 445はSMBによるファイル共有、TCP 3389はRDPによるリモート操作に使われる例です。</desc>
<rect class="port-node" x="14" y="8" width="128" height="34" rx="9"/>
<text x="78" y="30">クライアントPC</text>
<rect class="port-node port-boundary" x="10" y="88" width="400" height="128" rx="9"/>
<text x="230" y="114" class="port-emphasis">サーバー：192.168.1.10</text>
<text x="122" y="68" class="port-emphasis">TCP 443</text>
<path class="port-line" d="M78 42V131m-5 -6 5 6 5 -6"/>
<rect class="port-node port-selected-node" x="19" y="131" width="118" height="73" rx="9"/>
<text x="78" y="150" class="port-emphasis">TCP 443</text><text x="78" y="170">HTTPS</text><text x="78" y="191" class="port-muted">Webサイト</text>
<rect class="port-node" x="151" y="131" width="118" height="73" rx="9"/>
<text x="210" y="150" class="port-emphasis">TCP 445</text><text x="210" y="170">SMB</text><text x="210" y="191" class="port-muted">ファイル共有</text>
<rect class="port-node" x="283" y="131" width="118" height="73" rx="9"/>
<text x="342" y="150" class="port-emphasis">TCP 3389</text><text x="342" y="170">RDP</text><text x="342" y="191" class="port-muted">リモート操作</text>
</svg>
</figure>

### TCPとUDPの仕組み

<div class="comparison-grid port-mechanisms">
<figure class="diagram-panel port-diagram">
<figcaption class="diagram-title">TCP：接続を確立してから通信する</figcaption>
<svg viewBox="0 0 312 232" width="312" role="img" aria-labelledby="port-tcp-title port-tcp-desc">
<title id="port-tcp-title">TCPの接続確立とデータ通信</title>
<desc id="port-tcp-desc">SYN、SYN/ACK、ACKの順で接続を確立したあと、両方向でデータを送受信できます。</desc>
<rect class="port-node" x="5" y="5" width="126" height="32" rx="9"/><rect class="port-node" x="181" y="5" width="126" height="32" rx="9"/>
<text x="68" y="26">クライアント</text><text x="244" y="26">サーバー</text>
<rect class="port-phase-setup" x="12" y="41" width="288" height="122" rx="9"/>
<rect class="port-phase-data" x="12" y="169" width="288" height="54" rx="9"/>
<path class="port-guide" d="M68 37v184M244 37v184"/>
<text x="156" y="55" class="port-phase-label">接続確立</text>
<text x="156" y="73"><tspan class="port-emphasis">SYN</tspan><tspan class="port-muted">：接続要求</tspan></text><path class="port-line" d="M68 82H244l-6 -5m6 5l-6 5"/>
<text x="156" y="107"><tspan class="port-emphasis">SYN/ACK</tspan><tspan class="port-muted">：要求に応答</tspan></text><path class="port-line" d="M244 116H68l6 -5m-6 5l6 5"/>
<text x="156" y="141"><tspan class="port-emphasis">ACK</tspan><tspan class="port-muted">：応答を確認</tspan></text><path class="port-line" d="M68 150H244l-6 -5m6 5l-6 5"/>
<text x="156" y="188" class="port-data-text">接続確立後：データ通信</text>
<path class="port-line port-data-line" d="M68 199H244l-6 -5m6 5l-6 5"/><path class="port-line port-data-line" d="M244 213H68l6 -5m-6 5l6 5"/>
</svg>
</figure>
<figure class="diagram-panel port-diagram">
<figcaption class="diagram-title">UDP：TCP式の接続確立は不要</figcaption>
<svg viewBox="0 0 312 232" width="312" role="img" aria-labelledby="port-udp-title port-udp-desc">
<title id="port-udp-title">UDPのデータ通信</title>
<desc id="port-udp-desc">TCP式の接続確立なしで、どちらの端点からもデータを送信できます。</desc>
<rect class="port-node" x="5" y="5" width="126" height="32" rx="9"/><rect class="port-node" x="181" y="5" width="126" height="32" rx="9"/>
<text x="68" y="26">クライアント</text><text x="244" y="26">サーバー</text>
<rect class="port-phase-data" x="12" y="82" width="288" height="112" rx="9"/>
<path class="port-guide" d="M68 37v184M244 37v184"/>
<text x="156" y="103" class="port-data-text">データ送信</text><path class="port-line port-data-line" d="M68 111H244l-6 -5m6 5l-6 5"/>
<text x="156" y="164" class="port-data-text">データ送信（応答など）</text><path class="port-line port-data-line" d="M244 172H68l6 -5m-6 5l6 5"/>
</svg>
</figure>
</div>

**TCP（Transmission Control Protocol）** の接続確立のやり取りを「3ウェイハンドシェイク」と呼びます。TCPは通信状況に応じて送信量を調整します。宛先のポートが遮断されていたりサービスが停止していたりすると接続を確立できない場合があり、接続後も障害によって通信が失敗することがあります。

**UDP（User Datagram Protocol）** は処理の負荷を抑えやすく、例えば音声通話では失われた音声の再送を待つより、新しい音声を優先した方が会話を続けやすい場合があります。受信確認や再送が必要な場合は、アプリケーション側で実装することもあります。

### TCPとUDPの違い

<div class="wsus-cloud-table port-table">

| 比較項目 | TCP | UDP |
|---|---|---|
| 接続確立 | あり | なし |
| 受信確認 | あり | UDP自体にはなし |
| データの再送 | あり | UDP自体にはなし |
| データの順序 | 順序を整えて渡す | 保証しない |
| 通信の仕組み | 比較的複雑 | 比較的シンプル |
| 主な利用例 | Web、メール、ファイル共有 | DNS、音声通話、リアルタイム通信 |

</div>

UDPは通信処理がシンプルですが、必ずしもTCPより通信速度が速くなるわけではありません。

どちらが優れているというものではなく、通信の目的やサービスの特性に応じて使い分けられています。

### 送信元ポートと宛先ポート

TCPやUDPの通信には、送信元ポートと宛先ポートがあります。HTTPSの要求と応答では、送信元と宛先の関係が逆になります。

<figure class="diagram-panel port-diagram">
<svg viewBox="0 0 420 174" width="420" role="img" aria-labelledby="port-pair-title port-pair-desc">
<title id="port-pair-title">HTTPSの要求と応答で入れ替わるポート番号</title>
<desc id="port-pair-desc">クライアントPC 192.168.1.100のTCP 52001からWebサーバー192.168.1.10のTCP 443に要求を送り、応答では443が送信元、52001が宛先になります。</desc>
<rect class="port-node" x="5" y="5" width="176" height="70" rx="9"/><rect class="port-node" x="239" y="5" width="176" height="70" rx="9"/>
<text x="93" y="25">クライアントPC</text><text x="327" y="25">Webサーバー</text>
<text x="93" y="44" class="port-muted">192.168.1.100</text><text x="327" y="44" class="port-muted">192.168.1.10</text>
<text x="93" y="64" class="port-emphasis">TCP 52001</text><text x="327" y="64" class="port-emphasis">TCP 443</text>
<path class="port-guide" d="M93 75v88M327 75v88"/>
<text x="210" y="101" class="port-emphasis">要求：52001 → 443</text><path class="port-line" d="M93 111H327l-6 -5m6 5l-6 5"/>
<text x="210" y="145" class="port-emphasis">応答：443 → 52001</text><path class="port-line" d="M327 155H93l6 -5m-6 5l6 5"/>
</svg>
</figure>

クライアント側では一般にOSが一時的なポート（エフェメラルポート）を割り当てます。**52001はその一例**です。プロトコル、送信元・宛先のIPアドレスとポート番号を組み合わせて通信を区別するため、1台のPCで複数のサービスを同時に利用できます。

### ポート番号の分類

ポート番号は、IANAという組織によって以下の3つの範囲に分類されています。

<div class="wsus-cloud-table port-table">

| ポート番号 | 分類 | 主な用途 |
|---|---|---|
| 0～1023 | システムポート | 標準的なサービスなど |
| 1024～49151 | ユーザーポート | 登録されたアプリケーションやサービスなど |
| 49152～65535 | 動的・プライベートポート | 一時的な通信や登録を伴わない用途など |

</div>

実際にOSが一時的なポート番号として使用する範囲は、OSや設定によって異なります。

0番は予約されており、通常の宛先ポートとしては使用しません。

### 代表的なポート番号

社内ITの運用管理で目にする機会の多いポート番号を紹介します。

<div class="wsus-cloud-table port-table port-table--services">

| サービス | プロトコル | ポート番号 | 主な用途 |
|---|---|---:|---|
| SSH | TCP | 22 | サーバーの遠隔操作 |
| SMTP | TCP | 25 | メールの転送 |
| DNS | TCP・UDP | 53 | 名前解決 |
| DHCP（IPv4） | UDP | 67・68 | IPアドレスなどの自動割り当て |
| HTTP | TCP | 80 | Web通信 |
| Kerberos | TCP・UDP | 88 | ユーザーや機器の認証 |
| NTP | UDP | 123 | 時刻同期 |
| RPC Endpoint Mapper | TCP | 135 | RPC通信先のポート情報の取得 |
| LDAP | TCP・UDP | 389 | ディレクトリサービスへの問い合わせ |
| HTTPS | TCP | 443 | 暗号化されたWeb通信 |
| HTTP/3 | UDP | 443 | QUICを利用した暗号化Web通信 |
| SMB | TCP | 445 | ファイル共有 |
| LDAPS | TCP | 636 | 暗号化されたLDAP通信 |
| RDP | TCP・UDP | 3389 | リモートデスクトップ |
| WSUS | TCP | 8530・8531 | Windows更新プログラムの配信など |

</div>

※一般的な標準ポートや既定のポート番号を記載しています。実際に使用されるポート番号は、製品や設定によって異なる場合があります。

※LDAPのUDP通信は、Active Directory環境におけるドメインコントローラーの検出などでも使用されます。

※RPCやActive Directoryでは、動的に割り当てられるポートなど、表にない通信も必要な場合があります。WSUSのTCP 8530・8531は既定値です。

すべてのポート番号を暗記する必要はありません。日常業務で使用するサービスのポート番号を把握し、必要に応じて製品のマニュアルなどで確認できるようにしておきましょう。

参考：[IANAのポート番号登録表](https://www.iana.org/assignments/service-names-port-numbers)、[HTTP/3の仕様（RFC 9114）](https://www.rfc-editor.org/rfc/rfc9114.html)、[Active Directoryの通信要件](https://learn.microsoft.com/ja-jp/troubleshoot/windows-server/active-directory/config-firewall-for-ad-domains-and-trusts)、[WSUSの構成](https://learn.microsoft.com/ja-jp/windows-server/administration/windows-server-update-services/deploy/2-configure-wsus)

## <span class="wsus-section-heading-icon is-orange" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 12l2.2 2.2 4.8-5"/></svg></span>管理者のポイント {#administrator-checks}

### TCPとUDPは別々に管理する

TCPとUDPのポート番号は、それぞれ独立して管理されています。例えば、DNSで使用されるTCPの53番ポートとUDPの53番ポートは、同じ番号であっても別の通信として扱われます。

ファイアウォールでTCPの53番ポートを許可しても、UDPの53番ポートが自動的に許可されるわけではありません。通信設定を行う際には、ポート番号とあわせてTCP・UDPのどちらを使用するのかも確認しましょう。

### ポートを開放するとは

システムの導入時などに「ポートを開放してください」という依頼を受けることがあります。一般的には、ファイアウォールなどで特定のポートへの通信を許可することを指します。

ただし、ファイアウォールで通信を許可するだけでは、サービスを利用できるようになるとは限りません。サービスを利用するには、主に以下の条件が必要です。条件を満たしてTCP接続ができても、認証やアプリケーションの処理まで成功するとは限りません。

- 接続先までの通信経路が確保されている。
- 必要な通信がファイアウォールで許可されている。
- 接続先のサービスが正常に稼働している。
- サービスが指定されたポートで通信を受け付けている。

サービスが通信を受け付けるためにポートを使用している状態を、一般的に「待ち受け」と呼びます。

<div class="standard-callout standard-callout--info"><strong>通信許可と待ち受けは別々に確認する</strong><p>ファイアウォールで通信を許可していても、接続先のサービスが指定されたポートで待ち受けていなければ、正常に接続することはできません。</p></div>

### 通信方向とファイアウォール

ファイアウォールでは、通信の方向によって異なるルールが設定されている場合があります。

<figure class="diagram-panel port-diagram port-diagram--direction">
<svg viewBox="0 0 420 202" width="420" role="img" aria-labelledby="port-direction-title port-direction-desc">
<title id="port-direction-title">TCP 445の接続要求と戻りの通信</title>
<desc id="port-direction-desc">端点側で通信を制御する場合、宛先TCP 445の要求はクライアント側で送信、ファイルサーバー側で受信です。応答はファイルサーバー側で送信、クライアント側で受信です。途中に独立したファイアウォールがあることを示す図ではありません。</desc>
<rect class="port-node port-boundary" x="4" y="5" width="176" height="192" rx="9"/><rect class="port-node port-boundary" x="240" y="5" width="176" height="192" rx="9"/>
<rect class="port-node" x="13" y="13" width="158" height="42" rx="9"/><rect class="port-node" x="249" y="13" width="158" height="42" rx="9"/>
<text x="92" y="30">クライアントPC</text><text x="328" y="30">ファイルサーバー</text>
<text x="92" y="47" class="port-muted">端末側のルールで判定</text><text x="328" y="47" class="port-muted">サーバー側のルールで判定</text>
<text x="92" y="78" class="port-emphasis">送信通信（Outbound）</text><text x="328" y="78" class="port-emphasis">受信通信（Inbound）</text>
<text x="210" y="100" class="port-emphasis">要求：宛先 TCP 445</text><path class="port-line" d="M92 111H328l-6 -5m6 5l-6 5"/>
<path class="port-guide" d="M13 128H407"/>
<text x="92" y="151" class="port-data-text">受信通信（Inbound）</text><text x="328" y="151" class="port-data-text">送信通信（Outbound）</text>
<text x="210" y="173" class="port-data-text">応答：サーバーからクライアントへ</text><path class="port-line port-data-line" d="M328 184H92l6 -5m-6 5l6 5"/>
</svg>
</figure>

同じ要求でも、送る機器から見れば送信（Outbound）、受け取る機器から見れば受信（Inbound）です。

通信の状態を管理するステートフルファイアウォールでは、許可された通信に対応する戻りの通信も、通常は自動的に許可されます。

そのため、クライアント側で一時的に使用されるポート番号を、すべて個別に開放する必要があるとは限りません。

### 必要な通信だけを許可する

ファイアウォールの設定では、ポート番号だけでなく、通信元や通信先、利用目的を明確にすることが重要です。例えば、社内ファイルサーバーへの通信を許可する場合、以下のように通信要件を整理します。

<div class="wsus-cloud-table port-table">

| 確認項目 | 設定例 |
|---|---|
| 通信元 | 社内クライアントネットワーク |
| 通信先 | ファイルサーバー |
| プロトコル | TCP |
| 宛先ポート | 445 |
| 利用目的 | 社内ファイル共有 |

</div>

通信障害を解消するために、すべてのポートを許可したり、ファイアウォールを無効化したりする方法は、通常の運用として適切ではありません。必要な通信だけを許可し、設定変更の内容や目的を記録しておきましょう。また、システムの廃止や構成変更によって不要になったルールは、影響を確認したうえで削除します。

### ポート番号とセキュリティ

ポート番号だけで、実際の通信内容や安全性を判断することはできません。例えば、443番ポートは一般的にHTTPSで使用されますが、443番ポートを使用している通信が、必ずHTTPSであるとは限りません。

また、リモートデスクトップなどのポート番号を標準とは異なる番号に変更しても、それだけで十分なセキュリティ対策になるわけではありません。通信の安全性を確保するには、通信元の制限、認証、暗号化、セキュリティ更新など、サービスに応じた対策が必要です。

<div class="standard-callout standard-callout--key"><strong>重要ポイント</strong><p>ポート番号は通信を識別するための情報であり、通信の安全性を保証するものではありません。</p></div>

### Windowsで通信状況を確認する

Windowsでは、PowerShellやコマンドプロンプトを使用して、ポートの接続状況や待ち受け状況を確認できます。

<p><small>※以下のコマンドで使用するIPアドレスやポート番号は例です。実際の調査では、対象となる機器やサービスの情報に置き換えて実行してください。</small></p>

#### Test-NetConnection

指定した接続先のTCPポートに接続できるかを確認するPowerShellコマンドです。

**実行場所：** 接続元のPC

```powershell
Test-NetConnection -ComputerName 192.168.1.10 -Port 443
```

実行結果の `TcpTestSucceeded` を確認します。

<div class="wsus-cloud-table port-table">

| 結果 | 内容 |
|---|---|
| True | TCP接続に成功した |
| False | TCP接続を確立できなかった |

</div>

`TcpTestSucceeded` が `True` であっても、認証やアプリケーションの処理が正常に行われることまで保証されるわけではありません。

接続に失敗した場合でも、必ずしもファイアウォールが原因とは限りません。

また、このコマンドではTCP接続の成否を確認できますが、UDPポートへの通信確認には対応していません。

#### netstat

現在のネットワーク接続や、使用されているポート番号などを確認するコマンドです。

**実行場所：** 調査対象のPC・サーバー

```powershell
netstat -ano
```

主に以下の情報を確認できます。

- 通信プロトコル
- ローカルのIPアドレスとポート番号
- 通信相手のIPアドレスとポート番号
- TCP接続の状態
- プロセスID（PID）

TCPの `LISTENING` は、接続を待ち受けている状態を表します。

`ESTABLISHED` は、TCP接続が確立されている状態です。

#### Get-NetTCPConnection

TCPの接続状況を確認するPowerShellコマンドです。

**実行場所：** 待ち受け状況を確認するPC・サーバー

```powershell
Get-NetTCPConnection -State Listen
```

ローカルコンピューターで、TCP接続を待ち受けているポートを確認できます。

特定のポート番号を確認したい場合は、以下のように指定します。

```powershell
Get-NetTCPConnection -LocalPort 443 -State Listen
```

#### Get-NetUDPEndpoint

UDPで使用されているローカルのIPアドレスやポート番号などを確認するPowerShellコマンドです。

**実行場所：** UDPポートの使用状況を確認するPC・サーバー

```powershell
Get-NetUDPEndpoint
```

特定のUDPポートを確認する場合は、以下のように指定します。

```powershell
Get-NetUDPEndpoint -LocalPort 53
```

UDPにはTCPのような接続確立の仕組みがないため、`LISTENING` や `ESTABLISHED` といったTCPの接続状態は表示されません。

### TCPとUDPの確認方法の違い

TCPでは、指定したポートへの接続が確立できるかどうかを確認できます。

一方、UDPではTCPのような接続確立を行わないため、同じ方法で通信の成否を判断することはできません。

UDP通信を調査する際には、利用するサービスに応じた確認方法を選択します。

<div class="wsus-cloud-table port-table">

| サービス | 確認方法の例 |
|---|---|
| DNS | 名前解決の実行結果を確認する |
| NTP | 時刻サーバーからの応答や同期状況を確認する |
| DHCP | IPアドレスの取得状況やサーバーのログを確認する |
| その他のUDP通信 | アプリケーションの動作や通信ログを確認する |

</div>

例えば、DNSサーバーの動作を確認する場合は、以下のコマンドを使用できます。

**実行場所：** 名前解決を確認するPC

```powershell
Resolve-DnsName example.com -Server 192.168.1.10 -DnsOnly
```

名前解決の結果から、指定したDNSサーバーが問い合わせに応答できるかを確認します。

ただし、DNSではTCPが使用される場合もあるため、名前解決に成功しただけでは、UDP通信が正常に行われたことまで断定できません。

通信プロトコルや実際の送受信状況を詳しく確認する必要がある場合は、ファイアウォールのログやパケットキャプチャなどを使用します。

## <span class="wsus-section-heading-icon is-red" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 6h8M9 6V4h6v2M7 10h10v6a5 5 0 0 1-10 0v-6Z"/><path d="M3 13h4M17 13h4M4 18l3-1M20 18l-3-1"/></svg></span>よくあるトラブル {#common-issues}

<div class="trouble-grid">
<div><span aria-hidden="true">1</span><h3>Pingは通るがサービスに接続できない</h3><p><strong>主な原因</strong><br>必要な通信の遮断、サービスの停止、宛先ポートの指定誤り。</p><p class="port-trouble-check"><strong>確認ポイント</strong><br>共有フォルダーなどが開けない場合は、対象ポートとサーバーの稼働を確認し、TCPなら <code>Test-NetConnection</code> などで接続を試します。</p></div>
<div><span aria-hidden="true">2</span><h3>ファイアウォールで許可しても接続できない</h3><p><strong>主な原因</strong><br>TCP・UDP、通信元・通信先、方向の指定違い。途中の別の機器での遮断や、接続先が待ち受けていない可能性もあります。</p><p class="port-trouble-check"><strong>確認ポイント</strong><br>製品の通信要件と実際の設定を照合し、端末・サーバー・ネットワーク機器・クラウドなど経路全体を確認します。</p></div>
<div><span aria-hidden="true">3</span><h3>ポート番号の競合でサービスが起動しない</h3><p><strong>主な原因</strong><br>別のアプリケーションや重複起動したサービスが同じポートを使用している。または、サービスのポート設定に誤りがある。</p><p class="port-trouble-check"><strong>確認ポイント</strong><br><code>netstat -ano</code> で対象ポートのPIDを確認します。停止や設定変更の前に既存システムへの影響を確認します。</p></div>
<div><span aria-hidden="true">4</span><h3>TCP接続には成功するがサービスを利用できない</h3><p><strong>主な原因</strong><br>ユーザー認証、アクセス権、証明書・暗号化通信、アプリケーション内部のエラー。例えば、TCP 443に接続できても証明書の問題でWebサイトを表示できない場合があります。</p><p class="port-trouble-check"><strong>確認ポイント</strong><br>アプリケーションのエラーメッセージとサーバー側のログを確認します。</p></div>
</div>

PingはTCP・UDPのポート番号を使いません。ICMPへの応答を制限する環境では、Pingに失敗してもサービスは利用できる場合があります。

#### ポートを使用しているプロセスを確認する

同じプロトコル・ローカルIPアドレス・ポート番号で、複数のサービスが別々に待ち受けようとすると、通常は競合します。

確認したプロセスIDから、以下のPowerShellコマンドで該当するプロセスを調べることができます。

**実行場所：** 対象のプロセスが動作しているPC・サーバー

```powershell
Get-Process -Id 1234
```

※1234はプロセスIDの例です。

### よくある勘違いと正しい考え方

<div class="wsus-practice-comparison">
<div class="wsus-practice-heading wsus-practice-heading--warning"><span class="wsus-practice-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg></span><strong>よくある勘違い</strong></div>
<div class="wsus-practice-heading wsus-practice-heading--recommended"><span class="wsus-practice-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg></span><strong>正しい考え方</strong></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>1</span><p>TCPは遅く、UDPは速い。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>1</span><p>UDPは通信の仕組みがシンプルですが、必ずしもTCPより速いとは限りません。実際の通信性能は、ネットワーク環境やアプリケーションの仕組みによって異なります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>2</span><p>UDPでは信頼性の高い通信ができない。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>2</span><p>UDP自体には再送や受信確認の仕組みがありませんが、QUICのように、それらの仕組みを独自に備えた通信プロトコルもあります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>3</span><p>HTTPSは必ずTCPの443番ポートを使用する。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>3</span><p>一般的なHTTPS通信ではTCPの443番ポートが使用されますが、HTTP/3ではQUICを利用し、一般的にUDPの443番ポートが使用されます。また、ポート番号はサービスの設定によって異なる場合があります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>4</span><p>同じポート番号なら、TCPでもUDPでも通信できる。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>4</span><p>TCPとUDPのポート番号は、それぞれ独立して扱われます。例えば、TCPの53番ポートを許可しても、UDPの53番ポートが自動的に許可されるわけではありません。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>5</span><p>Pingが通ればサービスも利用できる。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>5</span><p>Pingは通信相手からのICMP応答を確認するものであり、TCPやUDPのポートを使用するサービスへの接続を確認するものではありません。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>6</span><p>ポートを開放すればサービスに接続できる。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>6</span><p>ファイアウォールで通信を許可するだけでは、サービスを利用できるとは限りません。通信経路やサービスの稼働状況、ポートの待ち受け状況なども確認する必要があります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>7</span><p>ポート番号を変更すれば安全になる。</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>7</span><p>ポート番号の変更だけでは、十分なセキュリティ対策にはなりません。通信元の制限、認証、暗号化、セキュリティ更新など、サービスに応じた対策が必要です。</p></div>
</div>

## <span class="wsus-section-heading-icon is-blue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></span>まとめ {#page-summary}

<div class="takeaway-card"><ul>
<li><span class="takeaway-number">01</span><p class="takeaway-content"><span class="takeaway-lead"><strong>TCPとUDPでは接続の仕組みが異なる</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">TCPには接続確立、受信確認、再送の仕組みがあり、UDPは接続確立を必要としません。</span></p></li>
<li><span class="takeaway-number">02</span><p class="takeaway-content"><span class="takeaway-lead"><strong>ポート番号には送信元と宛先がある</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">TCPとUDPのポート番号は別々に管理されます。</span></p></li>
<li><span class="takeaway-number">03</span><p class="takeaway-content"><span class="takeaway-lead"><strong>通信許可と待ち受けは別々に確認する</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">ファイアウォールで許可されていても、サービスが指定されたポートで待ち受けているとは限りません。</span></p></li>
<li><span class="takeaway-number">04</span><p class="takeaway-content"><span class="takeaway-lead"><strong>ポート番号だけでは通信内容や安全性は分からない</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">利用するサービスと通信の条件を確認します。</span></p></li>
<li><span class="takeaway-number">05</span><p class="takeaway-content"><span class="takeaway-lead"><strong>Ping、TCP接続、サービスの動作は別の確認項目</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">一つの確認に成功しても、ほかの確認が不要になるわけではありません。</span></p></li>
<li><span class="takeaway-number">06</span><p class="takeaway-content"><span class="takeaway-lead"><strong>ファイアウォールでは必要な通信だけを許可する</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">システムの利用目的と通信要件を明確にし、許可する範囲を絞ります。</span></p></li>
</ul></div>

## 関連ページ

<div class="related-pages">
<a href="./subnet-mask-cidr"><span>ネットワーク</span><strong>IPアドレスとサブネット</strong><p>通信先の識別とネットワークの範囲</p></a>
<a href="./dns"><span>ネットワーク</span><strong>DNS</strong><p>名前をIPアドレスに対応付ける仕組み</p></a>
<a href="./dhcp"><span>ネットワーク</span><strong>DHCP</strong><p>IPアドレスなどを自動配布する仕組み</p></a>
<a href="./firewall"><span>ネットワーク</span><strong>ファイアウォール</strong><p>必要な通信を許可し、不要な通信を制限する仕組み</p></a>
<PublicationLink page="/windows/active-directory"><span>Windows・認証基盤</span><strong>Active Directory</strong><p>ユーザーや機器の認証を支える仕組み</p></PublicationLink>
<a href="../windows/wsus"><span>Windows・認証基盤</span><strong>WSUS</strong><p>社内でWindows更新プログラムを管理する仕組み</p></a>
</div>

<style scoped>
.port-intro .article-summary { margin-block: 6px; }
.port-intro { margin-block: 14px 16px; }

.dns-scenario-grid .scenario-point {
  padding-block: 6px;
  line-height: 1.5;
}

.trouble-grid > div { min-width: 0; }
.trouble-grid .port-trouble-check {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-divider);
}

.port-diagram {
  padding: clamp(8px, 2.5vw, 20px);
}

.port-diagram svg {
  display: block;
  width: 100%;
  max-width: 580px;
  height: auto;
  margin-inline: auto;
}

.port-mechanisms .diagram-panel {
  min-width: 0;
  margin: 0;
}

.port-mechanisms .diagram-title { margin-bottom: 10px; }
.port-diagram--direction svg { max-width: 560px; }

.port-diagram text {
  fill: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
  text-anchor: middle;
}

.port-diagram .port-muted {
  fill: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 400;
}

.port-diagram .port-emphasis {
  fill: var(--vp-c-brand-1);
  font-weight: 800;
}

.port-node {
  fill: var(--vp-c-bg);
  stroke: var(--vp-c-divider);
}

.port-selected-node { stroke: var(--vp-c-brand-1); }

.port-boundary {
  fill: none;
  stroke: var(--vp-c-divider);
}

.port-line, .port-guide { fill: none; stroke-width: 1.5; }
.port-line { stroke: var(--vp-c-brand-1); stroke-linecap: round; stroke-linejoin: round; }
.port-guide { stroke: var(--vp-c-divider); stroke-dasharray: 4 4; }

.port-phase-setup { fill: var(--vp-c-brand-soft); }
.port-phase-data { fill: var(--vp-c-green-soft); }
.port-diagram .port-phase-label { font-size: 11px; fill: var(--vp-c-brand-1); }
.port-diagram .port-data-text { fill: var(--vp-c-green-1); font-weight: 800; }
.port-data-line { stroke: var(--vp-c-green-1); }

.wsus-cloud-table.port-table :deep(table) {
  min-width: 0;
  table-layout: auto;
}

.port-table--services :deep(:is(th, td):nth-child(2)),
.port-table--services :deep(:is(th, td):nth-child(3)) {
  width: 1%;
  white-space: nowrap;
}

@media (max-width: 560px) {
  .port-table--services :deep(:is(th, td)) { padding-inline: 6px; }
}
</style>
