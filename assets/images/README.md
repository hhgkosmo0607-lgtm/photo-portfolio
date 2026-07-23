# 이미지 업로드 가이드

사이트 섹션 기준으로 폴더를 나눴습니다.
아래 구조대로 이미지를 넣고, 파일명은 data/portfolio-data.js와 맞추면 바로 반영됩니다.

## 폴더 구조

- assets/images/first-page
	- 첫 장(홈) 대표 사진
	- 권장 파일명: first-page-01.jpg
- assets/images/fragments
	- 파편 섹션 썸네일
	- 권장 파일명: fragment-01.jpg ~ fragment-06.jpg
- assets/images/series
	- 연작 섹션
	- 하위 폴더: light, silence, geometry, transit, objects, texture, color, motion
	- 예시: assets/images/series/light/light-01.jpg
- assets/images/projects
	- 장편 섹션
	- 하위 폴더: quiet-cafes, blue-morning, white-rain
	- 예시: assets/images/projects/quiet-cafes/quiet-cafes-01.jpg

## 권장 해상도

- 첫 장: 가로 2200px 이상
- 파편/연작/장편 썸네일: 가로 1400px 이상
- 포맷: JPG 또는 WebP

## 적용 방법

1. 위 폴더에 이미지 파일 복사
2. data/portfolio-data.js에서 경로 확인 또는 파일명에 맞춰 수정
3. alt 문구만 간단히 정리

팁: 경로를 자주 바꾸기보다 파일명을 규칙대로 맞추면 유지보수가 가장 쉽습니다.

## 정리 안 된 사진 (inbox)

- assets/images/inbox
	- 장르 분류 전 사진을 일단 몰아넣는 폴더
	- 여기에 넣고 Claude에게 "inbox 정리해줘"라고 요청하면
	  사진을 확인해서 series/{장르} 폴더로 옮기고 파일명을 규칙에 맞춰 바꾼 뒤
	  data/portfolio-data.js도 함께 업데이트합니다.
