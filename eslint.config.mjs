import next from "eslint-config-next";

const config = [
  { ignores: ["generated/**"] }, // Prisma 생성 코드 — lint 대상에서 제외
  ...next,
];

export default config;
