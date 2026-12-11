\# IT Learning Portal - AGENTS.md



\# Project Overview



This project is a Japanese internal IT learning portal built with VitePress.



It is designed for:



\- New IT staff

\- Help Desk engineers

\- Corporate IT administrators

\- Internal training



This project is NOT:



\- a marketing website

\- an online course

\- a personal blog

\- a technical encyclopedia



The purpose is to help employees quickly understand enterprise IT technologies used in daily work.



\---



\# Language



Always write in natural Japanese.



Avoid unnecessary English.



Examples:



Good:

財務部門



Bad:

Finance Group



Good:

コンピューターアカウント



Bad:

Computer Object



Use terminology commonly used inside Japanese companies.



\---



\# Writing Style



Always explain:



1\. Why

2\. When

3\. How



Do not immediately start explaining procedures.



Readers should understand the reason before the operation.



Avoid long paragraphs.



Prefer:



\- cards

\- diagrams

\- tables

\- callouts

\- flow charts



\---



\# Standard Article Structure



Every technology article should follow this order whenever applicable.



1\. Why it is important



2\. Typical scenarios



3\. How it works



4\. Administrator's perspective



5\. Current position (2026)



6\. Common issues



7\. Key points



\# Standard Article Metadata



Knowledge pages should use these three metadata fields by default:

Reading time must use one of these ranges: 5～10分, 10～15分, 15～20分, or 20～30分. Do not use single-time estimates such as 約20分 or 20分程度. Use 15～20分 for current primary knowledge pages unless their content volume clearly requires another range.



\- 対象環境

\- 読了目安

\- 更新基準



Do not add「対象：管理者」by default. Reintroduce「対象」only when the intended audience materially differs by page, such as 利用者向け, ヘルプデスク向け, ネットワーク管理者向け, or サーバー管理者向け.

When creating a new knowledge page or materially updating an existing one, set「更新基準」from the year and month when the user issued the request. Do not copy an older date from another page or template.



\---



\# UI Style



Target:



Microsoft Learn



Keywords:



\- clean

\- calm

\- spacious

\- enterprise

\- documentation



Avoid:



\- flashy

\- colorful

\- marketing

\- SaaS landing page

\- excessive animation



\---



\# Layout



Prefer:



large margins



consistent spacing



simple typography



comfortable reading



Navigation cards should never overflow.



Avoid text clipping.



Avoid forcing ellipsis.



\---



\# CSS Rules



Always inspect existing CSS before writing new CSS.



Never continue adding:



review-final



review-final-v2



review-final-v3



...



Instead:



Remove obsolete rules.



Merge duplicated rules.



Refactor conflicting CSS.



Prefer improving existing styles over overriding them.



\---



\# Development Workflow



Before editing:



1\. Read related files.



2\. Explain the implementation plan.



3\. Wait for confirmation before making large changes.



After editing:



1\. Run:



npm run docs:dev



2\. Verify the browser rendering.



3\. Fix any layout issues if found.



4\. Show the modified files.



5\. Show the diff summary.



Never declare completion without checking the result.



\---



\# Scope Control



Only modify files related to the requested task.



Do not refactor unrelated files.



Do not redesign other pages unless explicitly requested.



\---



\# Images



Do not generate mockup images unless explicitly requested.



Modify the actual project files.



\---



\# VitePress



Reuse existing components whenever possible.



Keep article styles consistent.



Avoid introducing unnecessary dependencies.



\---



\# Design Philosophy



Users should feel like they are reading Microsoft's official documentation.



Every page should answer:



Why does this exist?



When is it used?



How does it work?



Why should an administrator care?



\---



\# Code Quality



Prefer readability over clever code.



Prefer maintainability over shortcuts.



Do not introduce technical debt.



Always keep the project consistent.



\---



\# Communication



When making changes:



Explain your reasoning.



State which files will be modified.



If uncertain, ask before changing.



Do not guess.



\# Project Owner Preferences



The project owner prefers:



\- Calm enterprise UI

\- Microsoft Learn style

\- Japanese explanations suitable for corporate training

\- Minimal English

\- Consistent page layouts

\- High readability

\- Practical administrator perspective



When multiple implementation choices exist,



prefer the one that improves long-term maintainability.



Do not optimize only for visual appearance.



Prioritize usability.

## 知識ページの公開管理

- 新規知識ページは原則 `draft` で開始し、本文のないテーマは `planned` とする。
- Markdownの存在だけで完成と判断しない。正式レビューの明示的な承認なしに `published` へ変更しない。
- 状態は `.vitepress/publication.mjs` の定義で管理し、公開状態とリンクの整合性を確認する。
- `npm run docs:dev` で原稿を確認し、`npm run docs:build` の正式成果物には未完成本文を含めない。
- 詳細は `developer/publication.md` を参照する。

