"use client";
import React from "react";
import { Options } from "@/components/quiz/Options";
import { QuizName, QuizResult, QuizData, QuizItem, CountryQuizItem, HanjaQuizItem, CapitalQuizItem, SenseQuizItem } from "@/types/quiz";
export const quizRenderer = (type: QuizName, quizData: QuizResult, handleClick: (choice: string) => void) => {
  const { selected, shuffled } = quizData as QuizData<QuizItem>;
  const getLabel = { country: (i: CountryQuizItem) => i.country_nm, hanja: (i: HanjaQuizItem) => i.meaning, capital: (i: CapitalQuizItem) => i.capital, sense: (i: string) => i }[type] as (item: QuizItem | string) => string;
  const question = {
    country: <div className="quiz-image" role="img" aria-label="나라 국기" style={{ backgroundImage: `url(${(selected as CountryQuizItem).download_url})` }} />,
    hanja: <div className="quiz-symbol">{(selected as HanjaQuizItem).hanja}</div>,
    capital: <><div className="quiz-image" role="img" aria-label={`${(selected as CapitalQuizItem).country} 국기`} style={{ backgroundImage: `url(${(selected as CapitalQuizItem).flag})` }} /><h2 className="quiz-country">{(selected as CapitalQuizItem).country}</h2></>,
    sense: <div className="question-prompt">{(selected as SenseQuizItem).question}</div>,
  }[type];
  const options = type === "sense" ? (selected as SenseQuizItem).options : shuffled || [];
  return <>{question}<Options items={options} getLabel={getLabel} onSelect={handleClick} /></>;
};
