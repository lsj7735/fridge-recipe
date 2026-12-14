"use client";

import { useEffect, useState } from "react";

const starter = ["계란", "양파", "대파"];

export default function IngredientManager() {
  const [items, setItems] = useState(starter);
  const [value, setValue] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fridge-ingredients");
      if (saved) setItems(JSON.parse(saved));
    } catch {
      setItems(starter);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("fridge-ingredients", JSON.stringify(items));
  }, [items, ready]);

  function addItem(event) {
    event.preventDefault();
    const name = value.trim();
    if (!name) return;
    if (items.some((item) => item.toLowerCase() === name.toLowerCase())) {
      alert("이미 등록된 재료입니다.");
      return;
    }
    setItems((current) => [...current, name]);
    setValue("");
  }

  return (
    <section className="manager-panel">
      <form className="add-form" onSubmit={addItem}>
        <label htmlFor="ingredient">식재료 이름</label>
        <div className="input-row"><input id="ingredient" value={value} onChange={(e) => setValue(e.target.value)} placeholder="예: 당근, 감자, 햄" /><button className="btn primary" type="submit">+ 재료 추가</button></div>
      </form>
      <div className="manager-title"><h2>등록된 재료</h2><span>{items.length}개</span></div>
      {items.length === 0 ? <div className="empty-state"><div>🧺</div><strong>등록된 재료가 없어요.</strong><p>위 입력창에서 재료를 추가해 주세요.</p></div> : <div className="ingredient-chips">{items.map((item) => <span className="ingredient-chip" key={item}>{item}<button aria-label={`${item} 삭제`} onClick={() => setItems((current) => current.filter((x) => x !== item))}>×</button></span>)}</div>}
      <button className="clear-button" onClick={() => setItems([])}>전체 비우기</button>
    </section>
  );
}
