"use client";

export default function Error({ reset }) {
  return <main className="empty-page"><div>⚠️</div><h1>문제가 발생했어요.</h1><p>잠시 후 다시 시도해 주세요.</p><button className="btn primary" onClick={() => reset()}>다시 시도</button></main>;
}
