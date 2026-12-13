window.SUM_DATA=window.SUM_DATA||{};
window.SUM_DATA["py"]={
 slug:"py",
 title:"파이썬 업무 자동화",
 one:"손으로 반복하던 파일·엑셀·문서·메일 일을 파이썬 코드로 옮기되, 바꾸는 코드는 미리보기(DRY_RUN) → 사본 → 원본 순서로 돌리고 클로드가 준 코드도 검토한 뒤 써요.",
 must:[
  ["미리보기 → 사본 → 원본","파일을 바꾸는 코드는 DRY_RUN = True 로 목록부터 보고, 사본 폴더에서 확인한 뒤에만 원본에 써요."],
  ["지우지 말고 옮기기, 새 이름으로 저장","삭제 대신 '정리_보관' 폴더로 옮기고, 결과는 원본과 다른 이름·다른 폴더에 저장해요."],
  ["python -m pip","패키지는 python -m pip install 로 지금 그 파이썬에 설치하고, 프로젝트마다 가상환경(.venv)을 써요."],
  ["Traceback 은 아래에서부터","맨 아래 줄이 오류 종류, 그 위 줄 번호가 위치예요."],
  ["검산 print","'요약 합계 = 원본 합계', '합본 행 수 = 파일별 행 수 합'을 찍어 확인해요."],
  ["비밀은 코드 밖에","앱 비밀번호·인증키는 환경 변수에 두고, 클로드에게는 열 구조와 가짜 데이터만 보여 줘요."]
 ],
 stages:[
  {t:"1단계 · 설치와 첫 코드",pts:[
   ["자동화 후보는 자주·규칙적·실수 잦음을 갖춘 일. 1년 시간 = 분 × 횟수 ÷ 60(매주 30분이면 26시간). 파이썬은 파일·엑셀·PDF·메일을 넘나드는 일에 맞아요.","l01"],
   ["설치 뒤 새 명령 프롬프트에서 python --version(안 되면 py --version). where python 에 WindowsApps 만 보이면 앱 실행 별칭을 꺼요.","l02"],
   ["VS Code + Python 확장, 작업 폴더는 '폴더 열기'로. 저장 후 ▷ 또는 python hello.py. # 뒤는 주석.","l03"],
   ["input() 값은 늘 문자열이라 쉼표를 지우고 int(). f'{sales:,}' 는 천 단위 쉼표, strip·replace·split 은 새 값을 돌려줘요.","l04"],
   ["리스트는 0번부터([-1] 맨 뒤, append·len·in), 딕셔너리는 키: 값(없을지 모를 키는 get). 엑셀 표 = 딕셔너리들의 리스트.","l05"]
  ]},
  {t:"2단계 · 기본기",pts:[
   ["if 조건: 뒤 4칸 들여쓰기. = 는 넣기, == 는 비교. elif 는 처음 맞는 하나만 실행하니 큰 기준부터.","l06"],
   ["range(1, 6) 은 1~5, enumerate(start=1) 로 번호, break 로 멈춤. while 은 끝나는 조건 필수, 안 멈추면 Ctrl+C.","l07"],
   ["def 이름(매개변수): 와 return. return 이 없으면 None. 이름은 clean_amount 처럼, sum·list 는 피해요.","l08"],
   ["Traceback: 맨 아래 줄 → File … line → ^^^. NameError 없는 이름, ValueError 값 모양, KeyError 없는 키. try/except 는 오류 종류를 적어요.","l09"],
   ["python -m venv .venv → cmd 에서 .venv\\Scripts\\activate((.venv) 표시). PowerShell 실행 정책 오류면 cmd 로. pip freeze > requirements.txt 로 목록을 남겨요.","l10"]
  ]},
  {t:"3단계 · 파일과 폴더 자동화",pts:[
   ["Path.home() / 'Downloads', name·stem·suffix. 역슬래시는 r'…' 또는 / 로. glob 은 한 폴더, rglob 은 하위까지. 상대 경로는 터미널 위치 기준.","l11"],
   ["DRY_RUN → 사본 → 원본. 날짜는 with_name(f'{today}_{p.name}'), 번호는 {i:03d}. 새 이름이 이미 있으면 멈춰요(맥·리눅스는 조용히 덮어씀).","l12"],
   ["RULES = {확장자: 폴더}, suffix.lower(), 없으면 '기타'. 받는 중·임시 파일은 건너뛰고, 같은 이름은 '이름 (1)', 지우는 대신 '정리_보관' 으로.","l13"],
   ["open 의 'w' 는 덮어쓰기, 'a' 는 붙이기, encoding 은 늘 적기. 'CSV UTF-8' 은 utf-8-sig, 그냥 CSV 는 cp949 일 수 있어요. DictReader 값은 모두 글자.","l14"],
   ["파일 이름용 날짜는 '%Y%m%d_%H%M'(콜론·슬래시 금지). st_mtime 과 timedelta(days=90) 로 오래된 파일 찾기. log() 는 'a' 모드로 시각을 붙여요.","l15"]
  ]},
  {t:"4단계 · 엑셀 자동화",pts:[
   ["read_excel(sheet_name=이름·번호·None). 계산 전 shape·columns·head()·dtypes 로 줄 수와 열 이름 공백을 확인해요.","l16"],
   ["df[df['금액'] > 10000], 조건 둘은 괄호와 & · |(and·or 는 오류), sort_values, 새 열 df['부가세'] = df['금액'] * 0.1, 빈칸은 dropna·fillna, 저장은 새 이름으로.","l17"],
   ["groupby('지점')['금액'].sum().reset_index(), agg 로 합계·건수(count 는 빈칸 제외, 전체는 size). pivot_table(fill_value=0), ExcelWriter 로 여러 시트.","l18"],
   ["glob → ~$ 임시 파일 건너뛰기 → d['파일'] = f.stem → pd.concat(ignore_index=True). 합본은 다른 폴더에(같은 폴더면 다음에 두 배), nrows=0 으로 열 비교.","l19"],
   ["꾸밈은 openpyxl: Font(bold=True), column_dimensions['A'].width, number_format='#,##0', freeze_panes='A2' → 새 이름으로 save.","l20"]
  ]},
  {t:"5단계 · 문서·웹·메일",pts:[
   ["pypdf: PdfWriter().append 로 이름순 합치기(01, 02 번호), 1쪽은 pages[0]. 스캔 PDF 는 extract_text() 가 비어요.","l21"],
   ["python-docx(코드는 from docx import Document): add_heading·add_paragraph·add_table, 표 칸엔 글자만. 명단을 iterrows 로 돌며 한 줄 = 문서 한 장.","l22"],
   ["requests.get(url, timeout=10), 200 성공·404 주소 없음·401/403 권한. r.json() → DataFrame. 공식 API 먼저, 이용약관·robots.txt 확인, time.sleep(1).","l23"],
   ["EmailMessage + SMTP_SSL('smtp.gmail.com', 465). 지메일은 2단계 인증 뒤 앱 비밀번호를 setx GMAIL_APP_PW 로. 처음엔 나에게, 여러 명은 DRY_RUN 후 2초씩 쉬며.","l24"],
   ["작업 스케줄러: 프로그램 = python.exe 전체 경로, 인수 = 스크립트 경로, 시작 위치 = 스크립트 폴더. .bat 에 >> run_log.txt 2>&1. 꺼진·절전 PC 는 안 돌아요.","l25"]
  ]},
  {t:"6단계 · 클로드와 함께 자동화",pts:[
   ["요청 5칸: 목적·입력(열 이름+가짜 예시)·출력·환경·안전(원본 수정 금지, DRY_RUN, 삭제 대신 옮기기). 단계를 나눠 하나씩 실행.","l26"],
   ["설명받기 → 위험한 줄 찾기(remove·rmtree·rename·move·requests 등) → 시각 붙은 사본에서 실행 → 전후 파일 수·합계 비교.","l27"],
   ["전체 Traceback·코드 전체·한 일·환경 네 칸을 붙여요. 번호 붙인 print 와 repr 로 '금액 ' 같은 공백을 찾고, 같은 오류가 반복되면 작게 쪼개요.","l28"],
   ["설정은 맨 위 대문자 변수, 일은 함수, if __name__ == '__main__': main(). 결과 이름에 시각. .bat 에 cd /d \"%~dp0\" 와 pause. exe 는 백신 오탐 주의.","l29"],
   ["다섯 과제(다운로드 정리·엑셀 합쳐 요약·보고서 서식·PDF 묶기·월요일 요약 메일)를 '요구사항 → 사본 DRY_RUN → 검산 → 예약' 순서로 해요.","l30"]
  ]}
 ],
 tools:[
  ["설치·패키지 확인","python --version\npython -m venv .venv\n.venv\\Scripts\\activate\npython -m pip install pandas openpyxl\npython -m pip freeze > requirements.txt","새 실습 폴더 준비 (cmd)"],
  ["날짜 붙이기 미리보기","from datetime import date\nfrom pathlib import Path\n\nFOLDER = Path('C:/파이썬실습/사진_사본')\nDRY_RUN = True\ntoday = date.today().strftime('%Y-%m-%d')\nfor p in sorted(FOLDER.iterdir()):\n    if p.is_file() and not p.name.startswith(today):\n        new = p.with_name(f'{today}_{p.name}')\n        print(p.name, '->', new.name)\n        if not DRY_RUN and not new.exists():\n            p.rename(new)","사본 폴더에서 목록 확인 → False"],
  ["엑셀 읽고 생김새 보기","import pandas as pd\n\ndf = pd.read_excel(\"매출.xlsx\", sheet_name=\"11월\")\nprint(df.shape, df.columns.tolist())\nprint(df.head())","계산 전에 늘"],
  ["요약하고 검산","s = df.groupby(\"지점\")[\"금액\"].sum().reset_index()\nprint(\"검산:\", s[\"금액\"].sum(), \"=\", df[\"금액\"].sum())\ns.to_excel(\"11월_요약.xlsx\", index=False)","지점별 합계를 새 파일로"],
  ["폴더 엑셀 합치기","from pathlib import Path\nimport pandas as pd\n\nframes = []\nfor f in sorted(Path(r\"C:\\업무\\지점별\").glob(\"*.xlsx\")):\n    if f.name.startswith(\"~$\"):\n        continue\n    d = pd.read_excel(f)\n    d[\"파일\"] = f.stem\n    frames.append(d)\nall_df = pd.concat(frames, ignore_index=True)\nall_df.to_excel(r\"C:\\업무\\결과\\합본.xlsx\", index=False)","지점별 합치기"],
  ["기록 남기기","from datetime import datetime\n\ndef log(msg):\n    line = f\"{datetime.now():%Y-%m-%d %H:%M:%S} {msg}\"\n    print(line)\n    with open(\"log.txt\", \"a\", encoding=\"utf-8\") as f:\n        print(line, file=f)","자동화 코드 맨 위에"],
  ["위험한 줄 찾기","from pathlib import Path\n\nWORDS = [\"remove\", \"rmtree\", \"rename\", \"move(\", \"open(\", \"to_excel\", \"requests\", \"smtplib\"]\nlines = Path(\"[검토할 파일.py]\").read_text(encoding=\"utf-8\").splitlines()\nfor no, line in enumerate(lines, start=1):\n    if any(w in line for w in WORDS):\n        print(no, line.strip())","클로드 코드 실행 전"],
  ["더블클릭 실행 run.bat","@echo off\ncd /d \"%~dp0\"\npython merge_tool.py\npause",".py 와 같은 폴더에 두고 동료도 실행"]
 ],
 mistakes:[
  ["원본 폴더에서 바로 실행한다","DRY_RUN = True 로 목록을 보고 사본 폴더에서 확인한 뒤 원본에 써요."],
  ["결과를 원본과 같은 이름·같은 폴더에 저장한다","새 이름으로 '결과' 폴더에 저장해요. 같은 폴더의 합본은 다음 실행 때 다시 합쳐져요."],
  ["Traceback 마지막 한 줄만 클로드에게 붙인다","전체 Traceback·코드 전체·한 일·환경 네 칸을 함께 붙여요."],
  ["앱 비밀번호·인증키를 코드에 적는다","환경 변수(setx)에 두고 os.environ 으로 읽어요."]
 ]
};
