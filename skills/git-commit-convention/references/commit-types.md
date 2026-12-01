# Commit Types

이 저장소 `git log`에서 실제로 쓰인 gitmoji와 Type 조합이다. 위에서부터 자주 쓰인 순서다. 새 조합을 만들기 전에 이 표에서 먼저 고른다.

| Gitmoji | Type | 쓰는 경우 | 실제 예시 |
| --- | --- | --- | --- |
| ✨ | `Feat` | 새 페이지·기능·API 연동, 사용자에게 보이는 새 동작 | `✨ Feat: Integrate groups API`, `✨ Feat: Add groups loading state` |
| 📝 | `Docs` | README, 문서, 스킬 지침 문서 갱신 | `📝 Docs: Update README`, `📝 Docs: Update frontend architecture guidelines` |
| 🐛 | `Fix` | 버그 수정, 잘못된 동작·정렬·스크롤 바로잡기 | `🐛 Fix: Remove Vercel API proxy`, `🐛 Fix: Align detail page scroll behavior` |
| 💄 | `Style` | 동작 변화 없는 CSS·레이아웃·간격·폰트 조정 | `💄 Style: Improve error modal text wrapping` |
| ♻️ | `Refactor` | 동작을 유지하는 구조 정리·공통화 | `♻️ Refactor: Share pending button spinner` |
| 🚀 | `Deploy` | Vercel 등 배포 설정 | `🚀 Deploy: Add vercel setting` |
| 🔧 | `Chore` | 아이콘·파비콘·도구 설정 등 제품 동작과 무관한 설정 | `🔧 Chore: Configure app icons and favicon` |
| 🔥 | `Remove` | 파일·코드 경로 제거만 하는 경우 | 과거 `🔥 Remove react's defalut readme file` 1건(콜론 없음). 앞으로는 `🔥 Remove: <Subject>` 형식으로 쓴다 |

## 고르는 기준

- 화면에 새로 보이는 것이 생기면 `Feat`, 원래 의도대로 동작하지 않던 것을 고치면 `Fix`.
- CSS만 바뀌고 동작이 같으면 `Style`. CSS 변경이 버그(잘림, 겹침, 스크롤 오류)를 고치는 것이면 `Fix`.
- 같은 결과를 내면서 파일 구조나 공통 컴포넌트만 바꾸면 `Refactor`.
- README는 항상 `Docs`로 따로 커밋한다.

## 쓰지 않는 형식

- 이모지 없이 소문자 type만 쓰는 형식(`docs: ...`)은 과거에 2번 있었지만 따르지 않는다.
- `:sparkles:` 같은 shortcode 대신 이모지 문자를 쓴다.
- 한국어 제목은 커밋에는 쓰지 않는다. PR 제목과 본문은 한국어로 쓴다.
