import { defineConfig } from 'vitepress'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { canVisit, pages, pageStatus, sourceFor, stateLabel } from './publication.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const publishedSources = new Set(Object.keys(pages)
  .filter((route) => pageStatus(route) === 'published')
  .map(sourceFor))
const developerDocs = ['**/README.md', '**/AGENTS.md', 'developer/**']

function* markdownFiles(directory = '') {
  for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const path = directory + entry.name
    if (entry.isDirectory()) yield* markdownFiles(path + '/')
    else if (entry.name.endsWith('.md')) yield path
  }
}

export default defineConfig(({ command }) => {
  const development = command === 'serve'
  const item = (title, route) => {
    const label = stateLabel[pageStatus(route)]
    return {
      text: label ? `<span class="publication-sidebar-title">${title}</span> <span class="publication-badge">${label}</span>` : title,
      ...(canVisit(route, development) ? { link: route, docFooterText: title } : {})
    }
  }

  return {
    srcExclude: [
      ...developerDocs,
      ...(development ? [] : [...markdownFiles()].filter((path) => !publishedSources.has(path)))
    ],
    buildEnd({ pages: builtPages }) {
      const actual = new Set(builtPages)
      const missing = [...publishedSources].filter((path) => !actual.has(path))
      const unexpected = [...actual].filter((path) => !publishedSources.has(path) && path !== '404.md')
      if (missing.length || unexpected.length) {
        throw new Error(`公開対象と生成ページが一致しません（不足: ${missing.join(', ')} / 対象外: ${unexpected.join(', ')}）`)
      }
    },
    lang: 'ja-JP',
    title: '社内ITラーニングポータル',
    description: '社内IT担当者が、必要な分野を選んで学習・復習できる社内ナレッジポータル',
    base: '/it/',
    cleanUrls: true,
    lastUpdated: true,
    appearance: true,
    head: [
      ['meta', { name: 'theme-color', content: '#245b8f' }],
      ['meta', { name: 'color-scheme', content: 'light dark' }],
      ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }]
    ],
    themeConfig: {
      logo: '/logo.svg',
      siteTitle: '社内ITラーニングポータル',
      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: 'サイト内を検索', buttonAriaLabel: 'サイト内を検索' },
            modal: {
              noResultsText: '検索結果がありません',
              resetButtonTitle: '検索条件をリセット',
              footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' }
            }
          }
        }
      },
      nav: [
        item('ホーム', '/'),
        {
          text: 'ポータル案内',
          items: [
            item('このポータルについて', '/guide/'),
            item('社内IT担当者の考え方', '/guide/admin-mindset'),
            item('初めて学ぶ方への参考', '/guide/learning-path')
          ]
        },
        item('ネットワーク', '/network/'),
        item('Windows・認証', '/windows/'),
        item('クラウド・端末管理', '/cloud/'),
        item('運用・障害対応', '/operations/'),
        ...(canVisit('/glossary', development) ? [item('用語集', '/glossary')] : [])
      ],
      sidebar: [
        {
          text: 'ポータル案内',
          items: [
            item('このポータルについて', '/guide/'),
            item('社内IT担当者の考え方', '/guide/admin-mindset'),
            item('初めて学ぶ方への参考', '/guide/learning-path')
          ]
        },
        {
          text: 'ネットワーク',
          collapsed: false,
          items: [
            item('カテゴリ概要', '/network/'),
            item('ネットワークの基本構成', '/network/basic-structure'),
            item('IPアドレス', '/network/ip-address'),
            item('サブネットマスクとCIDR', '/network/subnet-mask-cidr'),
            item('VLAN', '/network/vlan'),
            item('ルーティング', '/network/routing'),
            item('ファイアウォール', '/network/firewall'),
            item('DNS', '/network/dns'),
            item('DHCP', '/network/dhcp'),
            item('TCP・UDPとポート番号', '/network/ports-tcp-udp'),
            item('ネットワークトラブルシューティング', '/network/network-troubleshooting'),
            item('VPN', '/network/vpn')
          ]
        },
        {
          text: 'Windows・認証基盤',
          collapsed: false,
          items: [
            item('カテゴリ概要', '/windows/'),
            item('Active Directory', '/windows/active-directory'),
            item('OU・ユーザー・グループ', '/windows/ad-objects'),
            item('グループポリシー', '/windows/gpo'),
            item('レジストリ', '/windows/registry'),
            item('管理者権限', '/windows/administrator-privileges'),
            item('コマンドプロンプト', '/windows/command-prompt'),
            item('PowerShell', '/windows/powershell'),
            item('Windowsサービス', '/windows/windows-services'),
            item('イベントビューアー', '/windows/event-viewer'),
            item('デバイスマネージャー', '/windows/device-manager'),
            item('BitLocker', '/windows/bitlocker'),
            item('リモートデスクトップ', '/windows/remote-desktop'),
            item('メールプロファイルの作成', '/windows/mail-profile'),
            item('Windows Update', '/windows/windows-update'),
            item('WSUS', '/windows/wsus'),
            item('TPM', '/windows/tpm'),
            item('Windowsログの詳細調査', '/windows/event-log-investigation'),
            item('メールアカウント設定', '/windows/mail-account-settings'),
            item('Outlookデータファイル', '/windows/outlook-data-files')
          ]
        },
        {
          text: 'クラウド・端末管理',
          collapsed: false,
          items: [
            item('カテゴリ概要', '/cloud/'),
            item('Microsoft 365', '/cloud/microsoft-365'),
            item('Microsoft Intune', '/cloud/intune'),
            item('Microsoft Entra ID', '/cloud/entra-id')
          ]
        },
        {
          text: '運用・障害対応',
          items: [
            item('カテゴリ概要', '/operations/'),
            item('障害対応の基本', '/operations/troubleshooting')
          ]
        },
        {
          text: 'リファレンス',
          items: [item('用語集', '/glossary')]
        }
      ],
      outline: { level: [2, 3], label: 'このページの内容' },
      docFooter: { prev: '前のページ', next: '次のページ' },
      lastUpdated: { text: '最終更新' },
      footer: {
        message: '必要な知識を、必要なときに確認できる社内ITポータル。',
        copyright: '社内ITラーニングポータル'
      },
      socialLinks: [{ icon: 'github', link: 'https://github.com/yujiminemoto-ctrl/it' }]
    }
  }
})
