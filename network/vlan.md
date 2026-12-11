---
title: VLAN
description: VLANの基本、スイッチの接続、IPサブネットとの違い、障害時の確認ポイントを解説します。
outline: false
pageClass: wsus-page registry-page vlan-page
lastUpdated: false
---

# VLAN

<p class="article-subtitle">社内ネットワークを論理的に分け、機器の接続関係と通信範囲を理解するための基本知識</p>
<p class="article-summary">VLANを使うと、同じネットワーク設備を使いながら、社員用PCや来客用Wi-Fiなどを用途別に分けられます。このページでは、その仕組みと通信できないときの確認方法を説明します。</p>

<div class="wsus-meta-standard">
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 4.5 6.2 4.5 9S15 17.8 12 21M12 3c-3 3.2-4.5 6.2-4.5 9S9 17.8 12 21"/></svg></span><span>対象環境</span><strong>社内LAN、管理機能付きスイッチ、<br>ルーター、無線LAN</strong></div>
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg></span><span>読了目安</span><strong>20～30分</strong></div>
  <div><span class="wsus-meta-standard__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 9h16"/></svg></span><span>更新基準</span><strong>2026年11月</strong></div>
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

VLAN（Virtual LAN）は、スイッチなどの設定によって、物理的な接続構成にとらわれず、LANを複数の論理的なネットワークに分ける仕組みです。社員用PC、サーバー、来客用Wi-Fi、プリンターなどを用途別に管理するときに使います。

同じスイッチにつないだ端末でも、異なるVLANに所属していれば、通常はレイヤー2で直接通信できません。逆に、別々のスイッチにつないでいても、スイッチ間で同じVLANが適切につながっていれば、同じ論理的なLANを利用できます。

<div class="standard-callout standard-callout--key"><strong>最初に覚えること</strong><p>機器の所属VLANはIPアドレスの数字ではなく、スイッチや無線LAN機器などの設定で決まります。VLANを分けるだけで、すべてのアクセスが禁止されるわけではありません。異なるVLAN間では通常ルーティングが必要で、実際のアクセス可否には経路と通信制御も関係します。</p></div>

## <span class="wsus-section-heading-icon is-green" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 1 1 3.8 1.95c-1.2.8-1.6 1.3-1.6 2.55M12 17h.01"/></svg></span>VLANはなぜ重要なのか {#why-important}

<div class="registry-root-grid">
<div><strong>01　用途ごとにネットワークを分けられる</strong><p>社員用PC、サーバー、来客用Wi-Fiなどを、同じ設備を使いながら用途別に分けられます。</p></div>
<div><strong>02　ネットワークの管理がしやすくなる</strong><p>部署や機器の用途に応じて、所属VLANや通信経路を整理できます。</p></div>
<div><strong>03　通信範囲を整理できる</strong><p>VLANごとにブロードキャストが届く範囲を分け、不要な広がりを抑えられます。</p></div>
<div><strong>04　トラブルの原因を絞り込みやすくなる</strong><p>IP設定に加えて、スイッチのポート設定やVLAN間の経路も確認すると、調査すべき範囲を絞り込めます。</p></div>
</div>

## <span class="wsus-section-heading-icon is-cyan" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3.5 20c.4-4.2 2.3-6.3 5.5-6.3s5.1 2.1 5.5 6.3M14.5 14.5c3.5-.4 5.5 1.4 6 5.5"/></svg></span>実際の利用シーン {#typical-scenarios}

<div class="registry-scenario-grid registry-scenario-grid--compact-labels">
<div class="scenario-card">
<p class="scenario-kicker">利用シーン 01</p>
<h3>社員用ネットワークと来客用Wi-Fiを分ける</h3>
<p><strong>状況</strong><br>社員用PCと来客が利用するWi-Fiを分けて管理したい。</p>
<p><strong>具体例</strong><br>社員用にVLAN 10、来客用にVLAN 30を使い、来客用Wi-FiのSSIDをVLAN 30に対応させます。</p>
<p class="scenario-point"><strong>確認ポイント</strong><br>SSIDとVLANの対応、IPアドレスの配布範囲、ゲートウェイ、通信許可を確認します。来客用VLANを作るだけでは、社内システムへのアクセスが必ず禁止されるわけではありません。</p>
</div>
<div class="scenario-card">
<p class="scenario-kicker">利用シーン 02</p>
<h3>同じスイッチに接続しているのに通信できない</h3>
<p><strong>状況</strong><br>同じスイッチにつないだ2台のPCが互いに通信できない。</p>
<p><strong>具体例</strong><br>PC-AのポートはVLAN 10、PC-BのポートはVLAN 20に設定され、所属が異なっています。</p>
<p class="scenario-point"><strong>確認ポイント</strong><br>ケーブルの接続先だけでなく、各ポートのVLAN設定、端末のIPアドレスとサブネットマスク、通信経路を確認します。</p>
</div>
<div class="scenario-card">
<p class="scenario-kicker">利用シーン 03</p>
<h3>別のフロアへ移動したPCが通信できない</h3>
<p><strong>状況</strong><br>PCの移動後、以前使えていた社内システムに接続できない。</p>
<p><strong>具体例</strong><br>移動前は社員用のVLAN 10、移動後は別用途のVLAN 20に所属するポートでした。取得するIPアドレスや利用できる経路が変わる場合があります。</p>
<p class="scenario-point"><strong>確認ポイント</strong><br>移動前後のポート設定と所属VLAN、DHCPで取得したIPアドレスやデフォルトゲートウェイを比較します。</p>
</div>
<div class="scenario-card">
<p class="scenario-kicker">利用シーン 04</p>
<h3>特定のVLANだけ通信できない</h3>
<p><strong>状況</strong><br>複数の部署のうち、一部の機器だけが別のスイッチ側と通信できない。</p>
<p><strong>具体例</strong><br>複数のスイッチでVLAN 10と20を使っていますが、スイッチ間でVLAN 20が正しく転送されていません。</p>
<p class="scenario-point"><strong>確認ポイント</strong><br>影響を受けるVLANを特定し、スイッチ間で許可されているVLANや、必要に応じてルーティングとDHCPの設定を確認します。</p>
</div>
</div>

## <span class="wsus-section-heading-icon is-purple" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 14.8 6L14.5 3h-5l-.3 3A8 8 0 0 0 7.5 7L5 6.1 3 9.5 5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 1.7 1l.3 3h5l.3-3a8 8 0 0 0 1.7-1l2.5 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z"/></svg></span>基本的な仕組み {#how-it-works}

### A. VLANの基本を理解する

#### VLANとは

一般的なイーサネットでは、VLANごとに独立したレイヤー2ネットワークが形成されます。レイヤー2（データリンク層）は、イーサネットのデータのまとまりである「フレーム」の転送に関わる階層です。IPアドレスを使った経路選択とは区別して考えます。

#### VLANの用途例

例えば、社員用PCをVLAN 10、サーバーをVLAN 20、来客用Wi-FiをVLAN 30として管理する構成があります。実際の番号や用途は、社内のネットワーク設計によって異なります。

<div class="standard-callout standard-callout--info"><strong>VLAN番号はIPアドレスではない</strong><p>VLAN 10やVLAN 20の数字は、VLANを識別する番号です。<code>192.168.10.0/24</code>のようなIPアドレス範囲とは意味が異なります。</p></div>

#### VLANと物理的な接続の違い

同じスイッチでも、ポートの設定によって端末の所属VLANは異なります。同じVLANの機器は、適切なレイヤー2接続があれば同じ論理的なLANで通信できます。異なるVLANの機器とのIP通信には、通常はルーターやL3スイッチなどが必要です。

#### 1台のスイッチをVLANで分ける

<div class="vlan-diagram">
<div class="vlan-diagram__switch">
<strong>1台の物理スイッチ</strong>
<div class="vlan-diagram__grid vlan-diagram__grid--four">
<span class="vlan-diagram__port is-vlan-10">ポート1<br>VLAN 10</span>
<span class="vlan-diagram__port is-vlan-10">ポート2<br>VLAN 10</span>
<span class="vlan-diagram__port is-vlan-20">ポート3<br>VLAN 20</span>
<span class="vlan-diagram__port is-vlan-20">ポート4<br>VLAN 20</span>
</div>
</div>
<div class="vlan-diagram__grid vlan-diagram__grid--four vlan-diagram__devices">
<div class="vlan-diagram__pc is-vlan-10"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-A</strong></div>
<div class="vlan-diagram__pc is-vlan-10"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-B</strong></div>
<div class="vlan-diagram__pc is-vlan-20"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-C</strong></div>
<div class="vlan-diagram__pc is-vlan-20"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-D</strong></div>
<span class="vlan-diagram__group is-vlan-10">VLAN 10</span>
<span class="vlan-diagram__group is-vlan-20">VLAN 20</span>
</div>
</div>

1台の物理スイッチでも、ポートの所属VLANによって、異なるレイヤー2ネットワークに分けられます。

ここではVLANの仕組みを説明するため、各VLANにPCを接続した構成を例として使用しています。

<div class="standard-callout standard-callout--key"><strong>同じスイッチに接続していても、同じVLANとは限らない</strong><p>接続先のスイッチだけで判断せず、端末をつないだポートのVLAN設定も確認します。</p></div>

#### ブロードキャストドメインとは

レイヤー2のブロードキャストとは、同じレイヤー2ネットワーク内の機器全体に向けてデータを送る通信方法です。ブロードキャストドメインとは、その通信が届く範囲のことです。

一般的なイーサネットでは、VLANごとにこの範囲が分かれます。例えば、VLAN 10内のPCが送ったレイヤー2のブロードキャストは、通常、VLAN 20へそのまま転送されません。これにより、通信が届く範囲を用途ごとに整理できます。ただし、VLANを細かく分ければ必ずネットワークが高速になるわけではありません。

### B. VLANを複数の機器で利用する仕組み

#### アクセスポートとは

アクセスポートは、一般的には1つのデータ用VLANに端末を接続するポートです。例えば、ポート1・2を社員PC用のVLAN 10、ポート3を業務用機器向けのVLAN 20に設定します。通常のPCはVLANタグを意識せず、スイッチ側の設定で所属が決まります。IP電話などでは、音声用とデータ用に異なるVLANを利用する構成もあります。

#### トランクポートとは

トランクポートは、複数のVLANの通信を1本の接続で転送するためのポートです。必要なVLANが両方のスイッチで利用でき、スイッチ間でも転送されるように設定されていれば、別のスイッチにつないだ端末も同じVLANを利用できます。

#### アクセスポートとトランクポート

<div class="vlan-diagram">
<div class="vlan-diagram__trunk"><strong>トランク接続</strong><br>この例の転送対象：VLAN 10・20</div>
<div class="vlan-diagram__grid">
<div class="vlan-diagram__endpoint">
<div class="vlan-diagram__switch">
<span class="vlan-diagram__trunk-port">Trunk</span>
<strong>スイッチA</strong>
<div class="vlan-diagram__grid">
<span class="vlan-diagram__port is-vlan-10">Access<br>VLAN 10</span>
<span class="vlan-diagram__port is-vlan-20">Access<br>VLAN 20</span>
</div>
</div>
<div class="vlan-diagram__grid vlan-diagram__devices">
<div class="vlan-diagram__pc is-vlan-10"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-A1</strong></div>
<div class="vlan-diagram__pc is-vlan-20"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-A2</strong></div>
</div>
</div>
<div class="vlan-diagram__endpoint">
<div class="vlan-diagram__switch">
<span class="vlan-diagram__trunk-port">Trunk</span>
<strong>スイッチB</strong>
<div class="vlan-diagram__grid">
<span class="vlan-diagram__port is-vlan-10">Access<br>VLAN 10</span>
<span class="vlan-diagram__port is-vlan-20">Access<br>VLAN 20</span>
</div>
</div>
<div class="vlan-diagram__grid vlan-diagram__devices">
<div class="vlan-diagram__pc is-vlan-10"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-B1</strong></div>
<div class="vlan-diagram__pc is-vlan-20"><span class="vlan-diagram__monitor" aria-hidden="true"></span><strong>PC-B2</strong></div>
</div>
</div>
</div>
</div>

アクセスポートで端末をVLANへ接続し、トランク接続で複数のVLANをスイッチ間に転送します。

<div class="standard-callout standard-callout--key"><strong>トランクならすべてのVLANが通るわけではない</strong><p>転送するVLANは設定によって制限されます。例えばVLAN 10が転送されても、VLAN 20が許可されていなければ、その通信はこの接続を通りません。</p></div>

#### VLANタグとは

一般的なイーサネットのトランクでは、IEEE 802.1QのVLANタグを使って、転送するフレームがどのVLANに属するかを識別します。例えば、VLAN 10のフレームをVLAN 20のフレームと区別できます。一般的なアクセスポートに接続したPCでは、タグの扱いを利用者が意識する必要はありません。トランクでもタグなしのフレームを扱う構成があり、すべてのフレームに必ずタグが付くわけではありません。

#### アクセスポートとトランクポートの比較

<div class="wsus-cloud-table">

| 項目 | アクセスポート（Access） | トランクポート（Trunk） |
| --- | --- | --- |
| 主な用途 | 一般的な端末の接続 | 複数VLANの転送 |
| VLAN通信 | 通常は1つのデータ用VLAN | 設定に応じて複数のVLANを転送 |
| タグの扱い | 一般的な端末との通信では通常タグなし | 通常はタグでVLANを識別 |
| よくある接続先 | PC、プリンターなど | スイッチ、VLAN対応機器など |

</div>

違いは接続先の機器名ではなく、VLANの通信をどう扱うかです。サーバーや無線LAN機器でも、複数のVLANを扱うためトランクを利用する場合があります。

### C. VLANとIPネットワークの関係

#### VLANとサブネットの違い

<div class="registry-root-grid">
<div><strong>VLAN</strong><p>スイッチなどの設定で、レイヤー2ネットワークを論理的に分ける仕組みです。</p></div>
<div><strong>IPサブネット</strong><p>IPアドレスとサブネットマスク、またはプレフィックス長で表すIPネットワークの範囲です。</p></div>
</div>

#### 対応例

<div class="wsus-cloud-table">

| VLAN | 用途 | IPv4サブネット | ゲートウェイ例 |
| --- | --- | --- | --- |
| VLAN 10 | 社員用PC | `192.168.10.0/24` | `192.168.10.1` |
| VLAN 20 | サーバー | `192.168.20.0/24` | `192.168.20.1` |
| VLAN 30 | 来客用Wi-Fi | `192.168.30.0/24` | `192.168.30.1` |

</div>

この表は説明用の例です。VLAN番号とIPアドレスの数字が自動的に対応するわけではありません。

<div class="standard-callout standard-callout--key"><strong>VLANとサブネットは必ず1対1ではない</strong><p>一般的な社内LANでは、管理しやすいように1つのVLANに1つのIPv4サブネットを対応させます。ただし、両者は別の概念であり、構成によっては1つのVLANで複数のIPサブネットを利用する場合もあります。</p></div>

#### 同じIPサブネットなのに通信できない例

<div class="registry-root-grid">
<div><strong>PC-A：VLAN 10</strong><p><code>192.168.1.10/24</code></p></div>
<div><strong>PC-B：VLAN 20</strong><p><code>192.168.1.20/24</code></p></div>
</div>

IP設定上は、両方とも `192.168.1.0/24` に属します。両端末は相手を同じIPサブネット内の機器と判断し、通常はルーターを経由せずに通信しようとします。相手のMACアドレス（イーサネット通信で機器を識別するためのアドレス）が分からない場合は、IPv4アドレスに対応するMACアドレスを調べる仕組みであるARPを使います。

ARPの要求に使われるレイヤー2のブロードキャストは、異なるVLANへそのまま届きません。そのため、通常の構成ではPC同士で直接通信できません。

両端末は相手を同じIPサブネット内にいると判断しているため、異なるIPサブネット間の通信とは動作が異なります。単にVLAN間ルーティングを追加するだけでは、通常、この問題は解決しません。一般的な社内LANでは、VLANごとに異なるIPサブネットを対応させると管理しやすくなります。

<div class="standard-callout standard-callout--admin"><strong>IP設定とVLAN設定を分けて確認する</strong><p>IPアドレスやサブネットマスクだけでなく、スイッチポートの所属VLANとレイヤー2の接続状態も確認します。</p></div>

#### 異なるVLAN間で通信するには

例えば、VLAN 10の社員用PC（`192.168.10.0/24`）とVLAN 20のサーバー（`192.168.20.0/24`）の間では、ルーターやL3スイッチでIP通信を中継できます。これをVLAN間ルーティングと呼びます。経路があっても、ファイアウォールなどで通信が制限される場合があります。

<div class="standard-callout standard-callout--key"><strong>VLANを分けることとアクセスを禁止することは別</strong><p>VLANはレイヤー2ネットワークを分けます。異なるVLAN間のアクセスを制限するには、ネットワーク構成に応じてルーティングとアクセス制御の設定を確認します。</p></div>

#### VLANとDHCPの関係

VLANごとに異なるIPサブネットを使用し、DHCPでIPアドレスを配布する場合は、各サブネットに対応する配布範囲を用意します。先ほどの例では、VLAN 10は `192.168.10.x`、VLAN 20は `192.168.20.x`、VLAN 30は `192.168.30.x` のアドレスが対象です。実際には、その中から配布できるアドレス範囲を指定します。

PCをVLAN 10のポートからVLAN 20のポートへ移すと、DHCPで取得するIPアドレスが変わる場合があります。ただし、VLANを変更しただけでIPアドレスが直ちに更新されるとは限りません。端末の設定やDHCPの状態にもよります。

#### DHCPリレーとは

DHCPでIPアドレスを最初に取得するときのブロードキャストは、通常、異なるVLANへそのまま転送されません。DHCPサーバーが別のIPネットワークにある場合は、ルーターやL3スイッチなどのDHCPリレー機能を使って必要な通信を中継する構成があります。

<div class="standard-callout standard-callout--info"><strong>IPアドレスを取得できないときはVLANも確認する</strong><p>DHCPサーバーに加え、端末の所属VLAN、スイッチ間の接続、必要に応じてDHCPリレーの状態を確認します。</p></div>

## <span class="wsus-section-heading-icon is-orange" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 12l2.2 2.2 4.8-5"/></svg></span>管理者のポイント {#administrator-checks}

<div class="admin-principles registry-admin-grid">
<div><span>01</span><strong>物理的な接続と所属VLANを分けて考える</strong><p>端末が接続されているポートと、そのポートの所属VLANを確認します。</p></div>
<div><span>02</span><strong>アクセスポートとトランクポートの役割を理解する</strong><p>端末の接続と複数VLANの転送では、確認すべき設定が異なります。</p></div>
<div><span>03</span><strong>VLANとIPサブネットの対応を確認する</strong><p>VLAN番号だけではIPの範囲は分かりません。ネットワーク構成資料で対応を確認します。</p></div>
<div><span>04</span><strong>異なるVLAN間の通信経路を確認する</strong><p>ゲートウェイ、ルーティング、必要な通信許可を確認します。</p></div>
<div><span>05</span><strong>変更前に影響範囲を確認する</strong><p>所属VLANの変更によって、端末が接続するネットワークやDHCPから取得する設定が変わる場合があります。</p></div>
<div><span>06</span><strong>ネットワーク構成を記録しておく</strong><p>スイッチ名、ポート番号、所属VLAN、用途、対応するIPサブネットを記録しておくと、障害調査に役立ちます。</p></div>
</div>

### VLANが原因と考えられる場合の確認順序

1. **端末の設定を確認する** — IPアドレス、サブネットマスク、デフォルトゲートウェイを確認します。
2. **接続先ポートを確認する** — スイッチ名、ポート番号、所属VLANを確認します。
3. **スイッチ間の接続を確認する** — 必要なVLANが接続先まで正しく転送されているか確認します。
4. **通信経路と許可設定を確認する** — 別のVLANとの通信では、ルーティング、ゲートウェイ、ファイアウォールなどを確認します。

<div class="standard-callout standard-callout--info"><strong>Windowsだけでは所属VLANを確認できない場合がある</strong><p><code>ipconfig /all</code>では、IPアドレス、サブネットマスク、デフォルトゲートウェイなどを確認できます。ただし、一般的なPC接続では、このコマンドだけでスイッチポートの所属VLANを直接確認できません。スイッチの管理情報や構成資料を確認します。</p></div>

<div class="standard-callout standard-callout--warning"><strong>VLAN設定を自己判断で変更しない</strong><p>VLAN設定の変更は、端末やサーバー、無線LANにも影響する場合があります。特にスイッチ間の設定変更は複数の部署に影響し得るため、社内の管理手順と影響範囲を事前に確認します。</p></div>

## <span class="wsus-section-heading-icon is-red" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 6h8M9 6V4h6v2M7 10h10v6a5 5 0 0 1-10 0v-6Z"/><path d="M3 13h4M17 13h4M4 18l3-1M20 18l-3-1"/></svg></span>よくあるトラブル {#common-issues}

<div class="trouble-grid trouble-grid--six registry-trouble-grid">
<div><span>01</span><h3>同じスイッチのPC同士で通信できない</h3><p>各ポートの所属VLANを確認します。IP設定や端末のファイアウォールなども合わせて確認します。</p></div>
<div><span>02</span><h3>別のスイッチに接続すると通信できない</h3><p>トランク設定を確認し、対象VLANがスイッチ間で転送を許可されているか確認します。</p></div>
<div><span>03</span><h3>特定のVLANだけIPアドレスを取得できない</h3><p>所属VLAN、DHCPの配布設定、スイッチ間の接続、必要に応じてDHCPリレーを確認します。</p></div>
<div><span>04</span><h3>別のVLANにあるサーバーへ接続できない</h3><p>ゲートウェイ、ルーティング、ファイアウォールなどを確認します。VLANを分けるだけでは経路は用意されません。</p></div>
<div><span>05</span><h3>Wi-Fiには接続できるが社内システムにアクセスできない</h3><p>SSIDと対応するVLAN、取得したIPアドレス、通信許可を確認します。Wi-Fiへの接続成功だけでは社内システムへの通信は確認できません。</p></div>
<div><span>06</span><h3>席替えや機器移設後に通信できなくなった</h3><p>移設前後の接続ポート、所属VLAN、取得したIPアドレス、ゲートウェイを比較します。</p></div>
</div>

### よくある勘違いと正しい考え方

<div class="wsus-practice-comparison">
<div class="wsus-practice-heading wsus-practice-heading--warning"><strong>よくある勘違い</strong></div>
<div class="wsus-practice-heading wsus-practice-heading--recommended"><strong>正しい考え方</strong></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>1</span><p>同じスイッチに接続すれば同じネットワークになる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>1</span><p>ポートの所属VLANによって異なります。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>2</span><p>VLANとIPサブネットは同じもの</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>2</span><p>VLANはレイヤー2の論理的な区分、サブネットはIPアドレスの範囲です。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>3</span><p>同じIPサブネットなら必ず通信できる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>3</span><p>同じIPサブネットでも、異なるVLANでは通常、直接通信できません。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>4</span><p>VLANを分ければすべてのアクセスを禁止できる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>4</span><p>VLAN間のルーティングや通信制御も確認します。</p></div>
<div class="wsus-practice-item wsus-practice-item--warning"><span>5</span><p>トランクポートならすべてのVLANを通せる</p></div>
<div class="wsus-practice-item wsus-practice-item--recommended"><span>5</span><p>どのVLANが通るかは設定によって異なります。</p></div>
</div>

### 管理者として覚えておきたい考え方

<div class="registry-root-grid">
<div><strong>所属</strong><p>端末はどのポートに接続され、どのVLANに所属しているか。</p></div>
<div><strong>接続</strong><p>対象のVLANは必要なスイッチや無線LAN機器までつながっているか。</p></div>
<div><strong>経路</strong><p>VLAN間のルーティングや通信許可は適切か。</p></div>
<div><strong>影響</strong><p>VLANやポート設定の変更は、どの端末やネットワークに影響するか。</p></div>
</div>

## <span class="wsus-section-heading-icon is-blue" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></span>まとめ {#page-summary}

<div class="takeaway-card"><ul>
<li><span class="takeaway-number">01</span><p class="takeaway-content"><span class="takeaway-lead"><strong>VLANはLANを論理的に分ける仕組み</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">同じ物理スイッチでも、設定によって異なるレイヤー2ネットワークに分けられます。</span></p></li>
<li><span class="takeaway-number">02</span><p class="takeaway-content"><span class="takeaway-lead"><strong>VLANとIPサブネットは異なる概念</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">VLANはレイヤー2ネットワークを区分し、サブネットはIPアドレスの範囲を表します。</span></p></li>
<li><span class="takeaway-number">03</span><p class="takeaway-content"><span class="takeaway-lead"><strong>アクセスポートとトランクポートには異なる役割がある</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">端末の接続と複数VLANの転送では、確認すべき設定が異なります。</span></p></li>
<li><span class="takeaway-number">04</span><p class="takeaway-content"><span class="takeaway-lead"><strong>VLAN間の通信には経路と通信制御の確認が必要</strong><span class="takeaway-separator" aria-hidden="true">&#8288;—</span></span><span class="takeaway-detail">異なるVLAN間では通常ルーティングが必要で、実際のアクセス可否は設定によって変わります。</span></p></li>
</ul></div>

## 関連ページ

<div class="related-pages">
<a href="./basic-structure"><span>ネットワーク</span><strong>ネットワークの基本構成</strong><p>通信を支える機器と役割</p></a>
<a href="./ip-address"><span>ネットワーク</span><strong>IPアドレス</strong><p>端末や通信先を識別するアドレスの基本</p></a>
<a href="./subnet-mask-cidr"><span>ネットワーク</span><strong>サブネットマスクとCIDR</strong><p>IPアドレスが属するネットワーク範囲の判断</p></a>
<a href="./routing"><span>ネットワーク</span><strong>ルーティング</strong><p>異なるネットワーク間の通信経路</p></a>
<a href="./dhcp"><span>ネットワーク</span><strong>DHCP</strong><p>ネットワーク設定を自動配布する仕組み</p></a>
<a href="./dns"><span>ネットワーク</span><strong>DNS</strong><p>名前から接続先を調べる仕組み</p></a>
</div>

<p class="registry-last-updated">最終更新：2026/11/26</p>
