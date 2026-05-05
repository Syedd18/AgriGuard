import { useState, useEffect } from 'react';
import { Circle, ZoomIn, Eye, Video, Crosshair } from 'lucide-react';

export default function CameraFeed() {
  const [isRecording, setIsRecording] = useState(false);
  const [gpsPos, setGpsPos] = useState({ lat: 31.1471, lon: 75.3412 });
  const [battery, setBattery] = useState(88);
  const [missionTime, setMissionTime] = useState(0);
  const [altitude, setAltitude] = useState(40);
  const [speed, setSpeed] = useState(12);
  const [fps, setFps] = useState(30);
  const [detected, setDetected] = useState(false);
  const [objectBox, setObjectBox] = useState({ x: 0, y: 0 });
  const [zoomLevel, setZoomLevel] = useState(1);
  const [visionMode, setVisionMode] = useState('OPTICAL');
  const [videoQuality, setVideoQuality] = useState('1080p');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMissionTime((t) => t + 1);
      setBattery((b) => Math.max(0, b - 0.1));
      setGpsPos({
        lat: 31.1471 + Math.sin(Date.now() / 15000) * 0.005,
        lon: 75.3412 + Math.cos(Date.now() / 15000) * 0.005,
      });
      setAltitude(38 + Math.sin(Date.now() / 8000) * 5);
      setSpeed(10 + Math.sin(Date.now() / 6000) * 4);
      setFps(Math.floor(28 + Math.random() * 4));
      setDetected(Math.random() > 0.7);
      if (detected) {
        setObjectBox({
          x: Math.sin(Date.now() / 2000) * 40,
          y: Math.cos(Date.now() / 2500) * 30,
        });
      }
    }, 100);
    return () => clearInterval(interval);
  }, [detected]);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-6rem)] bg-gray-950 rounded-xl overflow-hidden">
      {/* Animated Background - Simulated aerial farm view with motion */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            repeating-linear-gradient(
              calc(170deg + ${(Date.now() % 100000) / 100000 * 5}deg),
              #2d5a1e 0px,
              #2d5a1e 3px,
              #3a7028 3px,
              #3a7028 8px,
              #2d5a1e 8px,
              #2d5a1e 11px,
              #4a8a38 11px,
              #4a8a38 14px
            )
          `,
          filter: `brightness(${0.82 + Math.sin(Date.now() / 5000) * 0.05})`,
          transform: `translate(${Math.sin(Date.now() / 20000) * 20}px, ${Math.cos(Date.now() / 25000) * 15}px)`,
          transition: 'all 0.1s linear',
        }}
      />

      {/* Scan lines effect */}
      <div
        className="absolute inset-0 z-5 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 2px)',
          animation: 'scanlines 8s linear infinite',
        }}
      />

      {/* HUD Overlay */}
      <div className="absolute inset-0 z-10">
        {/* Top-left: Drone Info — Live */}
        <div className="absolute top-4 left-4 bg-black/80 rounded-lg p-4 text-green-400 font-mono text-sm space-y-1 border border-green-600/30">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-white font-bold">UAV-2 LIVE</span>
          </div>
          <p>GPS: {gpsPos.lat.toFixed(4)}, {gpsPos.lon.toFixed(4)}</p>
          <p>BAT: {Math.max(0, battery.toFixed(1))}%</p>
          <p>SIG: {Math.random() > 0.1 ? 'STRONG' : 'WEAK'}</p>
        </div>

        {/* Top-center: Compass */}
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 text-white/80 font-mono text-sm flex items-end gap-6"
          style={{
            transform: `translateX(-50%) rotate(${(Date.now() / 100) % 360}deg)`,
            transformOrigin: 'center',
            transition: 'transform 0.05s linear',
          }}
        >
          <span className="opacity-50">W</span>
          <span className="opacity-50">NW</span>
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-base">N</span>
            <div className="w-px h-3 bg-white/60" />
          </div>
          <span className="opacity-50">NE</span>
          <span className="opacity-50">E</span>
        </div>

        {/* Top-right: Mission Info — Live */}
        <div className="absolute top-4 right-4 text-right font-mono text-sm text-white/90 space-y-1 border border-green-600/30 bg-black/80 rounded-lg p-3">
          <p>MISSION: PATROL</p>
          <p>TIME: {formatTime(missionTime)}</p>
          <p>DIST: {(missionTime * speed / 100).toFixed(2)}km</p>
        </div>

        {/* Left: Altitude Scale — Live */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-start gap-1 font-mono text-xs text-white/50">
          <span>50</span>
          <span className="my-2">45</span>
          <div className="flex items-center gap-2">
            <span className="text-green-400 font-bold text-sm">{altitude.toFixed(0)}</span>
            <div className="w-8 h-0.5 bg-green-400" style={{ transform: `scaleY(${altitude / 50})` }} />
            <span className="text-green-400 text-xs">ALT (m)</span>
          </div>
          <span className="my-2">35</span>
          <span>30</span>
        </div>

        {/* Right: Speed Scale — Live */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1 font-mono text-xs text-white/50">
          <span>13</span>
          <span className="my-3" />
          <div className="flex items-center gap-2">
            <span className="text-white/50 text-xs">SPD (m/s)</span>
            <div className="w-8 h-0.5 bg-green-400" style={{ transform: `scaleX(${speed / 13})` }} />
            <span className="bg-green-600 text-white font-bold text-sm px-2 py-0.5 rounded">{speed.toFixed(0)}</span>
          </div>
          <span className="my-3" />
          <span>10</span>
        </div>

        {/* Center: Object Detection Box — Animated */}
        {detected && (
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 transition-transform"
            style={{
              transform: `translate(calc(-50% + ${objectBox.x}px), ${objectBox.y}px)`,
            }}
          >
            <div className="relative">
              <div className="w-40 h-40 border-2 border-orange-400 rounded-sm animate-pulse">
                <div className="absolute -top-7 left-0 bg-orange-400 text-black text-xs font-bold px-2 py-1 rounded-t">
                  Object Detected
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Crosshair size={40} className="text-white/50 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Center: Controls */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              isRecording ? 'bg-red-600 animate-pulse shadow-lg shadow-red-600/50' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            <Circle size={isRecording ? 16 : 20} className="text-white" fill="white" />
          </button>
          
          {/* Zoom Button - Cycles through zoom levels */}
          <button 
            onClick={() => setZoomLevel(zoomLevel === 8 ? 1 : zoomLevel * 2)}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-colors"
            title="Click to zoom"
          >
            <div className="flex flex-col items-center justify-center text-white">
              <ZoomIn size={14} />
              <span className="text-[11px] font-bold">{zoomLevel}x</span>
            </div>
          </button>
          
          {/* Vision Mode Selector - Cycles through modes */}
          <button 
            onClick={() => {
              const modes = ['OPTICAL', 'THERMAL', 'NIGHT', 'INFRARED'];
              const nextIndex = (modes.indexOf(visionMode) + 1) % modes.length;
              setVisionMode(modes[nextIndex]);
            }}
            className={`flex items-center gap-2 rounded-full px-4 py-2 transition-all ${
              visionMode === 'OPTICAL' ? 'bg-blue-500/40 border border-blue-400/50' :
              visionMode === 'THERMAL' ? 'bg-orange-500/40 border border-orange-400/50' :
              visionMode === 'NIGHT' ? 'bg-purple-500/40 border border-purple-400/50' :
              'bg-red-500/40 border border-red-400/50'
            } hover:brightness-110 active:brightness-125 cursor-pointer`}
            title="Click to change vision mode"
          >
            <Eye size={16} className="text-white" />
            <span className="text-white text-sm font-medium">{visionMode}</span>
          </button>
          
          {/* Quality Button - Cycles through quality modes */}
          <button 
            onClick={() => {
              const qualities = ['720p', '1080p', '2K', '4K'];
              const nextIndex = (qualities.indexOf(videoQuality) + 1) % qualities.length;
              setVideoQuality(qualities[nextIndex]);
            }}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 active:bg-white/40 transition-colors"
            title="Click to change quality"
          >
            <div className="flex flex-col items-center justify-center text-white">
              <Video size={14} />
              <span className="text-[9px] font-bold">{videoQuality === '720p' ? '720' : videoQuality === '1080p' ? '1K' : videoQuality === '2K' ? '2K' : '4K'}</span>
            </div>
          </button>
        </div>

        {/* Bottom status bar — Live */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-8 font-mono text-xs text-white/70 bg-black/60 rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${Math.random() > 0.05 ? 'bg-green-400' : 'bg-red-500'} animate-pulse`} />
            <span>LINK {Math.random() > 0.05 ? 'STABLE' : 'UNSTABLE'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span>FPS: {fps}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span>{videoQuality}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span>ZOOM: {zoomLevel}x</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanlines {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(10px);
          }
        }
      `}</style>
    </div>
  );
}
