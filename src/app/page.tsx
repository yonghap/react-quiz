"use client";
import React from "react";
import Link from "next/link";
import Header from "@/components/navigation";
import { QUIZ_LIST } from "@/constants/menu";

const SUBTITLES: Record<string, string> = {
  country: "세계를 한눈에",
  hanja: "한자 실력 한 단계 업",
  capital: "국기 보고 수도 찾기",
  sense: "가볍게 즐기는 두뇌 테스트",
};
export default function Home() {
  return (
    <div className="wrap">
      <Header />
      <main className="home-content">
        <section className="home-hero">
          <span className="hero-badge" aria-hidden="true">
            ✦
          </span>
          <span className="eyebrow">READY, SET, QUIZ!</span>
          <h2>
            오늘의 작은 도전,
            <br />
            퀴즈 챌린지
          </h2>
          <p>
            아는 만큼 즐거워지는 시간.
            <br />
            관심 있는 퀴즈를 골라 바로 시작해요.
          </p>
        </section>
        <div className="section-label">
          <strong>챌린지 고르기</strong>
          <span>4가지 퀴즈</span>
        </div>
        <ul className="quiz-grid">
          {QUIZ_LIST.map((item) => (
            <li key={item.name}>
              <Link
                href={{ pathname: "/quiz", query: { name: item.name } }}
                className="quiz-card"
              >
                <img src={item.image.src} alt="" />
                <strong>{item.title}</strong>
                <small>{SUBTITLES[item.name]}</small>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
