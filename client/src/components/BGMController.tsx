import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWebAudioBGM } from "@/hooks/useWebAudioBGM";
import { useState, useEffect } from "react";

interface BGMControllerProps {
  audioSrc?: string;
  className?: string;
}

export function BGMController({ className = "" }: BGMControllerProps) {
  const { isPlaying, volume, isSupported, toggle, changeVolume } = useWebAudioBGM({
    volume: 0.2,
    autoPlay: false
  });

  const [showControls, setShowControls] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  // 사용자 상호작용 감지
  useEffect(() => {
    const handleUserInteraction = () => {
      if (!userInteracted) {
        setUserInteracted(true);
      }
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, [userInteracted]);

  const handleToggle = () => {
    if (userInteracted) {
      toggle();
    }
  };

  const handleVolumeChange = (value: number[]) => {
    changeVolume(value[0]);
  };

  // 디버깅을 위한 로그
  console.log('BGM Controller 렌더링:', { isSupported, isPlaying, volume });

  if (!isSupported) {
    return (
      <div className="fixed top-4 right-4 z-50 bg-red-100 p-2 rounded text-xs text-red-800">
        브라우저가 오디오를 지원하지 않습니다
      </div>
    );
  }

  return (
    <div className={`fixed top-4 right-4 z-[9999] ${className}`}>
      <div className="flex items-center gap-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-full p-3 shadow-2xl border-2 border-amber-300 dark:border-amber-600">
        {/* 재생/일시정지 버튼 */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggle}
          className="rounded-full w-10 h-10 p-0 hover:bg-amber-100 dark:hover:bg-amber-800/30 bg-amber-50"
          title={isPlaying ? "BGM 일시정지" : "BGM 재생"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-amber-800 dark:text-amber-300" />
          ) : (
            <Play className="w-5 h-5 text-amber-800 dark:text-amber-300" />
          )}
        </Button>

        {/* 볼륨 컨트롤 */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowControls(!showControls)}
            className="rounded-full w-10 h-10 p-0 hover:bg-amber-100 dark:hover:bg-amber-800/30 bg-amber-50"
            title="볼륨 조절"
          >
            {volume > 0 ? (
              <Volume2 className="w-5 h-5 text-amber-800 dark:text-amber-300" />
            ) : (
              <VolumeX className="w-5 h-5 text-amber-800 dark:text-amber-300" />
            )}
          </Button>

          {showControls && (
            <div className="w-16 mx-2">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => changeVolume(parseFloat(e.target.value))}
                className="w-full h-1 bg-amber-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${volume * 100}%, #fde68a ${volume * 100}%, #fde68a 100%)`
                }}
              />
            </div>
          )}
        </div>
      </div>

      {!userInteracted && (
        <div className="absolute top-16 right-0 bg-yellow-100 p-2 rounded-lg shadow-lg text-xs text-yellow-800 whitespace-nowrap animate-pulse">
          🎵 클릭하여 BGM 활성화
        </div>
      )}
    </div>
  );
}