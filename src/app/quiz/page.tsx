"use client";
import React, { Suspense } from "react";
import { COMMON_CODE } from "@/constants/code";
import { useSearchParams } from "next/navigation";
import { useQuizStore } from "@/store/quiz";
import { isQuizName } from "@/utils/userQuizType";
import { quizRenderer } from "@/components/quiz/quizRenderer";
import { useQuizData } from "@/hooks/useQuizData";
import { useQuizProgress } from "@/hooks/useQuizProgress";
import QUIZ_TITLE from "@/constants/title";
import { guideText } from "@/constants/guideText";

function QuizContent() {
  const searchParams = useSearchParams();
  const rawQuizName = searchParams.get("name");
  const currentQuizName = isQuizName(rawQuizName) ? rawQuizName : null;
  if (!currentQuizName)
    return <p className="page-content">올바른 퀴즈 종류를 선택해 주세요.</p>;
  return <QuizSession key={currentQuizName} name={currentQuizName} />;
}
function QuizSession({
  name,
}: {
  name: "country" | "hanja" | "capital" | "sense";
}) {
  const { currentQuizData, allQuizData, isLoading, error, setCurrentQuizData } =
    useQuizData(name);
  const { quizName } = useQuizStore();
  const { quizIndex, handleClick } = useQuizProgress(
    name,
    allQuizData,
    currentQuizData,
    setCurrentQuizData,
  );
  if (error)
    return (
      <p className="page-content text-center">
        퀴즈를 불러오지 못했어요: {(error as Error).message}
      </p>
    );
  if (isLoading || !currentQuizData || !quizName)
    return <p className="page-content text-center">퀴즈를 불러오는 중...</p>;
  const progress = Math.min((quizIndex / COMMON_CODE.QUIZ_COUNT) * 100, 100);
  return (
    <main className="page-content">
      <div className="quiz-heading">
        <span className="eyebrow">QUIZ CHALLENGE</span>
        <h1>{QUIZ_TITLE[name]}</h1>
      </div>
      <section
        className="progress-card"
        aria-label={`전체 ${COMMON_CODE.QUIZ_COUNT}문제 중 ${quizIndex}번째 문제`}
      >
        <div className="progress-meta">
          <span>챌린지 진행도</span>
          <span>
            <strong>{String(quizIndex).padStart(2, "0")}</strong> /{" "}
            {String(COMMON_CODE.QUIZ_COUNT).padStart(2, "0")}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>
      <section className="question-panel">
        <p className="question-prompt">{guideText[name]}</p>
        {quizRenderer(quizName, currentQuizData, handleClick)}
      </section>
    </main>
  );
}
export default function Quiz() {
  return (
    <Suspense
      fallback={
        <p className="page-content text-center">퀴즈를 불러오는 중...</p>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
