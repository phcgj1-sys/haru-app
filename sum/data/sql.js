window.SUM_DATA=window.SUM_DATA||{};
window.SUM_DATA["sql"]={
 slug:"sql",
 title:"SQL로 데이터 묻기",
 one:"WHERE 로 거르고 GROUP BY 로 묶고 JOIN 으로 이어 묻고, 행 수·합계로 검증하며, 바꿀 땐 백업과 SELECT 먼저.",
 must:[
  ["SELECT 는 보기만, 바꾸기는 백업 뒤","UPDATE·DELETE 는 파일 백업 → 같은 WHERE 로 SELECT COUNT(*) → 실행 → 영향받은 행 수 비교 순서로."],
  ["글자·날짜는 작은따옴표, 날짜는 YYYY-MM-DD","월·일이 두 자리여야 비교·정렬이 맞아요."],
  ["NULL 은 IS NULL","= NULL 은 0줄이고, <>·COUNT(열)·AVG 에서도 NULL 은 빠져요."],
  ["행에는 WHERE, 집계에는 HAVING","한 줄로 판단하면 WHERE, 건수·합계를 보면 HAVING."],
  ["JOIN 뒤엔 행 수부터","많으면 ON 빠짐·1:N 부풀림, 적으면 짝 없는 행이 빠진 거예요. 주문 수는 COUNT(DISTINCT o.order_id)."],
  ["숫자는 손계산으로 맞추기","집계는 틀려도 그럴듯해 보여요. 계산기와 다른 방법의 합계로 맞춰요."]
 ],
 stages:[
  {t:"1단계 · 데이터베이스와 첫 SELECT",pts:[
   ["DB 는 표(행=기록 한 건, 열=항목)의 창고, SQL 은 묻는 문장. 중복을 줄이려고 customers·products·orders·order_items 로 나누고 번호로 이어요. 매출 = qty × price.","l01"],
   ["DB Browser for SQLite 에서 New Database → Execute SQL 탭에 예제 스크립트 실행 → Write Changes 로 저장. 확인 쿼리가 6·6·10·15 면 성공. 엑셀은 CSV 로 가져와요.","l02"],
   ["SELECT 열1, 열2 FROM 표; 로 열을 골라요. * 는 모든 열, AS 는 결과 별명, 마지막 열 뒤 쉼표는 오류.","l03"],
   ["WHERE 는 조건에 맞는 행만 남겨요(=, <>, >, <, >=, <=). 따옴표 없는 city = 서울 은 no such column 오류, '2026-9-3' 같은 한 자리 날짜는 비교가 틀려요.","l04"],
   ["ORDER BY 열 DESC(ASC 가 기본), LIMIT 3. 처리 순서 FROM → WHERE → SELECT → ORDER BY → LIMIT 이라 별명은 ORDER BY 에서만 써요. ORDER BY 가 없으면 순서는 약속되지 않아요.","l05"]
  ]},
  {t:"2단계 · 조건과 계산",pts:[
   ["AND 가 OR 보다 먼저라 OR 가 섞이면 괄호부터. IN ('서울','부산'), BETWEEN 은 양끝 포함, 한 달은 >= '2026-10-01' AND < '2026-11-01'.","l06"],
   ["LIKE 의 % 는 아무 글자 몇 개든, _ 는 딱 한 글자. SQLite 는 영문 대소문자를 안 가리지만 띄어쓰기는 맞아야 해요.","l07"],
   ["NULL 은 값 없음(모름). IS NULL / IS NOT NULL 로 찾고, 1 + NULL 은 NULL, COALESCE(city, '미입력') 로 대신 보여 줘요.","l08"],
   ["정수끼리 나누면 소수점이 버려져요(7 / 2 = 3, 7 / 2.0 은 3.5). || 로 잇고 TRIM·REPLACE·SUBSTR, strftime('%Y-%m', 날짜)로 월.","l09"],
   ["CASE WHEN … THEN … ELSE … END 는 위에서 처음 맞는 하나만 써서 좁은 조건을 먼저 적어요. ELSE '확인 필요' 로 예상 못 한 값을 드러내요.","l10"]
  ]},
  {t:"3단계 · 묶어서 세기",pts:[
   ["COUNT(*) 는 행 수, COUNT(열)은 NULL 이 아닌 행 수(고객 6 대 5). SUM·AVG 는 NULL 을 빼고 계산해요.","l11"],
   ["GROUP BY 는 묶음마다 한 줄. SELECT 엔 묶은 열과 집계만 써요(SQLite 는 다른 열도 오류 없이 아무 값을 보여 줘요). NULL 도 한 묶음이에요.","l12"],
   ["WHERE 는 묶기 전 행을, HAVING COUNT(*) >= 2 는 묶은 뒤 묶음을 걸러요. WHERE 에 COUNT 를 쓰면 misuse of aggregate 오류예요.","l13"],
   ["DISTINCT 는 결과에서만 겹침을 숨기고 COUNT(DISTINCT 열)은 NULL 을 안 세요. 중복은 GROUP BY 열들 HAVING COUNT(*) > 1 로 찾아요.","l14"],
   ["strftime('%Y-%m', order_date) 로 묶으면 월별 보고서, SUM(CASE WHEN … THEN 1 ELSE 0 END) 를 열마다 쓰면 피벗 모양. 월별 합 = 전체 건수인지 보고 CSV 로 내보내요.","l15"]
  ]},
  {t:"4단계 · 표 잇기 JOIN",pts:[
   ["기본키는 겹치지도 비지도 않는 번호, 외래키는 다른 표의 그 번호. customers 1—N orders 1—N order_items N—1 products.","l16"],
   ["FROM orders o JOIN customers c ON o.customer_id = c.customer_id. 짝 없는 행은 빠지고, 같은 이름 열은 c.name 처럼 밝혀요(아니면 ambiguous column name).","l17"],
   ["LEFT JOIN 은 왼쪽 행을 모두 남기고 짝 없는 칸은 NULL. WHERE o.order_id IS NULL 이면 주문 없는 고객이고, 오른쪽 표 조건은 WHERE 가 아니라 ON 에 넣어요.","l18"],
   ["네 표를 JOIN 세 번으로 이으면 한 줄 = 상세 줄 하나. 매출은 SUM(oi.qty * p.price), 취소는 WHERE o.status <> '취소', 고객별은 번호와 이름으로 묶어요(동명이인).","l19"],
   ["ON 이 빠지면 행 수가 두 표의 곱이 되고, 상세 줄과 이은 뒤 세면 주문이 부풀어요. COUNT(DISTINCT) 나 먼저 묶고 잇기로 막아요.","l20"]
  ]},
  {t:"5단계 · 실전 분석",pts:[
   ["괄호 안 SELECT 가 먼저 답을 내요: WHERE price > (SELECT AVG(price) …), IN (SELECT …), FROM (…) AS t. NOT IN 은 안쪽에 NULL 이 있으면 비니 IS NOT NULL 을 붙여요.","l21"],
   ["WITH 이름 AS (…), 다음 AS (…) SELECT … 로 단계를 나눠요. 이상하면 마지막 줄을 SELECT * FROM 앞단계 로 바꿔 확인해요.","l22"],
   ["함수() OVER (ORDER BY …): ROW_NUMBER 1,2,3,4 / RANK 1,1,3 / DENSE_RANK 1,1,2. PARTITION BY 로 그룹마다, 1위 거르기는 WITH 로 감싼 뒤 바깥 WHERE 에서.","l23"],
   ["SUM(sales) OVER (ORDER BY ym) 은 누적합, LAG(sales) 는 지난달 값. 증감률은 (이번 − 지난) * 100.0 / NULLIF(지난, 0). 첫 달 NULL 은 정상이고, 빠진 달이 없는지 확인해요.","l24"],
   ["원본은 두고 CREATE TABLE 새표 AS SELECT … 로 정리본을 만들어요: TRIM·REPLACE·NULLIF(TRIM(열), '')·CAST(… AS INTEGER). 미리 보기 SELECT 먼저.","l25"]
  ]},
  {t:"6단계 · 안전하게 바꾸고 클로드와 함께",pts:[
   ["INSERT 는 열 이름 목록을 꼭, UPDATE·DELETE 는 WHERE 를 꼭. 같은 WHERE 로 SELECT COUNT(*) → 실행 → 영향받은 행 비교. 주문은 order_items 부터 지워요.","l26"],
   ["백업은 DB Browser 를 닫고 .db 파일을 날짜 붙여 복사. BEGIN 뒤 COMMIT(확정)·ROLLBACK(취소), DB Browser 에선 Write·Revert Changes 가 그 역할.","l27"],
   ["CREATE INDEX idx_표_열 ON 표(열) 은 찾아보기. EXPLAIN QUERY PLAN 이 SCAN 이면 전체 훑기, SEARCH 면 인덱스. 열에 함수를 씌우면 못 쓰니 날짜는 범위로 써요.","l28"],
   ["클로드에겐 DB 종류·CREATE TABLE 문·열 뜻·원하는 결과를 주고, 받은 쿼리는 실행·행 수·손계산·합계로 검증해요. 실제 고객 데이터는 빼요.","l29"],
   ["다섯 과제: 월별 매출, 우수 고객 TOP 3, 안 팔린 상품(LEFT JOIN+IS NULL), 도시별 객단가(* 1.0 ÷ COUNT(DISTINCT)), 재구매 고객(HAVING). MySQL 은 DATE_FORMAT·CONCAT 으로 바뀌어요.","l30"]
  ]}
 ],
 tools:[
  ["NULL 찾기·바꿔 보이기","SELECT name FROM customers WHERE city IS NULL;\nSELECT name, COALESCE(city, '미입력') AS 도시 FROM customers;","빈칸 섞인 열"],
  ["~별 집계 + HAVING","SELECT [묶을 열], COUNT(*) AS 개수\nFROM [표]\nWHERE [행 조건]\nGROUP BY [묶을 열]\nHAVING COUNT(*) >= 2\nORDER BY 개수 DESC;","도시별·상태별 건수, 2건 이상만"],
  ["월 × 상태 보고서","SELECT strftime('%Y-%m', order_date) AS 월,\n  SUM(CASE WHEN status = '완료' THEN 1 ELSE 0 END) AS 완료,\n  SUM(CASE WHEN status = '취소' THEN 1 ELSE 0 END) AS 취소,\n  COUNT(*) AS 전체\nFROM orders\nGROUP BY 월 ORDER BY 월;","월말 피벗 대신"],
  ["고객별 매출","SELECT c.customer_id, c.name,\n       COUNT(DISTINCT o.order_id) AS 주문수,\n       SUM(oi.qty * p.price) AS 매출\nFROM customers c\nJOIN orders o       ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nJOIN products p     ON p.product_id = oi.product_id\nWHERE o.status <> '취소'\nGROUP BY c.customer_id, c.name\nORDER BY 매출 DESC;","네 표를 이어 매출 볼 때"],
  ["주문 없는 고객","SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;","빠진 사람 찾기"],
  ["행 수 점검","SELECT COUNT(*) FROM order_items;\nSELECT COUNT(*) FROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id;","JOIN 결과를 믿기 전에 (두 수가 같아야 정상)"],
  ["그룹별 1위","WITH ranked AS (\n  SELECT name, category, price,\n    RANK() OVER (PARTITION BY category ORDER BY price DESC) AS rnk\n  FROM products\n)\nSELECT category, name, price FROM ranked WHERE rnk = 1;","카테고리별 1위·TOP N"],
  ["안전한 UPDATE","SELECT COUNT(*) FROM products WHERE category = '[과자]';\nUPDATE products SET price = price + [500] WHERE category = '[과자]';\nSELECT * FROM products WHERE category = '[과자]';","백업한 사본에서, 영향받은 행 수 비교"],
  ["표 구조 꺼내기","SELECT sql FROM sqlite_master\nWHERE type = 'table'\nORDER BY name;","클로드에게 쿼리 부탁할 때"]
 ],
 mistakes:[
  ["WHERE city = NULL 로 빈칸을 찾는다","오류 없이 0줄이에요. WHERE city IS NULL 로 찾아요."],
  ["WHERE COUNT(*) >= 2 처럼 집계를 WHERE 에 쓴다","misuse of aggregate 오류예요. GROUP BY 뒤 HAVING COUNT(*) >= 2 로 써요."],
  ["상세 줄과 이은 뒤 COUNT(o.order_id) 로 주문 수를 센다","상세 줄 수가 나와요. COUNT(DISTINCT o.order_id) 를 쓰거나 주문별로 먼저 묶고 이어요."],
  ["WHERE 없이 UPDATE·DELETE 를 실행한다","표 전체가 바뀌어요. 백업 후 같은 WHERE 로 SELECT 먼저, 저장 전이면 Revert Changes."]
 ]
};
