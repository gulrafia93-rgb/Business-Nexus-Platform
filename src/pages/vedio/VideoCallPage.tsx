import React, { useState, useEffect } from 'react';
import { 
  Video, VideoOff, Mic, MicOff, Monitor, MonitorOff, 
  PhoneOff, Phone, Users, Shield, MessageSquare, Maximize2 
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const VideoCallPage: React.FC = () => {
  // Call Session States
  const [isInCall, setIsInCall] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isVideoOff, setIsVideoOff] = useState<boolean>(false);
  const [isScreenSharing, setIsScreenSharing] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [connectionStatus, setConnectionStatus] = useState<string>('Disconnected');

  // Call duration counter simulation
  useEffect(() => {
    let interval: any;
    if (isInCall && connectionStatus === 'Connected') {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isInCall, connectionStatus]);

  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Trigger Call Lifecycle
  const handleStartCall = () => {
    setConnectionStatus('Connecting...');
    setIsInCall(true);
    
    // Simulate WebRTC signaling connection lag
    setTimeout(() => {
      setConnectionStatus('Connected');
    }, 1500);
  };

  const handleEndCall = () => {
    setIsInCall(false);
    setIsScreenSharing(false);
    setConnectionStatus('Disconnected');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 h-[85vh] flex flex-col">
      {/* Room Header Banner */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Shield size={20} className="text-primary-600" /> Nexus Secure Meeting Room
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Status: <span className={`font-semibold ${connectionStatus === 'Connected' ? 'text-emerald-600' : connectionStatus === 'Connecting...' ? 'text-amber-500' : 'text-gray-400'}`}>{connectionStatus}</span>
          </p>
        </div>
        {isInCall && connectionStatus === 'Connected' && (
          <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-sm font-mono font-bold tracking-wider animate-pulse">
            ⏱️ {formatTime(callDuration)}
          </div>
        )}
      </div>

      {/* Main Video View Workspace */}
      <div className="flex-1 bg-slate-950 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-800 shadow-inner group">
        
        {!isInCall ? (
          // Lobby/Pre-call UI view
          <div className="text-center space-y-4 max-w-sm p-6 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary-500/10 text-primary-400 rounded-full flex items-center justify-center mx-auto border border-primary-500/20">
              <Video size={32} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Ready to Connect?</h3>
              <p className="text-slate-400 text-xs mt-1">Verify your media check configurations before launching the WebRTC channel link.</p>
            </div>
            <Button 
              onClick={handleStartCall}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-600/20"
            >
              <Phone size={18} /> Join Video Conference
            </Button>
          </div>
        ) : (
          // Active Call State layout
          <div className="w-full h-full relative p-4 flex gap-4">
            
            {/* Main Speaker Feed Screen */}
            <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden relative border border-slate-800 flex items-center justify-center">
              {isScreenSharing ? (
                <div className="text-center space-y-2">
                  <Monitor size={48} className="text-primary-400 mx-auto animate-bounce" />
                  <p className="text-white font-semibold text-sm">You are sharing your desktop layout feed...</p>
                  <p className="text-xs text-slate-400">High-fidelity media track attached cleanly.</p>
                </div>
              ) : isVideoOff ? (
                <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 text-slate-400 text-2xl font-bold uppercase">
                  MR
                </div>
              ) : (
                // Simulated Stream Graphics
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-primary-950/20 flex flex-col justify-between p-4">
                  <div className="bg-black/40 text-white px-2.5 py-1 rounded-md text-xs backdrop-blur-sm font-medium self-start flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                    Michael Rodriguez (Investor)
                  </div>
                  <div className="text-center text-slate-500 text-xs italic">
                    [Simulated WebRTC Incoming Frame Stream Asset]
                  </div>
                  <div className="self-end text-xs text-slate-400 bg-black/20 p-1 rounded">
                    HD 1080p • 60fps
                  </div>
                </div>
              )}

              {/* Float Self-Preview Picture-in-Picture Frame */}
              <div className="absolute top-4 right-4 w-40 h-28 bg-slate-950 rounded-lg border border-slate-700 shadow-xl overflow-hidden flex items-center justify-center">
                {isVideoOff ? (
                  <VideoOff size={20} className="text-slate-600" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-slate-950 to-emerald-950/30 flex flex-col justify-between p-2">
                    <span className="text-[10px] bg-black/40 text-slate-300 px-1.5 py-0.5 rounded self-start">You</span>
                    <span className="text-[9px] text-emerald-400 text-center font-medium block">Local Feed</span>
                  </div>
                )}
              </div>
            </div>

            {/* In-Call Media Sticky Control Utility Bar */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl flex items-center gap-3 shadow-2xl backdrop-blur-md opacity-90 hover:opacity-100 transition-opacity">
              
              {/* Mic Control Toggle */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className={`p-3 rounded-xl transition-colors ${isMuted ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'}`}
                title={isMuted ? "Unmute Microphone" : "Mute Microphone"}
              >
                {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
              </button>

              {/* Camera Control Toggle */}
              <button 
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`p-3 rounded-xl transition-colors ${isVideoOff ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'}`}
                title={isVideoOff ? "Turn Video On" : "Turn Video Off"}
              >
                {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
              </button>

              {/* Optional Screen Share Track Toggle */}
              <button 
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                disabled={connectionStatus !== 'Connected'}
                className={`p-3 rounded-xl transition-colors ${isScreenSharing ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'}`}
                title="Share Screen"
              >
                {isScreenSharing ? <MonitorOff size={20} /> : <Monitor size={20} />}
              </button>

              <div className="w-[1px] h-6 bg-slate-800 mx-1" />

              {/* End Call Terminate Button */}
              <button 
                onClick={handleEndCall}
                className="p-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors border border-rose-500 shadow-md shadow-rose-600/20"
                title="Disconnect Call"
              >
                <PhoneOff size={20} />
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};