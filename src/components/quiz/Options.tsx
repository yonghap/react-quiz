"use client";
import React from "react";
export type QuizOptionsProps<T> = { items: T[]; getLabel: (item: T) => string; onSelect: (value: string) => void };
export const Options = <T,>({ items, getLabel, onSelect }: QuizOptionsProps<T>) => <ul className="quiz-options">{items.map((item, index) => <li key={index}><button type="button" onClick={() => onSelect(getLabel(item))}><span className="option-letter">{String.fromCharCode(65 + index)}</span> {getLabel(item)}</button></li>)}</ul>;
