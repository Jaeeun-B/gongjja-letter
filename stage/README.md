# stage/ Stageshow 데모

사이트에 들어가는 움직이는 데모는 [Stageshow](https://benji.org/stageshow) 키트로 만들었습니다.

- `src/reader/`: 산문집 점 리더 데모 (목록에서 「그늘」 펼치기, 좋아요, 접기)
- `src/kit/`: Stageshow 키트에서 이 데모에 필요한 파일만 옮겨 온 것 (MIT, `src/kit/LICENSE`)
- `src/main.tsx`: 페이지의 `<div data-stageshow="reader">`에 데모를 붙입니다

```bash
cd stage && npm install && npm run build
```

빌드 결과(`assets/stage/stage.js`, `stage.css`)는 레포에 커밋되어 있어서 GitHub Pages는 별도 빌드 없이 그대로 서빙합니다.
