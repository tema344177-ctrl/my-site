export type Letter = {
  slug: string;
  title: string;
  date: string;
  to: string;
  body: string;
};

export const letters: Letter[] = [
  {
    slug: "first",
    title: "첫 번째 편지",
    date: "2026-12-02",
    to: "받는 사람 이름",
    body: `안녕, 잘 지내?

여기는 내가 만든 작은 소울 소사이어티야.

첫 번째 편지를 이렇게 보내.`,
  },
];