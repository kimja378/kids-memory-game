/* 우리 아이 어휘 탐험대 — 학습 데이터
 *
 * 사진을 넣는 방법
 *   1) 사진을 word-game/photos/ 폴더에 아래 photo 이름 그대로 넣어요. (예: photos/bus.jpg)
 *   2) 게임의 '부모님 설정 → 터치 영역 만들기'에서 사진 위에 손가락으로 네모를 그려 부분 위치를 정해요.
 *      그 기기에 바로 저장되고, '코드 복사'로 나온 값을 아래 shape / zoom 자리에 붙여 넣으면 모든 기기에 적용돼요.
 *   3) 사진 출처는 word-game/photos/CREDITS.md 에 적어요.
 *
 * 좌표는 모두 사진 크기에 대한 비율(0~1)이라 화면 크기와 상관없이 맞아요.
 *   shape: {t:'rect', x, y, w, h} 또는 {t:'ellipse', cx, cy, rx, ry}
 *   zoom : {x, y, w, h}  (비워 두면 shape 주변을 자동으로 크게 보여줘요)
 * shape가 null인 부분은 '터치 영역 준비 중'으로 표시돼요. 사진이 없으면 '사진 필요'로 표시되고, 다른 그림으로 대신하지 않아요.
 *
 * 새 사물을 추가하려면 items 배열에 같은 모양으로 하나 더 넣으면 돼요.
 */
window.WORD_DATA = {
  categories: [
    {id:'vehicle', icon:'🚌', name:'탈것 탐험'},
    {id:'tool',    icon:'🪥', name:'생활도구 탐험'},
    {id:'home',    icon:'🏠', name:'집 안 물건 탐험'},
    {id:'around',  icon:'🎒', name:'주변 물건 탐험'}
  ],
  items: [
    { id:'bus', cat:'vehicle', name:'버스', photo:'photos/bus.jpg',
      intro:'이건 버스야. 많은 사람이 함께 타요.',
      parts: [
        { id:'wheel', name:'바퀴', shape:{t:'multi', shapes:[{t:'ellipse', cx:.415, cy:.68, rx:.062, ry:.085}, {t:'ellipse', cx:.165, cy:.66, rx:.045, ry:.065}]}, zoom:{x:.3, y:.52, w:.26, h:.3},
          findQ:'버스의 바퀴는 어디 있을까요?',
          feature:'바퀴는 동그래요. 데굴데굴 굴러가요.',
          sentence:'버스 바퀴가 굴러가요.' },
        { id:'door', name:'문', shape:{t:'rect', x:.465, y:.37, w:.11, h:.36}, zoom:null,
          findQ:'버스의 문은 어디 있을까요?',
          feature:'문이 열리고 닫혀요. 문으로 타고 내려요.',
          sentence:'버스 문이 열려요.' }
      ],
      others: [ {id:'window', name:'창문', shape:{t:'rect', x:.1, y:.4, w:.35, h:.17}} ],
      quizB: { q:'버스의 바퀴는 어떻게 움직일까요?', ok:'굴러가요', wrong:['날아가요','녹아요'],
               yes:'맞아요! 버스 바퀴가 데굴데굴 굴러가요.' },
      quizC: { q:'버스는 무엇을 할 때 타요?', ok:'멀리 갈 때 타요', wrong:['잠을 잘 때 써요','옷을 빨 때 써요'],
               yes:'맞아요! 버스를 타고 멀리 가요.' }
    },
    { id:'helicopter', cat:'vehicle', name:'헬리콥터', photo:'photos/helicopter.jpg',
      intro:'이건 헬리콥터야. 하늘을 날아요.',
      parts: [
        { id:'rotor', name:'날개', shape:{t:'rect', x:.06, y:.33, w:.91, h:.12}, zoom:{x:.2, y:.22, w:.65, h:.3},
          findQ:'헬리콥터의 날개는 어디 있을까요?',
          feature:'날개가 빙글빙글 돌아가요. 그래서 하늘로 올라가요.',
          sentence:'헬리콥터의 날개가 돌아가요.' },
        { id:'tail', name:'꼬리', shape:{t:'rect', x:.02, y:.45, w:.33, h:.19}, zoom:{x:0, y:.32, w:.42, h:.36},
          findQ:'헬리콥터의 꼬리는 어디 있을까요?',
          feature:'꼬리는 길쭉해요. 꼬리 끝에도 작은 날개가 있어요.',
          sentence:'헬리콥터 꼬리에 작은 날개가 있어요.' }
      ],
      others: [ {id:'window', name:'창문', shape:{t:'rect', x:.41, y:.54, w:.28, h:.07}}, {id:'wheel', name:'바퀴', shape:{t:'rect', x:.38, y:.66, w:.4, h:.08}} ],
      quizB: { q:'헬리콥터의 날개는 어떻게 움직일까요?', ok:'돌아가요', wrong:['녹아요','굴러가요'],
               yes:'맞아요! 헬리콥터의 날개가 빙글빙글 돌아가요.' },
      quizC: { q:'헬리콥터는 무엇을 할까요?', ok:'하늘을 날아요', wrong:['물속을 헤엄쳐요','옷을 빨아요'],
               yes:'맞아요! 헬리콥터는 날개를 돌려서 하늘을 날아요.' }
    },
    { id:'elevator', cat:'around', name:'엘리베이터', photo:'photos/elevator.jpg',
      intro:'이건 엘리베이터야. 위층과 아래층으로 데려다줘요.',
      parts: [
        { id:'button', name:'버튼', shape:{t:'rect', x:.73, y:.43, w:.13, h:.27}, zoom:null,
          findQ:'엘리베이터 버튼은 어디 있을까요?',
          feature:'버튼을 꾹 누르면 불이 켜져요.',
          sentence:'엘리베이터 버튼을 눌러요.' },
        { id:'door', name:'문', shape:{t:'rect', x:.31, y:.27, w:.36, h:.67}, zoom:null,
          findQ:'엘리베이터 문은 어디 있을까요?',
          feature:'문이 스르르 열리고 닫혀요.',
          sentence:'엘리베이터 문이 열려요.' }
      ],
      others: [],
      quizB: { q:'엘리베이터 문은 어떻게 움직일까요?', ok:'열리고 닫혀요', wrong:['굴러가요','빙글빙글 돌아가요'],
               yes:'맞아요! 엘리베이터 문이 스르르 열리고 닫혀요.' },
      quizC: { q:'엘리베이터는 무엇을 할 때 타요?', ok:'위층 아래층에 갈 때 타요', wrong:['하늘을 날 때 타요','머리를 말릴 때 써요'],
               yes:'맞아요! 엘리베이터를 타고 위층 아래층에 가요.' }
    },
    { id:'hairdryer', cat:'tool', name:'드라이기', photo:'photos/hairdryer.jpg',
      intro:'이건 드라이기야. 젖은 머리를 말려요. 뜨거우니까 어른이랑 같이 써요.',
      parts: [
        { id:'handle', name:'손잡이', shape:{t:'rect', x:.6, y:.46, w:.16, h:.46}, zoom:null,
          findQ:'드라이기의 손잡이는 어디 있을까요?',
          feature:'손잡이를 손으로 꼭 잡아요.',
          sentence:'손으로 드라이기 손잡이를 잡아요.' },
        { id:'nozzle', name:'바람 나오는 곳', shape:{t:'rect', x:.05, y:.14, w:.16, h:.26}, zoom:null,
          findQ:'드라이기에서 바람 나오는 곳은 어디 있을까요?',
          feature:'여기서 따뜻한 바람이 슝 나와요.',
          sentence:'드라이기에서 바람이 나와요.' }
      ],
      others: [ {id:'cord', name:'전선', shape:{t:'rect', x:.62, y:.88, w:.1, h:.1}}, {id:'intake', name:'바람 들어가는 곳', shape:{t:'ellipse', cx:.79, cy:.33, rx:.09, ry:.1}} ],
      quizB: { q:'드라이기에서 무엇이 나올까요?', ok:'따뜻한 바람', wrong:['물','모래'],
               yes:'맞아요! 드라이기에서 따뜻한 바람이 나와요.' },
      quizC: { q:'드라이기는 무엇을 할 때 사용할까요?', ok:'머리를 말려요', wrong:['옷을 빨아요','하늘을 날아요'],
               yes:'맞아요! 드라이기로 젖은 머리를 말려요.' }
    },
    { id:'washer', cat:'home', name:'세탁기', photo:'photos/washer.jpg',
      intro:'이건 세탁기야. 옷을 깨끗하게 빨아요.',
      parts: [
        { id:'door', name:'문', shape:{t:'ellipse', cx:.5, cy:.43, rx:.19, ry:.29}, zoom:{x:.25, y:.08, w:.5, h:.7},
          findQ:'세탁기 문은 어디 있을까요?',
          feature:'문은 동그래요. 문을 열고 옷을 넣어요.',
          sentence:'세탁기 문을 열고 옷을 넣어요.' },
        { id:'button', name:'버튼', shape:{t:'rect', x:.43, y:.02, w:.28, h:.11}, zoom:{x:.38, y:0, w:.36, h:.2},
          findQ:'세탁기 버튼은 어디 있을까요?',
          feature:'버튼을 누르면 세탁기가 움직여요.',
          sentence:'세탁기 버튼을 눌러요.' }
      ],
      others: [ {id:'drawer', name:'세제 넣는 곳', shape:{t:'rect', x:.26, y:.05, w:.12, h:.07}} ],
      quizB: { q:'세탁기 안에서 옷은 어떻게 움직일까요?', ok:'빙글빙글 돌아가요', wrong:['하늘로 날아가요','녹아요'],
               yes:'맞아요! 세탁기 안에서 옷이 빙글빙글 돌아가요.' },
      quizC: { q:'세탁기는 무엇을 할 때 사용할까요?', ok:'옷을 빨아요', wrong:['머리를 말려요','멀리 갈 때 타요'],
               yes:'맞아요! 세탁기로 옷을 깨끗하게 빨아요.' }
    },
    { id:'firetruck', cat:'vehicle', name:'소방차', photo:'photos/firetruck.jpg',
      intro:'이건 소방차야. 불을 끄러 빨리 달려가요.',
      parts: [
        { id:'ladder', name:'사다리', shape:null, zoom:null,
          findQ:'소방차의 사다리는 어디 있을까요?',
          feature:'사다리가 길게 쭉 늘어나요. 높은 곳까지 올라가요.',
          sentence:'소방차 사다리가 높이 올라가요.' },
        { id:'wheel', name:'바퀴', shape:null, zoom:null,
          findQ:'소방차의 바퀴는 어디 있을까요?',
          feature:'바퀴가 크고 튼튼해요. 데굴데굴 굴러가요.',
          sentence:'소방차 바퀴가 굴러가요.' },
        { id:'light', name:'경광등', shape:null, zoom:null,
          findQ:'소방차의 경광등은 어디 있을까요?',
          feature:'경광등이 번쩍번쩍 빛나요. 길을 비켜 달라고 알려 줘요.',
          sentence:'소방차 경광등이 번쩍번쩍 빛나요.' }
      ],
      others: [ {id:'door', name:'문', shape:null}, {id:'window', name:'창문', shape:null} ],
      quizB: { q:'소방차 사다리는 어떻게 움직일까요?', ok:'길게 늘어나요', wrong:['녹아요','하늘로 날아가요'],
               yes:'맞아요! 소방차 사다리가 길게 쭉 늘어나요.' },
      quizC: { q:'소방차는 무엇을 할까요?', ok:'불을 꺼요', wrong:['옷을 빨아요','머리를 말려요'],
               yes:'맞아요! 소방차는 불을 끄러 달려가요.' }
    },
    { id:'vacuum', cat:'tool', name:'청소기', photo:'photos/vacuum.jpg',
      intro:'이건 청소기야. 바닥의 먼지를 쏙 빨아들여요.',
      parts: [
        { id:'handle', name:'손잡이', shape:null, zoom:null,
          findQ:'청소기의 손잡이는 어디 있을까요?',
          feature:'손잡이를 손으로 잡고 앞뒤로 밀어요.',
          sentence:'손으로 청소기 손잡이를 잡아요.' },
        { id:'dustbin', name:'먼지통', shape:null, zoom:null,
          findQ:'청소기의 먼지통은 어디 있을까요?',
          feature:'빨아들인 먼지가 먼지통에 모여요.',
          sentence:'청소기 먼지통에 먼지가 모여요.' },
        { id:'head', name:'바닥 솔', shape:null, zoom:null,
          findQ:'청소기의 바닥 솔은 어디 있을까요?',
          feature:'바닥 솔을 바닥에 대고 밀면 먼지를 빨아들여요.',
          sentence:'청소기가 바닥 먼지를 빨아들여요.' }
      ],
      others: [ {id:'button', name:'버튼', shape:null} ],
      quizB: { q:'청소기는 먼지를 어떻게 할까요?', ok:'쏙 빨아들여요', wrong:['녹여요','하늘로 날려요'],
               yes:'맞아요! 청소기는 먼지를 쏙 빨아들여요.' },
      quizC: { q:'청소기는 무엇을 할 때 사용할까요?', ok:'바닥을 청소해요', wrong:['머리를 말려요','음식을 데워요'],
               yes:'맞아요! 청소기로 바닥을 깨끗하게 청소해요.' }
    },
    { id:'umbrella', cat:'tool', name:'우산', photo:'photos/umbrella.jpg',
      intro:'이건 우산이야. 비 오는 날 써요.',
      parts: [
        { id:'handle', name:'손잡이', shape:null, zoom:null,
          findQ:'우산의 손잡이는 어디 있을까요?',
          feature:'손잡이를 손으로 꼭 잡아요.',
          sentence:'손으로 우산 손잡이를 잡아요.' },
        { id:'canopy', name:'우산 천', shape:null, zoom:null,
          findQ:'우산 천은 어디 있을까요?',
          feature:'우산 천이 지붕처럼 비를 막아 줘요.',
          sentence:'우산 천이 비를 막아 줘요.' },
        { id:'ribs', name:'우산살', shape:null, zoom:null,
          findQ:'우산살은 어디 있을까요?',
          feature:'우산살이 쫙 펴져서 우산을 펼쳐 줘요.',
          sentence:'우산살이 우산을 펼쳐 줘요.' }
      ],
      others: [  ],
      quizB: { q:'우산을 펴면 어떻게 될까요?', ok:'쫙 펼쳐져요', wrong:['데굴데굴 굴러가요','녹아요'],
               yes:'맞아요! 우산을 펴면 쫙 펼쳐져요.' },
      quizC: { q:'우산은 무엇을 할 때 사용할까요?', ok:'비를 막아요', wrong:['머리를 말려요','불을 꺼요'],
               yes:'맞아요! 비 오는 날 우산으로 비를 막아요.' }
    },
    { id:'fan', cat:'home', name:'선풍기', photo:'photos/fan.jpg',
      intro:'이건 선풍기야. 시원한 바람을 만들어요.',
      parts: [
        { id:'blade', name:'날개', shape:null, zoom:null,
          findQ:'선풍기의 날개는 어디 있을까요?',
          feature:'날개가 빙글빙글 돌아가요. 그래서 바람이 나와요.',
          sentence:'선풍기 날개가 돌아가요.' },
        { id:'guard', name:'망', shape:null, zoom:null,
          findQ:'선풍기의 망은 어디 있을까요?',
          feature:'망이 날개를 감싸서 손을 다치지 않게 지켜 줘요.',
          sentence:'선풍기 망이 날개를 지켜 줘요.' },
        { id:'button', name:'버튼', shape:null, zoom:null,
          findQ:'선풍기의 버튼은 어디 있을까요?',
          feature:'버튼을 누르면 선풍기가 켜지고 꺼져요.',
          sentence:'선풍기 버튼을 눌러요.' }
      ],
      others: [ {id:'stand', name:'받침대', shape:null} ],
      quizB: { q:'선풍기 날개는 어떻게 움직일까요?', ok:'빙글빙글 돌아가요', wrong:['데굴데굴 굴러가요','녹아요'],
               yes:'맞아요! 선풍기 날개가 빙글빙글 돌아가요.' },
      quizC: { q:'선풍기는 무엇을 할 때 사용할까요?', ok:'더울 때 바람을 쐬요', wrong:['옷을 빨아요','불을 꺼요'],
               yes:'맞아요! 더울 때 선풍기 바람을 쐬요.' }
    },
    { id:'microwave', cat:'home', name:'전자레인지', photo:'photos/microwave.jpg',
      intro:'이건 전자레인지야. 음식을 따뜻하게 데워요. 뜨거우니까 어른이랑 같이 써요.',
      parts: [
        { id:'door', name:'문', shape:null, zoom:null,
          findQ:'전자레인지 문은 어디 있을까요?',
          feature:'문을 열고 음식을 넣어요.',
          sentence:'전자레인지 문을 열어요.' },
        { id:'button', name:'버튼', shape:null, zoom:null,
          findQ:'전자레인지 버튼은 어디 있을까요?',
          feature:'버튼을 누르면 윙 소리를 내며 음식을 데워요.',
          sentence:'전자레인지 버튼을 눌러요.' },
        { id:'plate', name:'접시', shape:null, zoom:null,
          findQ:'전자레인지 안의 접시는 어디 있을까요?',
          feature:'안에 있는 접시가 빙글빙글 돌아가요.',
          sentence:'전자레인지 접시가 돌아가요.' }
      ],
      others: [ {id:'handle', name:'손잡이', shape:null} ],
      quizB: { q:'전자레인지 안의 접시는 어떻게 움직일까요?', ok:'빙글빙글 돌아가요', wrong:['하늘로 날아가요','녹아요'],
               yes:'맞아요! 전자레인지 접시가 빙글빙글 돌아가요.' },
      quizC: { q:'전자레인지는 무엇을 할 때 사용할까요?', ok:'음식을 데워요', wrong:['옷을 빨아요','머리를 말려요'],
               yes:'맞아요! 전자레인지로 음식을 따뜻하게 데워요.' }
    },
    { id:'bicycle', cat:'around', name:'자전거', photo:'photos/bicycle.jpg',
      intro:'이건 자전거야. 발로 페달을 밟아서 달려요.',
      parts: [
        { id:'wheel', name:'바퀴', shape:null, zoom:null,
          findQ:'자전거의 바퀴는 어디 있을까요?',
          feature:'바퀴가 두 개 있어요. 데굴데굴 굴러가요.',
          sentence:'자전거 바퀴가 굴러가요.' },
        { id:'pedal', name:'페달', shape:null, zoom:null,
          findQ:'자전거의 페달은 어디 있을까요?',
          feature:'발로 페달을 꾹꾹 밟으면 바퀴가 돌아가요.',
          sentence:'발로 자전거 페달을 밟아요.' },
        { id:'handlebar', name:'핸들', shape:null, zoom:null,
          findQ:'자전거의 핸들은 어디 있을까요?',
          feature:'손으로 핸들을 잡고 가고 싶은 쪽으로 돌려요.',
          sentence:'손으로 자전거 핸들을 잡아요.' },
        { id:'saddle', name:'안장', shape:null, zoom:null,
          findQ:'자전거의 안장은 어디 있을까요?',
          feature:'안장에 엉덩이를 대고 앉아요.',
          sentence:'자전거 안장에 앉아요.' }
      ],
      others: [ {id:'chain', name:'체인', shape:null} ],
      quizB: { q:'자전거 바퀴는 몇 개일까요?', ok:'두 개', wrong:['네 개','한 개'],
               yes:'맞아요! 자전거 바퀴는 두 개예요. 하나, 둘!' },
      quizC: { q:'자전거는 무엇을 할 때 타요?', ok:'길을 달릴 때 타요', wrong:['하늘을 날 때 타요','옷을 빨 때 써요'],
               yes:'맞아요! 자전거를 타고 길을 달려요.' }
    },
    { id:'trafficlight', cat:'around', name:'신호등', photo:'photos/trafficlight.jpg',
      intro:'이건 신호등이야. 길을 건널 때 봐요.',
      parts: [
        { id:'red', name:'빨간불', shape:null, zoom:null,
          findQ:'신호등의 빨간불은 어디 있을까요?',
          feature:'빨간불이 켜지면 멈춰서 기다려요.',
          sentence:'빨간불에는 멈춰요.' },
        { id:'green', name:'초록불', shape:null, zoom:null,
          findQ:'신호등의 초록불은 어디 있을까요?',
          feature:'초록불이 켜지면 손을 들고 건너요.',
          sentence:'초록불에 길을 건너요.' }
      ],
      others: [  ],
      quizB: { q:'빨간불이 켜지면 어떻게 할까요?', ok:'멈춰요', wrong:['뛰어가요','건너요'],
               yes:'맞아요! 빨간불이 켜지면 멈춰서 기다려요.' },
      quizC: { q:'신호등은 언제 볼까요?', ok:'길을 건널 때', wrong:['밥 먹을 때','잠잘 때'],
               yes:'맞아요! 길을 건널 때 신호등을 봐요.' }
    }
  ],
  /* 틀린 보기를 눌렀을 때 부드럽게 알려주는 말 */
  wordInfo: {
    '날아가요':'날아가는 건 새나 비행기야.', '녹아요':'녹는 건 얼음이나 아이스크림이야.', '굴러가요':'굴러가는 건 공이나 바퀴야.',
    '빙글빙글 돌아가요':'빙글빙글 도는 건 팽이 같은 거야.', '하늘로 날아가요':'하늘로 날아가는 건 새나 비행기야.',
    '잠을 잘 때 써요':'잠은 침대에서 자.', '옷을 빨 때 써요':'옷은 세탁기로 빨아.', '옷을 빨아요':'옷은 세탁기로 빨아.',
    '물속을 헤엄쳐요':'물속에서 헤엄치는 건 물고기야.', '하늘을 날 때 타요':'하늘을 날 때는 비행기나 헬리콥터를 타.',
    '머리를 말릴 때 써요':'머리는 드라이기로 말려.', '머리를 말려요':'머리는 드라이기로 말려.', '하늘을 날아요':'하늘을 나는 건 새나 헬리콥터야.',
    '멀리 갈 때 타요':'멀리 갈 때는 버스나 기차를 타.', '물':'물은 수도꼭지에서 나와.', '모래':'모래는 놀이터 모래밭에 있어.',
    '네 개':'바퀴가 네 개인 건 자동차야.', '한 개':'바퀴가 한 개인 건 외발자전거야.', '불을 꺼요':'불은 소방차가 꺼.',
    '음식을 데워요':'음식은 전자레인지로 데워.', '녹여요':'얼음은 따뜻하면 녹아.', '하늘로 날려요':'하늘로 날리는 건 연이나 풍선이야.',
    '데굴데굴 굴러가요':'데굴데굴 굴러가는 건 공이야.', '뛰어가요':'빨간불에 뛰어가면 위험해.', '건너요':'빨간불에는 건너면 안 돼. 초록불을 기다려요.',
    '밥 먹을 때':'밥은 식탁에서 먹어.', '잠잘 때':'잠은 침대에서 자.'
  }
};
