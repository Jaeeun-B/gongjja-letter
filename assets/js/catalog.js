/**
 * 칼럼단 공짜 글 목록 (catalog)
 *
 * 사이트의 모든 목록(메인 최신 문집, 칼럼집, 필자, 글 하단 이전/다음/다른 글)은
 * 이 파일 하나에서 만들어집니다. 새 글을 올릴 때는
 *   1) templates/column.html 을 복사해 columns/<호수>/ 아래에 본문을 채우고
 *   2) 아래 works 배열에 한 줄을 추가하면 됩니다.
 */
window.GONGJJA = {
  // 필자 (칼럼집 필터 순서)
  cast: ['재은', '진희', '지유', '솔', '예림'],

  // 문집 단위. 마지막 문집이 메인의 신간호에 올라갑니다.
  // hanja: 문집 이름 옆에 작게 붙는 한자 (메인에는 제목 뒤에 크게 깔림)
  seasons: [
    { id: 'mak', label: '산문집 막', hanja: '幕', year: '2024' },
    { id: 'pan', label: '산문집 판', hanja: '辦', year: '2025' },
    { id: 'm26', label: '산문집 점', hanja: '漸', year: '2026' }
  ],

  // 글 목록. 오래된 순서대로 적습니다.
  // issue: 호수(정렬 기준), issueLabel: 화면에 보일 이름
  // series, part: 여러 편으로 나눈 글은 같은 series 이름에 part 번호를 붙입니다
  works: [
    { id: '202412_jaeun',  season: 'mak', issue: '202412', issueLabel: '202412호', author: '재은', genre: '리뷰',   title: '나의 고도에게' },
    { id: '202412_jinhee', season: 'mak', issue: '202412', issueLabel: '202412호', author: '진희', genre: '에세이', title: '나의 포기' },
    { id: '202412_jiyu',   season: 'mak', issue: '202412', issueLabel: '202412호', author: '지유', genre: '에세이', title: '조명 일기' },
    { id: '202412_sol',    season: 'mak', issue: '202412', issueLabel: '202412호', author: '솔',   genre: '리뷰',   title: '사랑을 해서, 혹은 하지 않아서' },

    { id: '202508_jaeun',  season: 'pan', issue: '202508', issueLabel: '202508호', author: '재은', genre: '수필',   title: '봉원사' },
    { id: '202508_jinhee', season: 'pan', issue: '202508', issueLabel: '202508호', author: '진희', genre: '비평',   title: '연극에 대한 사유' },
    { id: '202508_jiyu',   season: 'pan', issue: '202508', issueLabel: '202508호', author: '지유', genre: '수필',   title: '짧은 여행의 기록' },
    { id: '202508_sol',    season: 'pan', issue: '202508', issueLabel: '202508호', author: '솔',   genre: '수필',   title: '학회' },

    { id: '202509_jaeun',  season: 'pan', issue: '202509', issueLabel: '202509호', author: '재은', genre: '수필',   title: '봉은사' },
    { id: '202509_jinhee', season: 'pan', issue: '202509', issueLabel: '202509호', author: '진희', genre: '비평',   title: '빈공간 (1)' },
    { id: '202509_jiyu',   season: 'pan', issue: '202509', issueLabel: '202509호', author: '지유', genre: '수필',   title: '파리 (1)' },
    { id: '202509_sol',    season: 'pan', issue: '202509', issueLabel: '202509호', author: '솔',   genre: '수필',   title: '몽골' },

    { id: '202510_jaeun',  season: 'pan', issue: '202510', issueLabel: '202510호', author: '재은', genre: '수필',   title: '보문사' },
    { id: '202510_jinhee', season: 'pan', issue: '202510', issueLabel: '202510호', author: '진희', genre: '비평',   title: '빈공간 (2)' },
    { id: '202510_jiyu',   season: 'pan', issue: '202510', issueLabel: '202510호', author: '지유', genre: '수필',   title: '파리 (2)' },
    { id: '202510_sol',    season: 'pan', issue: '202510', issueLabel: '202510호', author: '솔',   genre: '수필',   title: '식사' },

    { id: '202511_jaeun',  season: 'pan', issue: '202511', issueLabel: '202511호', author: '재은', genre: '수필',   title: '제주의 절' },
    { id: '202511_jinhee', season: 'pan', issue: '202511', issueLabel: '202511호', author: '진희', genre: '비평',   title: '빈공간 후일담' },
    { id: '202511_jiyu',   season: 'pan', issue: '202511', issueLabel: '202511호', author: '지유', genre: '수필',   title: '베를린, 드레스덴' },
    { id: '202511_sol',    season: 'pan', issue: '202511', issueLabel: '202511호', author: '솔',   genre: '수필',   title: '추석' },

    { id: '2026_jaeun_1', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '회고' },
    { id: '2026_jaeun_2', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '칠월' },
    { id: '2026_jaeun_3', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '은중과 상연을 보고' },
    { id: '2026_jaeun_4', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '엘리오를 보고' },
    { id: '2026_jaeun_5', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '서브스턴스를 보고' },
    { id: '2026_jaeun_6', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '재은', genre: '', title: '대도시의 사랑법을 보고' },
    { id: '2026_jinhee_1', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '진희', genre: '에세이', series: '나는 내가 시한부였으면 좋겠다', part: 1, title: '나는 내가 시한부였으면 좋겠다 (1)' },
    { id: '2026_jinhee_2', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '진희', genre: '에세이', series: '나는 내가 시한부였으면 좋겠다', part: 2, title: '나는 내가 시한부였으면 좋겠다 (2)' },
    { id: '2026_jinhee_3', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '진희', genre: '에세이', series: '나는 내가 시한부였으면 좋겠다', part: 3, title: '나는 내가 시한부였으면 좋겠다 (3)' },
    { id: '2026_jinhee_4', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '진희', genre: '에세이', series: '나는 내가 시한부였으면 좋겠다', part: 4, title: '나는 내가 시한부였으면 좋겠다 (4)' },
    { id: '2026_yerim_1', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '예림', genre: '소설', series: '그늘', part: 1, title: '그늘 (1)' },
    { id: '2026_yerim_2', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '예림', genre: '소설', series: '그늘', part: 2, title: '그늘 (2)' },
    { id: '2026_yerim_3', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '예림', genre: '소설', series: '그늘', part: 3, title: '그늘 (3)' },
    { id: '2026_yerim_4', season: 'm26', issue: '2026', issueLabel: '산문집 점', author: '예림', genre: '소설', series: '그늘', part: 4, title: '그늘 (4)' }
  ]
};

// 각 글의 주소는 id에서 자동으로 만들어집니다: columns/<호수>/<id>.html
window.GONGJJA.works.forEach(function (w) {
  if (!w.url) w.url = 'columns/' + w.issue + '/' + w.id + '.html';
});
