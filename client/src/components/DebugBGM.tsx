// 임시 디버깅용 컴포넌트
export function DebugBGM() {
  return (
    <div 
      className="fixed top-0 left-0 z-[10000] bg-red-500 text-white p-4 text-lg font-bold"
      style={{ position: 'fixed', top: '0px', left: '0px', zIndex: 10000 }}
    >
      🎵 BGM 디버그 테스트 - 이 글자가 보이나요?
    </div>
  );
}