import { FAQ_CATEGORIES } from "./_faq-data";

export type FaqSearchHit = {
  categoryId: string;
  categoryNum: string;
  categoryTitle: string;
  questionId: string;
  question: string;
  snippet: string;
};

export function searchFaq(query: string, limit = 8): FaqSearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored: { score: number; hit: FaqSearchHit }[] = [];

  for (const cat of FAQ_CATEGORIES) {
    for (const item of cat.questions) {
      const question = item.q.toLowerCase();
      const body = item.a.join(" ").toLowerCase();
      let score = 0;

      if (question.includes(q)) score += question.startsWith(q) ? 4 : 3;
      if (body.includes(q)) score += 1;
      if (score === 0) continue;

      scored.push({
        score,
        hit: {
          categoryId: cat.id,
          categoryNum: cat.num,
          categoryTitle: cat.title,
          questionId: item.id,
          question: item.q,
          snippet: item.a[0] ?? "",
        },
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.hit.question.localeCompare(b.hit.question))
    .slice(0, limit)
    .map(({ hit }) => hit);
}

export function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function navigateToFaqQuestion(questionId: string) {
  const url = `#${encodeURIComponent(questionId)}`;
  if (window.location.hash !== url) {
    window.history.pushState(null, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  requestAnimationFrame(() => {
    document.getElementById(questionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
