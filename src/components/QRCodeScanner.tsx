import React, { useState, useEffect } from 'react';
import { QrCode, Scan, ShieldCheck, Ticket, Download, Share2 } from 'lucide-react';

interface QRCodeScannerProps {
  darkMode: boolean;
}

export const QRCodeScanner: React.FC<QRCodeScannerProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<'scan' | 'ticket'>('ticket');
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const startScanning = () => {
    setScanning(true);
    setScanResult(null);
  };

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (scanning) {
      timeout = setTimeout(() => {
        setScanning(false);
        setScanResult('TICKET-WC2026-F9X2A-METLIFE');
      }, 2500);
    }
    return () => clearTimeout(timeout);
  }, [scanning]);

  return (
    <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-purple-500/20`}>
      <div className="flex bg-white/5 p-1 rounded-xl mb-4">
        <button
          onClick={() => setActiveTab('ticket')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'ticket' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Ticket className="w-4 h-4" />
          My Ticket
        </button>
        <button
          onClick={() => setActiveTab('scan')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'scan' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Scan className="w-4 h-4" />
          Gate Scanner
        </button>
      </div>

      {activeTab === 'ticket' ? (
        <div className="flex flex-col items-center">
          {/* Ticket Card */}
          <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-5 text-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Ticket Header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-purple-400 font-bold">FIFA World Cup 2026</span>
                <h4 className="font-extrabold text-sm font-outfit">GROUP STAGE - MATCH 12</h4>
              </div>
              <div className="text-right">
                <span className="text-[9px] bg-gold-500/20 text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded-full font-bold">
                  CAT 1
                </span>
              </div>
            </div>

            {/* Teams */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-outfit">USA</span>
                <span className="text-xs text-gray-400">Host Team</span>
              </div>
              <span className="text-xs font-bold text-purple-400">VS</span>
              <div className="flex flex-col items-end">
                <span className="text-2xl font-bold font-outfit">ENG</span>
                <span className="text-xs text-gray-400">Challenger</span>
              </div>
            </div>

            {/* Stadium Details */}
            <div className="grid grid-cols-2 gap-3 text-xs border-t border-b border-white/5 py-3 mb-4">
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">Stadium</span>
                <span className="font-semibold text-white">MetLife Stadium, NJ</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">Date & Time</span>
                <span className="font-semibold text-white">July 18, 2026 - 19:00</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">Gate</span>
                <span className="font-bold text-yellow-400">GATE C</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block uppercase">Seat</span>
                <span className="font-bold text-blue-400">SEC 114, ROW F, SEAT 14</span>
              </div>
            </div>

            {/* QR Code section */}
            <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl mb-1 shadow-inner relative">
              <QrCode className="w-36 h-36 text-slate-950" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
            </div>
            
            <div className="text-center mt-2">
              <span className="text-[9px] text-gray-400 tracking-wider">TICKET ID: 4810F-02D51-B3464</span>
            </div>
          </div>

          <div className="flex gap-3 w-full mt-4 max-w-sm">
            <button className="flex-1 py-2 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
            <button className="flex-1 py-2 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
              <Share2 className="w-3.5 h-3.5" /> Share Ticket
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-4">
          <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-2 border-dashed border-purple-500/40 flex items-center justify-center bg-black/40">
            {scanning ? (
              <div className="absolute inset-x-2 h-0.5 bg-purple-500 animate-bounce top-1/2 shadow-[0_0_8px_#a855f7]" />
            ) : null}
            
            {scanResult ? (
              <div className="flex flex-col items-center gap-2 text-emerald-400 animate-fade-in p-4 text-center">
                <ShieldCheck className="w-10 h-10 animate-scale-up" />
                <span className="text-xs font-bold uppercase tracking-wider">Access Granted</span>
                <span className="text-[9px] text-gray-400 block truncate max-w-[150px]">{scanResult}</span>
              </div>
            ) : (
              <div className="text-center p-4">
                <Scan className={`w-12 h-12 text-purple-400 mx-auto mb-2 ${scanning ? 'animate-pulse' : ''}`} />
                <p className="text-xs text-gray-400">Align QR ticket within frame</p>
              </div>
            )}
          </div>

          <button
            onClick={startScanning}
            disabled={scanning}
            className={`w-full mt-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md ${
              scanning 
                ? 'bg-purple-500/25 text-purple-300 cursor-not-allowed border border-purple-500/20' 
                : 'bg-purple-600 hover:bg-purple-500 text-white'
            }`}
          >
            {scanning ? 'Scanning System...' : 'Start Camera Scan'}
          </button>
        </div>
      )}
    </div>
  );
};
