# Py Step Lab | 파이썬을 사랑하는 시간

20차시 파이썬 실습 · 문제와 편집기 · 학생별 결과표

## 1. GitHub Pages에 올리기

1. ZIP을 풀고 index.html과 vendor가 보이는 위치에서 **내용물 전체**를 GitHub 저장소 py-step-lab의 최상위에 올립니다. 기존 버전을 썼다면 같은 이름의 파일을 교체합니다.
2. Settings → Pages → Deploy from a branch → main → /(root) → Save를 선택합니다.
3. 학생 주소는 https://아이디.github.io/py-step-lab/ 이며 교사 주소는 끝에 teacher.html을 붙입니다. 파일을 더블클릭하면 Python이 실행되지 않습니다.
4. 아래 온라인 설정 전에는 파일 제출 모드입니다. 학생은 학번과 이름으로 입장하고 전체 채점 후 상단 '결과 파일'을 저장합니다. 교사는 학교가 승인한 비공개 경로로 JSON을 받아 교사 화면에서 여러 파일을 선택합니다. 서버 전송은 없습니다. 동일 학생·차시의 중복 파일은 최신 시각의 기록 하나를 사용합니다.

## 2. 자동 집계 연결 (교사가 최초 1회 설정)

학교에서 사용 승인된 Supabase 프로젝트를 사용하고 개인정보 처리 절차와 삭제 시점을 먼저 확인합니다. 운영용으로는 이 수업 전용 새 프로젝트를 권장합니다.

1. https://supabase.com/dashboard 에서 프로젝트를 생성합니다. Authentication → Users → Add user → Create new user에서 교사용 이메일과 강한 비밀번호로 계정 하나를 만들고 이메일 확인을 완료합니다. 공개 회원 가입은 끕니다. 학생 계정은 만들지 않습니다.
2. 해당 교사 계정의 User UID(UUID)를 복사합니다. **저장소에는 비밀번호를 적지 않습니다.**
3. 이 ZIP의 setup.sql 내용을 Supabase SQL Editor의 새 쿼리에 붙입니다. SQL Editor 안에서 TEACHER_UID 글자만 복사한 UUID로 바꿉니다. 양쪽 작은따옴표는 남깁니다. Run을 한 번 누릅니다. 기본 public 스키마의 Data API를 활성화해 둡니다.
4. 프로젝트 Connect 또는 Settings에서 Project URL과 Publishable key를 찾습니다. GitHub의 config.js에 아래처럼 두 줄만 입력하고 커밋합니다.

~~~js
const LAB_URL = "https://프로젝트참조값.supabase.co"
const LAB_KEY = "sb_publishable_공개키"
~~~

**secret, service_role, 데이터베이스 비밀번호, 교사 비밀번호, 수업 코드, 학생 파일은 GitHub에 올리지 마세요.** 설정은 공개용 키만 사용합니다. 프로젝트 URL과 공개키 두 값이 모두 있어야 온라인으로 동작합니다.

5. 배포가 끝나면 teacher.html을 새로고침하고 교사 계정으로 로그인합니다. 표시된 10자리 수업 코드를 학생들에게 비공개로 안내합니다. 접속 화면에 수업 코드 입력란이 없으면 config.js 반영 여부와 캐시를 확인합니다.
6. 실제 수업 전 가상 학생으로 테스트합니다. 학번 99999, 이름 실습확인, 수업 코드를 입력합니다. 1차시 pass를 return price * count 로 바꾼 후 전체 채점합니다. '전송 완료'와 교사 표의 5/5를 확인합니다. 교사 화면은 30초 간격으로 갱신되며 새로고침 버튼도 있습니다. 교사 인증이 만료되면 다시 로그인합니다.
7. 파일 제출 모드를 병행할 때는 로그인 전의 교사 화면에서 불러옵니다. 파일을 불러온 자료는 DB에 추가되지 않습니다.

## 3. 운영 및 데이터 관리

- 입장하면 학번·이름·시각이 기록됩니다. 전체 채점은 차시, 통과 수와 전체 수, 최고 통과 수, 시도 횟수, 최근 시각을 기록합니다. 단일 예시 실행 및 코드 작성은 전송하지 않습니다. 중지·시간 초과는 결과에 포함되지 않습니다. 입장 전 학생은 목록에 없습니다.
- 학번과 이름이 둘 다 같으면 같은 학생으로 합칩니다. 표의 진도는 한 번이라도 모든 테스트를 통과한 차시 비율입니다. 최근 낮은 점수는 상세 화면에 별도로 표시됩니다. 검색한 목록은 CSV로 저장할 수 있습니다. 상단 통계는 조회 중인 학생의 20차시 기준입니다.
- 학생 코드는 현재 탭의 세션에만 보관되며 기기 간 복원되지 않습니다. 교사 대시보드에는 여러 기기의 채점 결과가 누적됩니다. 공용 PC에서는 코드를 내려받고 나가기를 누릅니다. 전송 실패 시 현재 탭의 결과 JSON을 제출합니다. 이 파일은 현재 탭에서 채점한 내용만 담습니다.
- 수업 코드는 공동 제출용입니다. 학생의 신원을 인증하지 않으며 결과는 학생 브라우저가 계산합니다. 학습 피드백 목적으로만 사용하세요. 학생은 다른 학생의 서버 기록을 조회할 수 없습니다. 수업당 하나의 데이터셋이며 수업 코드만 바꿔도 기존 데이터는 유지됩니다.
- 공개 저장소에는 모범 답안과 테스트가 포함됩니다. 임의의 외부 코드를 실행하지 마세요. 교사 화면은 전용 브라우저 프로필에서 사용하고 종료 후 창을 닫으세요. CSV와 학생 결과 파일도 비공개로 관리합니다.
- 수업 코드 재발급은 SQL Editor에서 아래 첫 명령만 실행합니다. 두 번째 명령은 위 가상 학생 기록만 지웁니다. 마지막 명령은 보관 기간 종료 시 전체 기록을 삭제하므로 별도로 확인한 뒤 실행합니다.

~~~sql
update lab_private.settings set room=upper(left(replace(gen_random_uuid()::text,'-',''),10));
delete from lab_private.results where sid='99999' and student='실습확인';
-- 전체 삭제가 필요한 경우에만 다음 줄의 주석을 해제합니다.
-- delete from lab_private.results;
~~~

## 4. 수업 자료

TEACHER.md에 20차시 발문과 응용 과제가 있습니다. 실행은 Pyodide 0.27.7을 사용하며 Worker 준비 후 5초 제한, 최대 1200단계 기록을 적용합니다. vendor에 라이선스가 있습니다.

- https://supabase.com/docs/guides/getting-started/api-keys
- https://supabase.com/docs/guides/database/functions
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
