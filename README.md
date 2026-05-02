# Jcab Powering Active ETF

빅테크를 넘어서는 견고함의 가치. 전통 우량주 중심 액티브 ETF 홍보 웹사이트.

## 배포 방법 (Vercel)

### 방법 1: Vercel CLI (가장 빠름)
```bash
npm i -g vercel
cd jcab-etf
vercel
```
프롬프트에 따라 진행하면 바로 배포됩니다.

### 방법 2: GitHub 연동
1. 이 폴더를 GitHub 레포지토리에 push
2. [vercel.com](https://vercel.com)에서 "Import Project"
3. GitHub 레포 선택 → Deploy 클릭
4. 자동 빌드 & 배포 완료

## 로컬 개발
```bash
npm install
npm run dev
```
http://localhost:3000 에서 확인

## 기술 스택
- Next.js 14 (Pages Router)
- React 18
- Canvas API (차트)
- Google Fonts (Libre Baskerville + Source Sans 3)
