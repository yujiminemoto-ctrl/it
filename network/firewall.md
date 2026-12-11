---
title: ファイアウォール
description: ファイアウォールの仕組みと、社内ITでの通信障害の確認方法を解説します。
outline: false
pageClass: wsus-page registry-page firewall-page
lastUpdated: false
---

# ファイアウォール

<p class="article-subtitle">ネットワーク通信を制御し、必要な通信を許可しながら不要なアクセスを防ぐための基本知識</p>
<p class="article-summary">ファイアウォールは、社内ネットワークやPC、サーバーを保護するために使われます。このページでは、通信を許可・拒否する仕組みと、通信障害が起きたときの確認方法を説明します。</p>

<div class="wsus-meta-standard">
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 4.5 6.2 4.5 9S15 17.8 12 21M12 3c-3 3.2-4.5 6.2-4.5 9S9 17.8 12 21"/></svg></span><span>対象環境</span><strong>社内ネットワーク、Windows 11、<br>Windows Server、クラウド環境</strong></div>
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span><span>読了目安</span><strong>20～30分</strong></div>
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

## 概要

ファイアウォールは、設定されたルールに基づいて通信を許可・拒否する仕組みです。社内とインターネットの境界だけでなく、社内ネットワーク同士の間や、PC・サーバーの内部でも使われます。

<div class="standard-callout standard-callout--key"><strong>通信経路があることと、通信が許可されていることは別</strong><p>宛先までの経路があっても、途中の機器や接続先で通信が制限されることがあります。障害調査では、経路と許可の両方を確認します。</p></div>

## <span class="wsus-section-heading-icon is-green" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.8 1.95c-1.2.8-1.6 1.3-1.6 2.55M12 17h.01"/></svg></span>ファイアウォールはなぜ重要なのか {#why-important}

<div class="registry-root-grid">
<div><strong>01　不要なアクセスを抑える</strong><p>外部や別の社内ネットワークから、業務に不要な通信を制限できます。</p></div>
<div><strong>02　業務に必要な通信を通す</strong><p>必要な接続先やサービスに範囲を絞って通信を許可できます。</p></div>
<div><strong>03　端末やサーバーを保護する</strong><p>同じ社内ネットワークでも、端末ごとに不要な受信通信を制限できます。</p></div>
<div><strong>04　通信障害を切り分ける</strong><p>適用ルールやログから、通信がどこで制限されたかを調べる手がかりが得られます。</p></div>
</div>

## <span class="wsus-section-heading-icon is-cyan" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3.5 20c.4-4.2 2.3-6.3 5.5-6.3s5.1 2.1 5.5 6.3M14.5 14.5c3.5-.4 5.5 1.4 6 5.5"/></svg></span>実際の利用シーン {#typical-scenarios}

<div class="registry-scenario-grid registry-scenario-grid--compact-labels">
<div class="scenario-card"><p class="scenario-kicker">利用シーン 01</p><h3>インターネットからの不要なアクセスを遮断する</h3><p><strong>状況</strong><br>社内ネットワークをインターネットに接続している。</p><p><strong>具体例</strong><br>社外から社内PCやサーバーへの不要な新規接続を拒否し、業務上必要な通信だけを許可します。</p><p class="scenario-point"><strong>確認ポイント</strong><br>外部から許可されている通信と、その必要性を確認します。</p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 02</p><h3>業務サーバーへのアクセス元を制限する</h3><p><strong>状況</strong><br>業務サーバーへのアクセスを、利用する部門や管理者に応じて制限したい。</p><p><strong>具体例</strong><br>一般社員からは業務システムへの通信を許可し、サーバーの管理用ポートへの通信は管理用ネットワークからのみ許可します。</p><p class="scenario-point"><strong>確認ポイント</strong><br>送信元IPアドレス、宛先IPアドレス、プロトコル、宛先ポートの許可範囲を確認します。</p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 03</p><h3>社内PCへの不要な接続を制限する</h3><p><strong>状況</strong><br>社内LANに多数のWindows PCが接続されている。</p><p><strong>具体例</strong><br>Windowsファイアウォールを利用して、ほかのPCからの不要なファイル共有やリモート接続を制限します。</p><p class="scenario-point"><strong>確認ポイント</strong><br>受信の規則、接続元のIPアドレスの範囲、ネットワークプロファイルを確認します。</p></div>
<div class="scenario-card"><p class="scenario-kicker">利用シーン 04</p><h3>社内から外部への通信を制限する</h3><p><strong>状況</strong><br>業務上必要のない外部サービスへの通信を制限したい。</p><p><strong>具体例</strong><br>管理対象のPCやサーバーから外部への通信について、業務上必要な通信先やプロトコルなどを許可し、それ以外の通信を制限します。</p><p class="scenario-point"><strong>確認ポイント</strong><br>業務上の通信要件、送信ルール、許可する通信先の範囲を確認します。</p></div>
</div>

## <span class="wsus-section-heading-icon is-purple" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 14.8 6L14.5 3h-5l-.3 3A8 8 0 0 0 7.5 7L5 6.1 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 1.7 1l.3 3h5l.3-3a8 8 0 0 0 1.7-1l2.5 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z"/></svg></span>基本的な仕組み {#how-it-works}

### A. ファイアウォールの基本を理解する

#### ファイアウォールとは

通信のIPアドレスやプロトコル、ポート番号などを確認し、ルールに従って制御します。製品によっては、アプリケーションや利用者なども条件にできます。許可された通信の中身まで常に安全とは限らないため、認証、更新、端末の保護も必要です。

#### ファイアウォールが配置される場所

ネットワーク型は、社内とインターネットの境界や、社内の異なるネットワーク間などに配置されます。ホスト型は個々のPCやサーバーのOS上で動き、その端末自身の通信を制御します。クラウドでも、環境に応じてネットワーク側と仮想マシン側の両方で制御されます。

#### ネットワーク型とホスト型ファイアウォール

<div class="fw-figure fw-placement">
<div class="fw-node">インターネット</div>
<div class="fw-node fw-boundary">ネットワーク型ファイアウォール</div>
<div class="fw-node">社内ネットワーク</div>
<div class="fw-hosts">
<div class="fw-node"><strong>社内PC</strong><span>内部：ホスト型ファイアウォール</span></div>
<div class="fw-node"><strong>サーバー</strong><span>内部：ホスト型ファイアウォール</span></div>
</div>
</div>

ネットワーク型はネットワーク間、ホスト型は端末自身の通信を制御します。図は配置の一例です。

<div class="standard-callout standard-callout--info"><strong>1つの通信が複数の場所で制御される</strong><p>ネットワーク側で許可されていても、接続先のホスト型ファイアウォールが拒否することがあります。</p></div>

#### VLAN・ルーティング・ファイアウォールの違い

<div class="wsus-cloud-table">

| 仕組み | 役割 |
| --- | --- |
| VLAN | レイヤー2ネットワークを論理的に分ける |
| ルーティング | 宛先へ通信を届ける経路を選ぶ |
| ファイアウォール | 条件に応じて通信を許可・拒否する |

</div>

<div class="standard-callout standard-callout--key"><strong>VLANを分けるだけではアクセス制御は完成しない</strong><p>別々のVLAN間に経路がある場合、どの通信を通すかはファイアウォールなどの制御設定を確認します。</p></div>

### B. 通信を許可・拒否する仕組み

#### ファイアウォールルールとは

ファイアウォールルールは、どのような通信を許可・拒否するかを定めた設定です。一般的には、次のような条件を組み合わせて通信を制御します。

<div class="wsus-cloud-table">

| ルールの主な設定項目 | 内容 |
| --- | --- |
| 送信元IPアドレス | どの機器やネットワークからの通信か |
| 宛先IPアドレス | どの機器やネットワークへの通信か |
| プロトコル | TCP、UDP、ICMPなどの通信の種類 |
| 送信元ポート | TCPやUDPで通信元が使用するポート番号 |
| 宛先ポート | TCPやUDPで通信先が使用するポート番号 |
| 通信方向 | 受信通信か送信通信かなど |
| 動作 | 条件に一致した通信を許可するか拒否するか |

</div>

製品によっては、アプリケーションや利用者なども条件として使用できます。また、ICMPなど、TCPやUDPのポート番号を使用しない通信もあります。

#### IPアドレスとポート番号の関係

IPアドレスは通信相手を識別します。TCPやUDPのポート番号は、同じ機器上でどのサービスや通信を扱うかを区別する番号です。

#### 送信元ポートと宛先ポート

たとえば、クライアントが業務サーバーのHTTPSサービスへ接続する場合、クライアント側の一時的なポートが送信元、サーバー側のサービス用ポートが宛先になります。応答では送信元と宛先が逆になります。

<div class="wsus-cloud-table">

| 項目 | 接続要求の例 |
| --- | --- |
| 送信元 | 社員PC：`192.168.10.50`、TCPポート `51000` |
| 宛先 | 業務サーバー：`192.168.20.10`、TCPポート `443` |

</div>

#### よく使われるポート番号

<div class="wsus-cloud-table">

| サービス | プロトコル | 一般的な宛先ポート |
| --- | --- | --- |
| HTTP | TCP | 80 |
| HTTPS | TCP（HTTP/3では通常UDP） | 443 |
| DNS | UDP／TCP | 53 |
| SMB | TCP | 445 |
| リモートデスクトップ（RDP） | TCP／UDP | 3389 |
| SSH | TCP | 22 |

</div>

番号は一般的な例です。実際のプロトコルやポートはサービスの構成によって異なります。

<div class="standard-callout standard-callout--info"><strong>ポート番号だけでは通信の安全性を判断できない</strong><p>TCP 443はHTTPSによく使われますが、番号だけでHTTPSであることや通信の安全性を判断することはできません。サービスと通信先も確認します。</p></div>

#### ファイアウォールルールの具体例

業務サーバー（`192.168.20.10`）でHTTPSの業務システムが稼働している例です。表はルールの一部で、記載がない通信の扱いはほかのルールと既定動作によります。

<div class="wsus-cloud-table">

| 送信元 | 宛先 | プロトコル | 宛先ポート | 動作 |
| --- | --- | --- | --- | --- |
| 社員用：`192.168.10.0/24` | `192.168.20.10` | TCP | 443 | 許可 |
| 社員用：`192.168.10.0/24` | `192.168.20.10` | TCP | 3389 | 拒否 |
| 来客用：`192.168.30.0/24` | `192.168.20.10` | すべて | 指定なし | 拒否 |

</div>

TCP 3389の拒否は、この条件のTCP通信に対する例です。UDPや別ポートを使うRDPの通信まで拒否するという意味ではありません。

#### 通信条件によって許可・拒否を判断する

<div class="fw-figure">
<p class="fw-destination"><strong>3つの通信に共通する宛先：業務サーバー</strong> <code>192.168.20.10</code></p>
<div class="fw-route is-allowed"><div class="fw-node">社員用 <code>192.168.10.0/24</code><br>TCP／宛先443</div><span class="fw-arrow" aria-hidden="true"></span><div class="fw-node fw-boundary">ファイアウォール<br><strong class="fw-result">許可</strong></div><span class="fw-arrow" aria-hidden="true"></span><div class="fw-node">業務サーバー<br><code>192.168.20.10</code></div></div>
<div class="fw-route is-blocked"><div class="fw-node">社員用 <code>192.168.10.0/24</code><br>TCP／宛先3389</div><span class="fw-arrow" aria-hidden="true"></span><div class="fw-node fw-boundary">ファイアウォール<br><strong class="fw-result">拒否・ここで停止</strong></div></div>
<div class="fw-route is-blocked"><div class="fw-node">来客用 <code>192.168.30.0/24</code><br>全プロトコル／宛先ポート指定なし</div><span class="fw-arrow" aria-hidden="true"></span><div class="fw-node fw-boundary">ファイアウォール<br><strong class="fw-result">拒否・ここで停止</strong></div></div>
</div>

図はファイアウォールの判定結果を示しています。通過が許可されても、業務システムへの接続成功を保証するものではありません。

#### 受信通信と送信通信

受信は確認対象の機器に入る通信、送信はその機器から出る通信です。社員PCからサーバーへ接続する要求は、社員PCでは送信、サーバーでは受信です。

<div class="standard-callout standard-callout--key"><strong>どの機器を基準に見ているかを確認する</strong><p>同じ通信でも、確認対象が変わると受信・送信の見方が変わります。</p></div>

#### 通信の状態を確認する仕組み

ステートフルインスペクションとは、通信の状態や履歴を管理し、その情報を利用して通信の許可・拒否を判断する仕組みです。

1. 社内PC → Webサーバー：**接続開始を許可**
2. 社内PC ← Webサーバー：**対応する応答を許可**
3. Webサーバーから社内PCへの未許可の新規接続：**拒否（ファイアウォールで停止）**

許可された通信への応答と、許可されていない新規受信接続を区別して制御する構成例です。

TCPだけに限らず、UDPでも送信先やポート、経過時間などを手がかりに応答を関連付ける実装があります。

#### ルールに一致しない通信の扱い

設定されたルールに一致しなかった通信は、ファイアウォールの既定動作に従います。

<div class="registry-root-grid">
<div><strong>既定で許可する構成</strong><p>どのルールにも一致しなかった通信を許可します。</p></div>
<div><strong>既定で拒否する構成</strong><p>どのルールにも一致しなかった通信を拒否します。</p></div>
</div>

業務サーバーへのアクセスなどでは、必要な通信だけを許可する考え方が重要です。複数のルールに一致した場合の判定順序や優先関係は、製品と設定によって異なります。

<div class="standard-callout standard-callout--admin"><strong>対象ルールだけで判断しない</strong><p>現在適用されているほかのルール、優先関係、既定動作を合わせて確認します。</p></div>

### C. Windowsでの確認と通信障害の調査 {#windows-firewall}

#### Windowsのファイアウォール

Windowsファイアウォールは、PCやサーバーのOSに組み込まれたホスト型ファイアウォールです。端末自身の受信・送信を制御します。

企業環境では、グループポリシー（GPO）やMicrosoft Intuneなどでファイアウォールの設定を管理している場合があります。ローカルの設定だけでなく、組織から適用されているポリシーも確認します。

#### Windowsファイアウォールの既定動作

<div class="wsus-cloud-table">

| 通信方向 | 標準的な既定動作 |
| --- | --- |
| 受信通信 | 許可ルールに該当しない新規接続をブロックする |
| 送信通信 | ブロックルールに該当しない通信を許可する |

</div>

これはWindowsファイアウォールの標準的な既定動作です。組織のポリシーや端末の設定によって異なる動作が適用される場合があります。

Windowsファイアウォールでは、一般的な許可ルールと明示的なブロックルールが競合すると、通常はブロックルールが優先されます。ただし、特殊な規則による例外もあります。

#### ネットワークプロファイルとは

接続しているネットワークの種類に応じて規則を適用する仕組みです。

<div class="registry-card-grid">
<div><strong>ドメイン</strong><p>Active Directoryドメインに参加している端末が、接続先ネットワークでドメインコントローラーへの認証を行えたときに適用されます。ドメイン参加だけで決まるわけではありません。</p></div>
<div><strong>プライベート</strong><p>信頼できるネットワークに対して指定するプロファイルです。</p></div>
<div><strong>パブリック</strong><p>信頼できると判断していないネットワークで使うプロファイルです。公共Wi-Fiなどが該当します。</p></div>
</div>

<div class="standard-callout standard-callout--info"><strong>同じPCでも適用されるルールが変わる場合がある</strong><p>接続先が変わったときは、現在のプロファイルを確認します。通信できないという理由だけでプロファイルを変更せず、社内の管理方針に従います。</p></div>

#### Windowsファイアウォールの設定を確認する

<div class="process-steps firewall-open-flow">
<div><span>01</span><section><h3>WindowsキーとRキーを押す</h3></section></div>
<b aria-hidden="true">→</b>
<div><span>02</span><section><h3><code>wf.msc</code> を入力する</h3></section></div>
<b aria-hidden="true">→</b>
<div><span>03</span><section><h3>「OK」を選択する</h3></section></div>
</div>

ファイアウォールの詳細管理画面が開きます。表示名や項目はバージョンや管理環境によって異なる場合があります。ここでは設定を変更せず、確認に必要な権限で現在の状態を確認します。

<div class="wsus-cloud-table">

| 主な項目 | 確認内容 |
| --- | --- |
| 受信の規則 | ほかの機器から対象機器に入る通信のルール |
| 送信の規則 | 対象機器からほかの機器に出る通信のルール |
| プロファイル | どのネットワークプロファイルに適用されるか |
| 有効・無効 | 規則が有効か |
| 操作 | 許可するか、ブロックするか |
| プロトコルとポート | プロトコルとローカル・リモートのポート |
| スコープ | 対象となるローカル・リモートのIPアドレス範囲 |

</div>

「ローカル」は確認対象の機器、「リモート」は通信相手です。受信ではローカルが宛先、送信ではローカルが送信元です。ローカルの規則だけでなく、組織のポリシーを含む適用状態も確認します。

#### 通信テストで接続状態を確認する

接続元のPCでPowerShellを開き、対象サービスのTCPポートを確認します。

```powershell
Test-NetConnection -ComputerName 192.168.20.10 -Port 443
```

この例では、実行したPCから業務サーバーのTCP 443に接続できるかを確認します。UDPポートの確認には使えません。

<div class="registry-root-grid">
<div><strong><code>TcpTestSucceeded : True</code></strong><p>指定したTCPポートへの接続に成功しました。</p></div>
<div><strong><code>TcpTestSucceeded : False</code></strong><p>指定したTCPポートへの接続に成功しませんでした。</p></div>
</div>

<div class="standard-callout standard-callout--key"><strong>テスト結果だけで原因やサービスの状態を断定しない</strong><p>TCP接続に成功しても、業務画面や認証が正常とは限りません。接続できない場合も、ファイアウォールだけでなく、経路やサービスの稼働・待ち受け状態を確認します。</p></div>

#### pingとTCPポート確認の違い

<div class="wsus-cloud-table">

| 確認方法 | 分かること |
| --- | --- |
| `ping` | ICMPエコー要求への応答。個別のサービスやTCPポートの接続は確認できない |
| `Test-NetConnection -Port` | 指定した宛先へのTCP接続の可否。アプリケーション全体の動作は確認できない |

</div>

pingに応答しなくても、HTTPSによるWebアクセスが可能な場合があります。

反対に、pingに応答していても、目的のTCPポートへの接続ができない場合があります。

#### ファイアウォールのログを確認する

調査対象の時刻、通信方向、送信元・宛先IP、プロトコル、ポートを特定し、ログに記録された許可・破棄の結果と照らし合わせます。Windowsファイアウォールの保存先の例は次のとおりです。

```text
%SystemRoot%\System32\LogFiles\Firewall\pfirewall.log
```

<div class="standard-callout standard-callout--info"><strong>ログの記録内容と保存先は設定で変わる</strong><p>プロファイルごとに記録対象や保存先が異なる場合があります。記録が無効なら、該当するログがないこともあります。ログがないだけで通信が許可・拒否されたと判断しないでください。</p></div>

Windowsでの確認に使える公式資料：[Windowsファイアウォールの概要](https://learn.microsoft.com/ja-jp/windows/security/operating-system-security/network-security/windows-firewall/)、[管理ツール](https://learn.microsoft.com/ja-jp/windows/security/operating-system-security/network-security/windows-firewall/tools)、[既定動作とログ設定](https://learn.microsoft.com/ja-jp/windows/security/operating-system-security/network-security/windows-firewall/configure-with-command-line)、[Test-NetConnection](https://learn.microsoft.com/ja-jp/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps)。

## <span class="wsus-section-heading-icon is-orange" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 12l2.2 2.2 4.8-5"/></svg></span>管理者のポイント {#administrator-checks}

<div class="admin-principles registry-admin-grid">
<div><span>01</span><strong>通信条件を特定する</strong><p>接続元・接続先と対象のサービスを整理し、プロトコルや宛先ポートを確認します。</p></div>
<div><span>02</span><strong>経路上のファイアウォールを把握する</strong><p>接続元、ネットワーク境界、接続先のどこで通信が制御されるかを把握します。</p></div>
<div><span>03</span><strong>必要な通信だけを許可する</strong><p>業務要件に合わせ、対象のアドレスやサービスを必要な範囲に絞ります。</p></div>
<div><span>04</span><strong>適用されているルールを確認する</strong><p>規則の有効状態、方向、適用範囲、プロファイル、優先関係を確認します。</p></div>
<div><span>05</span><strong>ログと実際の症状を照らし合わせる</strong><p>記録の時刻・宛先・通信条件が障害時の状況と一致するかを確認します。</p></div>
<div><span>06</span><strong>設定変更を記録する</strong><p>許可の目的、対象範囲、変更理由と日時を残し、後から見直せるようにします。</p></div>
</div>

### ファイアウォールが原因と考えられる場合の確認順序

1. **通信条件を確認する** — 接続元、接続先、プロトコル、宛先ポートを整理します。
2. **接続先と通信経路を確認する** — サービスの稼働・待ち受け、IP設定、ルーティングを確認します。
3. **適用されている通信ルールを確認する** — 端末側、サーバー側、ネットワーク側を確認します。
4. **接続テストとログを確認する** — 同じ通信条件で試し、その結果をログと照らし合わせます。

<div class="standard-callout standard-callout--warning"><strong>調査のためにファイアウォールを安易に無効化しない</strong><p>本来制限すべき通信まで許可されるおそれがあります。設定変更が必要な場合は、社内手順に従い、影響範囲と元の設定に戻す方法を事前に確認します。</p></div>

## <span class="wsus-section-heading-icon is-red" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 6h8M9 6V4h6v2M7 10h10v6a5 5 0 0 1-10 0v-6Z"/><path d="M3 13h4M17 13h4M4 18l3-1M20 18l-3-1"/></svg></span>よくあるトラブル {#common-issues}

<div class="trouble-grid trouble-grid--six registry-trouble-grid">
<div><span>01</span><h3>pingの結果と実際の通信状況が一致しない</h3><p>ICMPと業務サービスでは通信条件が異なります。対象のサービスに合った方法で確認します。</p></div>
<div><span>02</span><h3>許可ルールがあるのに適用されない</h3><p>規則の有効状態、方向、プロファイル、IP範囲、プロトコルとポートが対象通信に一致するかを確認します。競合するブロックルールがないかも確認します。</p></div>
<div><span>03</span><h3>許可ルールを設定しても通信できない</h3><p>対象ルール以外に、通信経路上の設定や接続先のサービスの稼働・待ち受け状態を確認します。</p></div>
<div><span>04</span><h3>特定のPCからだけ接続できない</h3><p>正常なPCと比べて、送信元IPの制限、所属ネットワーク、端末側の規則を確認します。</p></div>
<div><span>05</span><h3>ネットワークを変更した後に通信できなくなった</h3><p>変更前後のIP設定、VLAN、Windowsのプロファイル、適用ルールを比較します。</p></div>
<div><span>06</span><h3>設定を変更しても元に戻る</h3><p>グループポリシーやIntuneによって設定が再適用されていないか、管理側のポリシーを確認します。</p></div>
</div>

### よくある勘違いと正しい考え方

<div class="wsus-practice-comparison">
<div class="wsus-practice-heading wsus-practice-heading--warning"><strong>よくある勘違い</strong></div>
<div class="wsus-practice-heading wsus-practice-heading--recommended"><strong>正しい考え方</strong></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>1</span><p>pingに応答すればすべての通信ができる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>1</span><p>プロトコルやポートごとに通信制御が異なる場合があります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>2</span><p>通信できない原因は必ずファイアウォールである</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>2</span><p>接続先の状態や通信経路なども確認します。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>3</span><p>社内ネットワークの通信はすべて安全である</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>3</span><p>社内でも必要に応じて通信を制限します。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>4</span><p>1台のファイアウォールで許可すれば通信できる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>4</span><p>経路上にあるほかの設定や接続先の状態も関係します。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>5</span><p>ファイアウォールがあればすべての攻撃を防げる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>5</span><p>端末の保護、更新、認証など、ほかの対策も必要です。</p></div>
</div>

### 管理者として覚えておきたい考え方

<div class="registry-root-grid">
<div><strong>条件</strong><p>どの機器から、どの機器への、どのような通信か。</p></div>
<div><strong>経路</strong><p>どこで通信が制御されているか。</p></div>
<div><strong>許可</strong><p>業務上必要な通信に絞って許可しているか。</p></div>
<div><strong>影響</strong><p>ルールを変更すると、どの機器や業務に影響するか。</p></div>
</div>

## <span class="wsus-section-heading-icon is-blue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></span>まとめ {#page-summary}

<div class="takeaway-card"><ul>
<li><span class="takeaway-number">01</span><p class="takeaway-content"><span class="takeaway-lead"><strong>ファイアウォールは通信を許可・拒否する仕組み</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">設定されたルールに基づいて、ネットワーク通信を制御します。</span></p></li>
<li><span class="takeaway-number">02</span><p class="takeaway-content"><span class="takeaway-lead"><strong>通信ルールは複数の条件によって決まる</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">送信元、宛先、プロトコル、ポート番号、通信方向などを確認します。</span></p></li>
<li><span class="takeaway-number">03</span><p class="takeaway-content"><span class="takeaway-lead"><strong>通信経路と通信許可は分けて考える</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">ルーティングが正しくても、ファイアウォールで制限される場合があります。</span></p></li>
<li><span class="takeaway-number">04</span><p class="takeaway-content"><span class="takeaway-lead"><strong>通信できない原因をファイアウォールだけに限定しない</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">経路、接続先の状態、接続テストとログを照らし合わせて調査します。</span></p></li>
</ul></div>

## 関連ページ

<div class="related-pages">
<a href="./vlan"><span>ネットワーク</span><strong>VLAN</strong><p>LANを論理的に分ける仕組み</p></a>
<a href="./routing"><span>ネットワーク</span><strong>ルーティング</strong><p>異なるネットワーク間の通信経路</p></a>
<a href="./ip-address"><span>ネットワーク</span><strong>IPアドレス</strong><p>ネットワーク上のアドレスの基本</p></a>
<a href="./subnet-mask-cidr"><span>ネットワーク</span><strong>サブネットマスクとCIDR</strong><p>IPアドレスが属するネットワーク範囲の判断</p></a>
<a href="../windows/remote-desktop"><span>Windows</span><strong>リモートデスクトップ</strong><p>Windowsの遠隔接続の仕組みと確認方法</p></a>
<a href="../windows/powershell"><span>Windows</span><strong>PowerShell</strong><p>Windowsの状態をコマンドで確認する基本</p></a>
<PublicationLink page="/network/ports-tcp-udp"><span>ネットワーク</span><strong>TCP・UDPとポート番号</strong></PublicationLink>
</div>

<p class="registry-last-updated">最終更新：2026/12/03</p>

<style scoped>
.process-steps.firewall-open-flow {
  display: flex;
  gap: 20px;
}

.process-steps.firewall-open-flow > div {
  box-sizing: border-box;
  width: min(16rem, 100%);
  grid-template-columns: 38px minmax(0, 1fr);
  column-gap: 10px;
}

.firewall-open-flow h3 {
  text-align: center;
}

.firewall-open-flow > b {
  align-self: center;
  color: var(--vp-c-brand-1);
}

@media (max-width: 1099px) {
  .process-steps.firewall-open-flow {
    flex-direction: column;
    width: min(16rem, 100%);
    gap: 16px;
  }

  .firewall-open-flow > b {
    transform: rotate(90deg);
  }
}
</style>
