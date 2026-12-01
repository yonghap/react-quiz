"use client";
import React, { Suspense } from "react";
import Link from "next/link";
import { useQuizStore } from "@/store/quiz";
import type { QuizName } from "@/types/quiz";

const answerKey: Record<QuizName, string> = { country: "country_nm", hanja: "meaning", capital: "capital", sense: "answer" };
function getQuestion(name: QuizName, item: any) {
  if (name === "country") return "이 국기의 나라는 어디일까요?";
  if (name === "hanja") return item.selected.hanja;
  if (name === "capital") return `${item.selected.country}의 수도는?`;
  return item.selected.question;
}
export default function QuizResult() {
  const { quizResult, quizName } = useQuizStore();
  if (!quizResult?.length || !quizName) return <main className="page-content text-center"><div className="result-summary"><span>CHALLENGE RESULT</span><p>아직 퀴즈 결과가 없어요.</p></div><Link className="button-primary" href="/">퀴즈 고르러 가기</Link></main>;
  const key = answerKey[quizName];
  const correctLength = quizResult.filter((item: any) => item.choiceName === item.selected[key]).length;
  return <Suspense fallback={<p className="page-content text-center">결과를 불러오는 중...</p>}>
    <main className="page-content" id="quizResult">
      <div className="quiz-heading"><span className="eyebrow">CHALLENGE COMPLETE</span><h1>도전 완료!</h1></div>
      <section className="result-summary"><span>{quizResult.length}문제 중 정답</span><strong>{correctLength}<small> / {quizResult.length}</small></strong><p>{correctLength === quizResult.length ? "완벽한 결과예요. 정말 대단해요!" : "좋은 도전이었어요. 다음엔 더 잘할 수 있어요!"}</p></section>
      <div className="section-label"><strong>답안 돌아보기</strong><span>정답과 내 답</span></div>
      <ul className="result-list">{quizResult.map((item: any, index: number) => {
        const answer = item.selected[key];
        const isCorrect = item.choiceName === answer;
        return <li className={`result-item ${isCorrect ? "is-correct" : ""}`} key={index}>
          <div className="result-title"><span className="result-number">{String(index + 1).padStart(2, "0")}</span><span>{getQuestion(quizName, item)}</span></div>
          <div className="result-answer"><span>정답 </span><strong>{answer}</strong>{!isCorrect && <><br /><span>내 답 </span><del>{item.choiceName}</del></>}</div>
        </li>;
      })}</ul>
      <div className="result-actions"><Link className="button-secondary" href="/">홈으로</Link><Link className="button-primary" href={{ pathname: "/quiz", query: { name: quizName } }}>다시 도전</Link></div>
    </main>
  </Suspense>;
}
