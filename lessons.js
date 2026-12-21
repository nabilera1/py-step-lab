const lessons = [
 {
  "topic": "계산",
  "title": "간식 바구니",
  "args": "price, count",
  "desc": "간식 한 개의 가격 price와 구입할 개수 count가 주어집니다. 총금액을 원 단위의 정수로 반환하세요.",
  "limit": "price는 1~10,000, count는 0~100인 정수입니다.",
  "cases": [
   [
    [
     800,
     3
    ],
    2400
   ],
   [
    [
     1500,
     1
    ],
    1500
   ],
   [
    [
     500,
     0
    ],
    0
   ]
  ],
  "why": "800원짜리 3개는 800 + 800 + 800 = 2,400원입니다.",
  "h1": "같은 가격을 여러 번 더하는 연산은 무엇일까요?",
  "h2": "파이썬에서 곱셈 기호는 *입니다.",
  "answer": "def solution(price, count):\n    return price * count",
  "starter": "def solution(price, count):\n    pass",
  "note": "count가 0이면 곱한 값도 0입니다. 결과에 ‘원’을 붙이면 문자열이 되므로 숫자만 반환합니다.",
  "more": [
   [
    [
     1,
     1
    ],
    1
   ],
   [
    [
     10000,
     100
    ],
    1000000
   ]
  ],
  "challenge": "할인액 100원을 빼되 총액이 음수가 되지 않게 하세요."
 },
 {
  "topic": "나머지",
  "title": "남은 스티커",
  "args": "stickers, friends",
  "desc": "스티커 stickers장을 친구 friends명에게 똑같이 최대한 많이 나눠 줍니다. 나눠 주고 남은 스티커 수를 반환하세요.",
  "limit": "stickers는 0~1,000, friends는 1~100인 정수입니다.",
  "cases": [
   [
    [
     17,
     5
    ],
    2
   ],
   [
    [
     12,
     4
    ],
    0
   ],
   [
    [
     3,
     5
    ],
    3
   ]
  ],
  "why": "5명에게 3장씩 주면 15장을 사용하므로 2장이 남습니다.",
  "h1": "한 명이 받는 개수와 남는 개수를 구분해 보세요.",
  "h2": "17 // 5는 몫 3이고, 17 % 5는 나머지 2입니다.",
  "answer": "def solution(stickers, friends):\n    return stickers % friends",
  "starter": "def solution(stickers, friends):\n    pass",
  "note": "%는 나눗셈의 나머지를 구합니다. 3장을 5명에게 똑같이 주려면 한 명당 0장씩 받아야 하므로 3장이 모두 남습니다.",
  "more": [
   [
    [
     0,
     1
    ],
    0
   ],
   [
    [
     29,
     6
    ],
    5
   ]
  ],
  "challenge": "한 명이 받는 몫과 나머지를 리스트에 담으세요."
 },
 {
  "topic": "조건문",
  "title": "미션 통과",
  "args": "score, goal",
  "desc": "얻은 점수 score가 목표 점수 goal 이상이면 \"통과\", 그렇지 않으면 \"도전\"을 반환하세요.",
  "limit": "두 값은 모두 0~100인 정수입니다.",
  "cases": [
   [
    [
     75,
     70
    ],
    "통과"
   ],
   [
    [
     70,
     70
    ],
    "통과"
   ],
   [
    [
     69,
     70
    ],
    "도전"
   ]
  ],
  "why": "75점은 목표인 70점보다 높으므로 \"통과\"입니다.",
  "h1": "점수와 목표가 정확히 같을 때 어느 쪽일까요?",
  "h2": "이상은 >= 로 표현합니다. if 조건 뒤에는 콜론을 씁니다.",
  "answer": "def solution(score, goal):\n    if score >= goal:\n        return \"통과\"\n    return \"도전\"",
  "starter": "def solution(score, goal):\n    pass",
  "note": "조건이 참이면 첫 번째 return에서 함수가 끝납니다. 점수가 목표보다 낮을 때만 마지막 줄까지 내려갑니다.",
  "more": [
   [
    [
     0,
     0
    ],
    "통과"
   ],
   [
    [
     100,
     99
    ],
    "통과"
   ]
  ],
  "challenge": "목표보다 10점 이상 높으면 우수로 표시하세요."
 },
 {
  "topic": "반복문",
  "title": "독서 목표를 달성한 날",
  "args": "minutes",
  "desc": "하루마다 책을 읽은 시간(분)이 순서대로 담긴 리스트 minutes가 주어집니다. 20분 이상 읽은 날이 며칠인지 정수로 반환하세요.",
  "limit": "기록은 1~31개이며 각 값은 0~1,440인 정수입니다.",
  "cases": [
   [
    [
     [
      10,
      20,
      35,
      0
     ]
    ],
    2
   ],
   [
    [
     [
      19,
      0
     ]
    ],
    0
   ],
   [
    [
     [
      20,
      20,
      20
     ]
    ],
    3
   ]
  ],
  "why": "10분과 0분은 제외하고 20분과 35분을 센 결과는 2일입니다.",
  "h1": "먼저 달성한 날의 수를 0으로 두세요.",
  "h2": "for m in minutes: 로 시간을 하나씩 꺼내고, 조건을 만족할 때만 1을 더하세요.",
  "answer": "def solution(minutes):\n    days = 0\n    for m in minutes:\n        if m >= 20:\n            days += 1\n    return days",
  "starter": "def solution(minutes):\n    pass",
  "note": "days는 0 → 0 → 1 → 2 → 2로 바뀝니다. days += 1은 days = days + 1과 같습니다. 모든 날을 확인한 뒤 반환하도록 return을 for와 같은 깊이에 씁니다.",
  "more": [
   [
    [
     [
      20
     ]
    ],
    1
   ],
   [
    [
     [
      19,
      21,
      22
     ]
    ],
    2
   ]
  ],
  "challenge": "연속 이틀 이상 목표를 달성한 입력을 직접 만드세요."
 },
 {
  "topic": "문자열",
  "title": "메시지에서 별 지우기",
  "args": "message",
  "desc": "메시지 message에서 별표(*)를 모두 지우고 나머지 글자는 순서대로 이어서 반환하세요.",
  "limit": "길이는 1~100이고 영어 소문자와 별표만 들어 있습니다.",
  "cases": [
   [
    [
     "c*o**de"
    ],
    "code"
   ],
   [
    [
     "hello"
    ],
    "hello"
   ],
   [
    [
     "***"
    ],
    ""
   ]
  ],
  "why": "c, o, d, e만 순서대로 남아 \"code\"가 됩니다.",
  "h1": "글자를 하나씩 읽으며 별표가 아닌 글자만 모아 보세요.",
  "h2": "빈 문자열 \"\"로 시작하세요. != 는 두 값이 다르다는 뜻입니다.",
  "answer": "def solution(message):\n    result = \"\"\n    for ch in message:\n        if ch != \"*\":\n            result += ch\n    return result",
  "starter": "def solution(message):\n    pass",
  "note": "result에 글자를 붙이면 \"\" → \"c\" → \"co\" → \"cod\" → \"code\"가 됩니다. 별표만 있으면 아무 글자도 붙지 않아 빈 문자열이 그대로 반환됩니다.",
  "more": [
   [
    [
     "*a*"
    ],
    "a"
   ],
   [
    [
     "a**b"
    ],
    "ab"
   ]
  ],
  "challenge": "별표를 지우는 대신 공백으로 바꾸세요."
 },
 {
  "topic": "if · elif · else",
  "title": "배터리 표시",
  "args": "power",
  "desc": "잔량이 20 미만이면 \"충전\", 20 이상 80 미만이면 \"보통\", 80 이상이면 \"충분\"을 반환하세요.",
  "limit": "power는 0~100의 정수입니다.",
  "cases": [
   [
    [
     20
    ],
    "보통"
   ],
   [
    [
     19
    ],
    "충전"
   ],
   [
    [
     80
    ],
    "충분"
   ],
   [
    [
     79
    ],
    "보통"
   ]
  ],
  "why": "20은 첫 구간을 벗어나고 80보다 작습니다.",
  "h1": "작은 경곗값부터 차례로 확인하세요.",
  "h2": "elif는 앞 조건이 거짓일 때만 검사합니다.",
  "answer": "def solution(power):\n    if power < 20:\n        return \"충전\"\n    elif power < 80:\n        return \"보통\"\n    else:\n        return \"충분\"",
  "starter": "def solution(power):\n    pass",
  "note": "두 번째 검사까지 왔다면 이미 20 이상입니다. 20과 80을 직접 넣어 등호가 필요한지 확인하세요.",
  "more": [
   [
    [
     0
    ],
    "충전"
   ],
   [
    [
     100
    ],
    "충분"
   ]
  ],
  "challenge": "잔량 100일 때 완충 구간을 추가하세요."
 },
 {
  "topic": "for · range",
  "title": "계단 오르기",
  "args": "n",
  "desc": "첫날 1층, 둘째 날 2층처럼 하루에 한 층씩 더 오릅니다. n일간 오른 층수의 합을 반환하세요.",
  "limit": "n은 1~100의 정수입니다.",
  "cases": [
   [
    [
     4
    ],
    10
   ],
   [
    [
     1
    ],
    1
   ],
   [
    [
     3
    ],
    6
   ]
  ],
  "why": "1 + 2 + 3 + 4 = 10층입니다.",
  "h1": "날짜와 지금까지의 합을 따로 기록하세요.",
  "h2": "range(1, 5)는 1, 2, 3, 4를 만듭니다.",
  "answer": "def solution(n):\n    total = 0\n    for day in range(1, n + 1):\n        total += day\n    return total",
  "starter": "def solution(n):\n    pass",
  "note": "range의 끝값은 포함되지 않습니다. total은 0 → 1 → 3 → 6 → 10으로 바뀝니다. 1씩 더하면 날짜 수만 세게 됩니다.",
  "more": [
   [
    [
     10
    ],
    55
   ],
   [
    [
     100
    ],
    5050
   ]
  ],
  "challenge": "짝수 날짜에 오른 층수만 더하세요."
 },
 {
  "topic": "while",
  "title": "저금통 채우기",
  "args": "goal, daily",
  "desc": "0원에서 시작해 매일 daily원씩 모읍니다. 처음으로 goal원 이상이 되기까지 걸린 일수를 반환하세요.",
  "limit": "goal은 0~100, daily는 1~100의 정수입니다.",
  "cases": [
   [
    [
     10,
     4
    ],
    3
   ],
   [
    [
     8,
     4
    ],
    2
   ],
   [
    [
     0,
     2
    ],
    0
   ]
  ],
  "why": "4원, 8원, 12원 순으로 모이므로 3일이 걸립니다.",
  "h1": "목표가 0원이면 저금할 필요가 있을까요?",
  "h2": "while은 조건이 참인 동안 반복합니다. 매번 금액과 일수를 갱신하세요.",
  "answer": "def solution(goal, daily):\n    money = 0\n    days = 0\n    while money < goal:\n        money += daily\n        days += 1\n    return days",
  "starter": "def solution(goal, daily):\n    pass",
  "note": "목표와 같아져도 멈춥니다. money를 늘리는 줄이 빠지면 양수 목표에 도달할 수 없어 반복이 끝나지 않습니다.",
  "more": [
   [
    [
     1,
     5
    ],
    1
   ],
   [
    [
     100,
     1
    ],
    100
   ]
  ],
  "challenge": "마지막 날 목표를 초과한 금액도 구하세요."
 },
 {
  "topic": "continue",
  "title": "유효한 점수 합계",
  "args": "scores",
  "desc": "0~100인 점수만 더하세요. 범위를 벗어난 기록은 건너뛰고 다음 점수를 확인합니다.",
  "limit": "정수 1~20개이며 각 값은 -999~999입니다.",
  "cases": [
   [
    [
     [
      30,
      -1,
      101,
      70
     ]
    ],
    100
   ],
   [
    [
     [
      -5,
      200
     ]
    ],
    0
   ],
   [
    [
     [
      0,
      100
     ]
    ],
    100
   ]
  ],
  "why": "−1과 101을 건너뛰고 30과 70을 더합니다.",
  "h1": "범위보다 작거나 큰 경우를 찾으세요.",
  "h2": "or는 둘 중 하나라도 참이면 참입니다. continue는 이번 차례의 남은 코드를 건너뜁니다.",
  "answer": "def solution(scores):\n    total = 0\n    for s in scores:\n        if s < 0 or s > 100:\n            continue\n        total += s\n    return total",
  "starter": "def solution(scores):\n    pass",
  "note": "−1에서 반복을 끝내면 뒤에 있는 70을 놓칩니다. continue 다음에는 for로 돌아가 다음 점수를 꺼냅니다.",
  "more": [
   [
    [
     [
      0,
      1,
      99,
      100,
      101
     ]
    ],
    200
   ],
   [
    [
     [
      -1,
      2
     ]
    ],
    2
   ]
  ],
  "challenge": "제외된 점수의 개수도 세어 보세요."
 },
 {
  "topic": "break",
  "title": "마감 전 주문",
  "args": "orders",
  "desc": "주문 수량을 앞에서부터 더하되 첫 0은 마감 신호입니다. 마감 이후 주문은 무시하세요. 0이 없으면 모두 더합니다.",
  "limit": "0~99의 정수 1~20개입니다.",
  "cases": [
   [
    [
     [
      2,
      3,
      0,
      8
     ]
    ],
    5
   ],
   [
    [
     [
      0,
      4
     ]
    ],
    0
   ],
   [
    [
     [
      1,
      2
     ]
    ],
    3
   ]
  ],
  "why": "2와 3을 더한 뒤 0에서 멈춰 8은 읽지 않습니다.",
  "h1": "0 뒤의 주문도 검사해야 할까요?",
  "h2": "break는 가장 가까운 반복문을 즉시 끝냅니다.",
  "answer": "def solution(orders):\n    total = 0\n    for qty in orders:\n        if qty == 0:\n            break\n        total += qty\n    return total",
  "starter": "def solution(orders):\n    pass",
  "note": "==는 같은지 비교하고 =는 값을 저장합니다. break 뒤에는 반복문 밖의 return으로 이동합니다. continue를 쓰면 8까지 더해 13이 됩니다.",
  "more": [
   [
    [
     [
      1,
      0,
      0,
      2
     ]
    ],
    1
   ],
   [
    [
     [
      99
     ]
    ],
    99
   ]
  ],
  "challenge": "마감 신호가 두 번인 경우를 설명하세요."
 },
 {
  "topic": "리스트 · append",
  "title": "참가자 번호 모으기",
  "args": "numbers",
  "desc": "짝수 번호만 입력 순서대로 새 리스트에 담아 반환하세요. 중복은 유지하세요.",
  "limit": "1~100의 정수 0~20개입니다.",
  "cases": [
   [
    [
     [
      3,
      2,
      4,
      2
     ]
    ],
    [
     2,
     4,
     2
    ]
   ],
   [
    [
     [
      1,
      5
     ]
    ],
    []
   ],
   [
    [
     []
    ],
    []
   ]
  ],
  "why": "3은 홀수입니다. 2와 4, 두 번째 2를 차례로 담습니다.",
  "h1": "2로 나눈 나머지가 0인지 확인하세요.",
  "h2": "빈 리스트는 []로 만들고, result.append(x)로 맨 뒤에 추가합니다.",
  "answer": "def solution(numbers):\n    result = []\n    for x in numbers:\n        if x % 2 == 0:\n            result.append(x)\n    return result",
  "starter": "def solution(numbers):\n    pass",
  "note": "append는 기존 리스트를 바꿉니다. result = result.append(x)라고 쓰면 result에 None이 저장됩니다.",
  "more": [
   [
    [
     [
      1,
      2,
      3,
      4
     ]
    ],
    [
     2,
     4
    ]
   ],
   [
    [
     [
      100
     ]
    ],
    [
     100
    ]
   ]
  ],
  "challenge": "짝수의 제곱을 모으세요."
 },
 {
  "topic": "인덱스",
  "title": "기온이 오른 날",
  "args": "temps",
  "desc": "전날보다 기온이 높아진 날의 수를 반환하세요. 첫날은 비교에서 제외합니다.",
  "limit": "−30~40의 정수 1~20개입니다.",
  "cases": [
   [
    [
     [
      12,
      15,
      15,
      14,
      18
     ]
    ],
    2
   ],
   [
    [
     [
      5
     ]
    ],
    0
   ],
   [
    [
     [
      -2,
      -1,
      0
     ]
    ],
    2
   ]
  ],
  "why": "12에서 15로, 14에서 18로 두 번 올랐습니다.",
  "h1": "첫 값의 위치 번호는 0입니다. 둘째 날부터 시작하세요.",
  "h2": "len은 길이입니다. 위치 i의 전날은 i - 1입니다.",
  "answer": "def solution(temps):\n    count = 0\n    for i in range(1, len(temps)):\n        if temps[i] > temps[i - 1]:\n            count += 1\n    return count",
  "starter": "def solution(temps):\n    pass",
  "note": "i가 1일 때 temps[1]은 15, temps[0]은 12입니다. i를 0부터 시작하면 −1이 마지막 원소를 가리켜 첫날과 마지막 날을 비교하게 됩니다.",
  "more": [
   [
    [
     [
      3,
      3,
      3
     ]
    ],
    0
   ],
   [
    [
     [
      40,
      -30,
      40
     ]
    ],
    1
   ]
  ],
  "challenge": "오른 날의 위치 번호를 모으세요."
 },
 {
  "topic": "딕셔너리",
  "title": "간식 투표",
  "args": "votes",
  "desc": "간식 이름별 득표수를 딕셔너리로 반환하세요. 표가 없으면 빈 딕셔너리를 반환하세요.",
  "limit": "한글 간식 이름 0~20개입니다.",
  "cases": [
   [
    [
     [
      "빵",
      "떡",
      "빵"
     ]
    ],
    {
     "빵": 2,
     "떡": 1
    }
   ],
   [
    [
     []
    ],
    {}
   ],
   [
    [
     [
      "귤"
     ]
    ],
    {
     "귤": 1
    }
   ]
  ],
  "why": "빵은 두 번, 떡은 한 번 나옵니다.",
  "h1": "딕셔너리는 이름(키)으로 득표수(값)를 찾는 표입니다.",
  "h2": "counts.get(name, 0)은 처음 보는 이름이면 0을 줍니다.",
  "answer": "def solution(votes):\n    counts = {}\n    for name in votes:\n        counts[name] = counts.get(name, 0) + 1\n    return counts",
  "starter": "def solution(votes):\n    pass",
  "note": "빵의 표는 처음에 0 + 1, 다음에는 1 + 1이 됩니다. 매번 1을 대입하면 이전 표가 사라집니다.",
  "more": [
   [
    [
     [
      "귤",
      "귤",
      "배"
     ]
    ],
    {
     "귤": 2,
     "배": 1
    }
   ],
   [
    [
     [
      "떡",
      "떡"
     ]
    ],
    {
     "떡": 2
    }
   ]
  ],
  "challenge": "두 표 이상 받은 이름을 모으세요."
 },
 {
  "topic": "종합 실습",
  "title": "매점 판매 집계",
  "args": "log",
  "desc": "판매 기록에서 \"취소\"는 해당 줄만 무시하고 \"마감\"을 만나면 집계를 끝냅니다. 상품별 판매 횟수를 딕셔너리로 반환하세요.",
  "limit": "각 기록은 상품명 \"빵\", \"물\" 또는 \"취소\", \"마감\" 중 하나입니다. 기록은 0~20개이며 취소는 앞선 판매에 영향을 주지 않습니다.",
  "cases": [
   [
    [
     [
      "빵",
      "취소",
      "물",
      "빵",
      "마감",
      "물"
     ]
    ],
    {
     "빵": 2,
     "물": 1
    }
   ],
   [
    [
     [
      "마감",
      "빵"
     ]
    ],
    {}
   ],
   [
    [
     [
      "취소",
      "물"
     ]
    ],
    {
     "물": 1
    }
   ],
   [
    [
     []
    ],
    {}
   ]
  ],
  "why": "마감 전 상품은 빵, 물, 빵입니다. 마지막 물은 집계하지 않습니다.",
  "h1": "각 기록을 종료, 건너뛰기, 집계 중 하나로 분류하세요.",
  "h2": "10번의 break와 9번의 continue를 적용한 뒤 13번처럼 횟수를 세세요.",
  "answer": "def solution(log):\n    sales = {}\n    for item in log:\n        if item == \"마감\":\n            break\n        if item == \"취소\":\n            continue\n        sales[item] = sales.get(item, 0) + 1\n    return sales",
  "starter": "def solution(log):\n    pass",
  "note": "특수 기록을 먼저 처리하면 집계 줄에는 상품명만 도착합니다. 마감과 취소의 동작을 바꾸면 어떤 예시가 틀릴지 예측해 보세요.",
  "more": [
   [
    [
     [
      "물",
      "마감",
      "빵"
     ]
    ],
    {
     "물": 1
    }
   ],
   [
    [
     [
      "취소",
      "취소"
     ]
    ],
    {}
   ]
  ],
  "challenge": "마감 전에 취소가 몇 번 나왔는지 세세요."
 },
 {
  "topic": "슬라이싱",
  "title": "거꾸로 읽는 단어",
  "args": "word",
  "desc": "앞으로 읽어도 뒤로 읽어도 같다면 True, 다르면 False를 반환하세요.",
  "limit": "영어 소문자 1~20자입니다.",
  "cases": [
   [
    [
     "level"
    ],
    true
   ],
   [
    [
     "pen"
    ],
    false
   ],
   [
    [
     "a"
    ],
    true
   ]
  ],
  "why": "level은 뒤집어도 level입니다.",
  "h1": "마지막 글자부터 읽어 보세요.",
  "h2": "word[::-1]은 역순 문자열입니다.",
  "answer": "def solution(word):\n    return word == word[::-1]",
  "starter": "def solution(word):\n    pass",
  "note": "비교 결과 자체가 참 또는 거짓입니다. 따옴표를 붙인 \"True\"는 문자열입니다.",
  "more": [
   [
    [
     "abba"
    ],
    true
   ],
   [
    [
     "ab"
    ],
    false
   ]
  ],
  "challenge": "대소문자를 무시하도록 lower()를 적용하세요."
 },
 {
  "topic": "집합 · set",
  "title": "첫 방문 명단",
  "args": "names",
  "desc": "방문자 이름이 처음 나온 순서대로 중복 없이 리스트를 만드세요.",
  "limit": "이름은 한글 한 글자이며 0~20개입니다.",
  "cases": [
   [
    [
     [
      "준",
      "솔",
      "준"
     ]
    ],
    [
     "준",
     "솔"
    ]
   ],
   [
    [
     []
    ],
    []
   ],
   [
    [
     [
      "봄",
      "봄"
     ]
    ],
    [
     "봄"
    ]
   ]
  ],
  "why": "두 번째 준은 이미 방문했습니다.",
  "h1": "이미 본 이름과 출력 순서를 따로 관리하세요.",
  "h2": "seen = set()으로 집합을 만들고 seen.add(x)로 추가합니다.",
  "answer": "def solution(names):\n    seen = set()\n    result = []\n    for x in names:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result",
  "starter": "def solution(names):\n    pass",
  "note": "집합으로 방문 여부를 확인하고 리스트에 순서를 보존합니다. 빈 중괄호는 딕셔너리입니다.",
  "more": [
   [
    [
     [
      "나",
      "가",
      "나",
      "다"
     ]
    ],
    [
     "나",
     "가",
     "다"
    ]
   ],
   [
    [
     [
      "준"
     ]
    ],
    [
     "준"
    ]
   ]
  ],
  "challenge": "재방문한 사람을 한 번씩만 기록하세요."
 },
 {
  "topic": "정렬 · sorted",
  "title": "상위 세 점수",
  "args": "scores",
  "desc": "점수가 높은 순으로 최대 3개를 리스트에 담으세요. 동점도 각각 셉니다.",
  "limit": "0~100점의 정수 0~20개입니다.",
  "cases": [
   [
    [
     [
      4,
      9,
      3,
      9
     ]
    ],
    [
     9,
     9,
     4
    ]
   ],
   [
    [
     [
      2
     ]
    ],
    [
     2
    ]
   ],
   [
    [
     []
    ],
    []
   ]
  ],
  "why": "9점 두 명 다음은 4점입니다.",
  "h1": "정렬한 다음 앞부분만 꺼내세요.",
  "h2": "sorted(scores, reverse=True)는 큰 값부터 정렬한 새 리스트입니다.",
  "answer": "def solution(scores):\n    ordered = sorted(scores, reverse=True)\n    return ordered[:3]",
  "starter": "def solution(scores):\n    pass",
  "note": "[:3]은 위치 0, 1, 2를 가져옵니다. 세 개보다 적을 때는 있는 만큼만 가져옵니다.",
  "more": [
   [
    [
     [
      1,
      2,
      3,
      4
     ]
    ],
    [
     4,
     3,
     2
    ]
   ],
   [
    [
     [
      0,
      0
     ]
    ],
    [
     0,
     0
    ]
   ]
  ],
  "challenge": "동점을 제거한 뒤 상위 세 점수를 구하세요."
 },
 {
  "topic": "중첩 반복",
  "title": "교실별 빈자리",
  "args": "rooms",
  "desc": "각 교실의 좌석에서 0은 빈자리, 1은 사용 중입니다. 교실별 빈자리 수를 리스트로 반환하세요.",
  "limit": "교실 1~5개에 각각 좌석 1~5개가 있습니다.",
  "cases": [
   [
    [
     [
      [
       0,
       1,
       0
      ],
      [
       1,
       1
      ]
     ]
    ],
    [
     2,
     0
    ]
   ],
   [
    [
     [
      [
       0
      ]
     ]
    ],
    [
     1
    ]
   ],
   [
    [
     [
      [
       1
      ],
      [
       0,
       0
      ]
     ]
    ],
    [
     0,
     2
    ]
   ]
  ],
  "why": "첫 교실에는 두 자리, 다음 교실에는 빈자리가 없습니다.",
  "h1": "한 교실에 들어갈 때마다 개수를 초기화합니다.",
  "h2": "바깥 for는 교실, 안쪽 for는 좌석을 순회합니다.",
  "answer": "def solution(rooms):\n    result = []\n    for room in rooms:\n        count = 0\n        for seat in room:\n            if seat == 0:\n                count += 1\n        result.append(count)\n    return result",
  "starter": "def solution(rooms):\n    pass",
  "note": "append는 교실 하나를 다 본 다음 한 번 실행합니다. 들여쓰기를 한 단계 더 하면 좌석마다 결과가 추가됩니다.",
  "more": [
   [
    [
     [
      [
       1,
       1
      ],
      [
       0
      ],
      [
       1,
       0
      ]
     ]
    ],
    [
     0,
     1,
     1
    ]
   ],
   [
    [
     [
      [
       0,
       0,
       0
      ]
     ]
    ],
    [
     3
    ]
   ]
  ],
  "challenge": "빈자리가 가장 많은 교실의 번호를 찾으세요."
 },
 {
  "topic": "함수 분리",
  "title": "배송비 계산기",
  "args": "amounts",
  "desc": "주문마다 3만 원 이상은 무료, 그 미만은 배송비 3000원입니다. 한 건의 배송비를 구하는 함수를 만들고 총 배송비를 반환하세요.",
  "limit": "주문 0~10건, 건당 1~100000원 정수입니다.",
  "cases": [
   [
    [
     [
      10000,
      30000,
      5000
     ]
    ],
    6000
   ],
   [
    [
     []
    ],
    0
   ],
   [
    [
     [
      29999
     ]
    ],
    3000
   ]
  ],
  "why": "첫째와 셋째 주문에 배송비가 붙습니다.",
  "h1": "한 건의 판단과 전체 합계를 분리하세요.",
  "h2": "solution 안에서도 def fee(x):로 함수를 정의할 수 있습니다.",
  "answer": "def solution(amounts):\n    def fee(x):\n        if x >= 30000:\n            return 0\n        return 3000\n    total = 0\n    for x in amounts:\n        total += fee(x)\n    return total",
  "starter": "def solution(amounts):\n    pass",
  "note": "fee의 return은 solution으로 돌아갑니다. 변수 창의 함수 이름이 바뀌는 순간을 찾아보세요.",
  "more": [
   [
    [
     [
      30000
     ]
    ],
    0
   ],
   [
    [
     [
      1,
      2,
      3,
      4
     ]
    ],
    12000
   ]
  ],
  "challenge": "무료 기준을 함수의 두 번째 입력으로 바꾸세요."
 },
 {
  "topic": "최종 프로젝트",
  "title": "학교 축제 매점",
  "args": "stock, orders",
  "desc": "재고표와 주문 목록을 받습니다. 빵은 1500원, 물은 1000원입니다. 모르는 상품과 품절 상품은 건너뛰고 마감에서 종료하세요. [총매출, 판매 개수]를 반환하세요.",
  "limit": "stock에는 빵과 물의 재고가 각각 0~10개 있습니다. orders에는 상품명 또는 마감이 0~20개 들어옵니다.",
  "cases": [
   [
    [
     {
      "빵": 1,
      "물": 2
     },
     [
      "빵",
      "빵",
      "물",
      "마감",
      "물"
     ]
    ],
    [
     2500,
     2
    ]
   ],
   [
    [
     {
      "빵": 0,
      "물": 0
     },
     [
      "물"
     ]
    ],
    [
     0,
     0
    ]
   ],
   [
    [
     {
      "빵": 2,
      "물": 1
     },
     [
      "껌",
      "빵",
      "빵"
     ]
    ],
    [
     3000,
     2
    ]
   ]
  ],
  "why": "빵 한 개를 팔면 품절입니다. 물 한 개를 판 뒤 마감합니다.",
  "h1": "마감, 판매 불가, 판매 성공 순으로 분류하세요.",
  "h2": "stock.get(item, 0)으로 없는 상품도 재고 0으로 처리하세요.",
  "answer": "def solution(stock, orders):\n    price = {\"빵\": 1500, \"물\": 1000}\n    money = 0\n    sold = 0\n    for item in orders:\n        if item == \"마감\":\n            break\n        if stock.get(item, 0) == 0:\n            continue\n        stock[item] -= 1\n        money += price[item]\n        sold += 1\n    return [money, sold]",
  "starter": "def solution(stock, orders):\n    pass",
  "note": "판매가 성공할 때만 재고·매출·판매량 세 값이 함께 바뀝니다. 재고가 음수가 되는 순간이 없는지 살펴보세요.",
  "more": [
   [
    [
     {
      "빵": 2,
      "물": 3
     },
     [
      "마감"
     ]
    ],
    [
     0,
     0
    ]
   ],
   [
    [
     {
      "빵": 1,
      "물": 2
     },
     [
      "물",
      "껌",
      "물",
      "물",
      "빵"
     ]
    ],
    [
     3500,
     3
    ]
   ]
  ],
  "challenge": "남은 재고표와 품절로 놓친 주문 수도 출력하고 세 가지 테스트로 발표하세요."
 }
]