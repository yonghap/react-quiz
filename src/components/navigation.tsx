"use client";
import React, { useState } from "react";
import Link from "next/link";
import Logo from "@/assets/images/logo.png";
import { QUIZ_LIST } from "@/constants/menu";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-row">
        <Link href="/" className="brand" aria-label="ggYu 홈">
          <img src={Logo.src} alt="ggYu" />
        </Link>
        <div className="brand-copy">
          <span className="brand-kicker">PLAY · LEARN · REPEAT</span>
          <span>오늘의 퀴즈 챌린지</span>
        </div>
        <button
          className={`menu-toggle ${isOpen ? "is-open" : ""}`}
          type="button"
          aria-label={isOpen ? "퀴즈 메뉴 닫기" : "퀴즈 메뉴 열기"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {isOpen && (
        <nav className="quiz-menu" aria-label="퀴즈 메뉴">
          <div className="menu-heading">
            <span>CHOOSE YOUR QUIZ</span>
            <strong>어떤 챌린지에 도전할까요?</strong>
          </div>
          {QUIZ_LIST.map((item, index) => (
            <Link
              key={item.name}
              href={{ pathname: "/quiz", query: { name: item.name } }}
              className="menu-link"
              onClick={() => setIsOpen(false)}
            >
              <span className="menu-number">0{index + 1}</span>
              <span>{item.title}</span>
              <span className="menu-arrow">↗</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
