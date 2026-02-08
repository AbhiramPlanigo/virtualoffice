
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TEAM_MEMBERS, MOCK_USER } from '../constants';
import { Point, Employee } from '../types';

const MAP_WIDTH = 64; 
const MAP_HEIGHT = 54; 
const TILE_SIZE = 64; 

interface OfficeObject {
  id: string;
  name: string;
  type: 'desk' | 'couch' | 'table' | 'executive-desk' | 'board-table' | 'plant' | 'divider' | 'beanbag' | 'server' | 'coffee' | 'whiteboard' | 'gaming' | 'booth' | 'huddle-pod' | 'bookshelf' | 'monitor-setup' | 'pingpong' | 'vending' | 'rug' | 'lamp' | 'succulent' | 'filing-cabinet' | 'guest-chair' | 'pantry-counter';
  pos: Point;
  size?: { w: number; h: number };
  variant?: 'ultra-wide' | 'dual' | 'code' | 'presentation' | 'vertical' | 'laptop-dock' | 'design';
}

interface Cabin {
  id: string;
  name: string;
  owner?: string;
  role?: string;
  rect: { x1: number; y1: number; x2: number; y2: number };
  color: string;
  floorStyle?: string;
  type: 'executive' | 'meeting' | 'tech' | 'lounge' | 'pantry' | 'reception';
}

interface SpatialOfficeProps {
  isFullScreen: boolean;
  onToggleFullScreen: () => void;
}

const CABINS: Cabin[] = [
  { id: 'exec-chairman', name: 'CHAIRMAN SUITE', owner: 'Abhimanyu M', role: 'Chairman', rect: { x1: 2, y1: 2, x2: 9, y2: 8 }, color: 'rgba(99, 102, 241, 0.05)', floorStyle: '#fdfdff', type: 'executive' },
  { id: 'exec-ceo', name: 'CEO SUITE', owner: 'Abhiram U', role: 'Chief Executive Officer', rect: { x1: 10, y1: 2, x2: 17, y2: 8 }, color: 'rgba(251, 146, 60, 0.05)', floorStyle: '#fffdfb', type: 'executive' },
  { id: 'exec-co-ceo', name: 'CO-CEO SUITE', owner: 'Timothy', role: 'Co-CEO', rect: { x1: 18, y1: 2, x2: 25, y2: 8 }, color: 'rgba(99, 102, 241, 0.05)', floorStyle: '#fdfdff', type: 'executive' },
  { id: 'exec-cdo-anjali', name: 'DESIGN STUDIO', owner: 'Anjali Warriar', role: 'Chief Design Officer', rect: { x1: 26, y1: 2, x2: 33, y2: 8 }, color: 'rgba(236, 72, 153, 0.05)', floorStyle: '#fefaff', type: 'executive' },
  { id: 'exec-coo', name: 'GROWTH CENTER', owner: 'Daksh Kumar Shah', role: 'COO & Head of Growth', rect: { x1: 34, y1: 2, x2: 41, y2: 8 }, color: 'rgba(34, 197, 94, 0.05)', floorStyle: '#fafffa', type: 'executive' },
  { id: 'exec-cpo', name: 'PRODUCT LAB', owner: 'Shariya Syeda', role: 'Chief Product Officer', rect: { x1: 42, y1: 2, x2: 49, y2: 8 }, color: 'rgba(244, 63, 94, 0.05)', floorStyle: '#fffafa', type: 'executive' },
  { id: 'exec-cino', name: 'INNOVATION HUB', owner: 'Aishwarya Vinod', role: 'Chief Innovation Officer', rect: { x1: 50, y1: 2, x2: 57, y2: 8 }, color: 'rgba(6, 182, 212, 0.05)', floorStyle: '#faffff', type: 'executive' },
  { id: 'exec-dev-daniel', name: 'DEVELOPMENT HQ', owner: 'Daniel George Sesil', role: 'Chief Development Officer', rect: { x1: 2, y1: 10, x2: 10, y2: 16 }, color: 'rgba(59, 130, 246, 0.05)', floorStyle: '#fafffe', type: 'executive' },
  { id: 'exec-data-surya', name: 'DATA COMMAND', owner: 'Suryanarayan', role: 'Chief Data Officer', rect: { x1: 12, y1: 10, x2: 20, y2: 16 }, color: 'rgba(139, 92, 246, 0.05)', floorStyle: '#fcfaff', type: 'executive' },
  { id: 'exec-finance', name: 'FINANCE BUREAU', owner: 'Rohan', role: 'Chief Financial Officer', rect: { x1: 22, y1: 10, x2: 30, y2: 16 }, color: 'rgba(71, 85, 105, 0.05)', floorStyle: '#f8fafc', type: 'executive' },
  
  { id: 'lounge-zone', name: 'INNOVATION LOUNGE', rect: { x1: 32, y1: 10, x2: 44, y2: 16 }, color: 'rgba(168, 85, 247, 0.05)', floorStyle: '#faf5ff', type: 'lounge' },
  { id: 'brainstorm-zone', name: 'BRAINSTORM HUB', rect: { x1: 46, y1: 10, x2: 58, y2: 16 }, color: 'rgba(234, 179, 8, 0.05)', floorStyle: '#fffbeb', type: 'meeting' },
  { id: 'pantry-zone', name: 'COFFEE & CONNECT', rect: { x1: 34, y1: 48, x2: 46, y2: 52 }, color: 'rgba(249, 115, 22, 0.05)', floorStyle: '#fffaf5', type: 'pantry' },

  { id: 'dev-bay-1', name: 'ENGINEERING ALPHA', rect: { x1: 2, y1: 20, x2: 28, y2: 32 }, color: 'rgba(56, 189, 248, 0.03)', floorStyle: '#fafcfd', type: 'tech' },
  { id: 'dev-bay-2', name: 'ENGINEERING BETA', rect: { x1: 30, y1: 20, x2: 56, y2: 32 }, color: 'rgba(56, 189, 248, 0.03)', floorStyle: '#fafcfd', type: 'tech' },
  { id: 'product-bay', name: 'PRODUCT FORGE', rect: { x1: 2, y1: 34, x2: 28, y2: 46 }, color: 'rgba(236, 72, 153, 0.03)', floorStyle: '#fdfafb', type: 'tech' },
  { id: 'ops-bay', name: 'OPERATIONS COMMAND', rect: { x1: 30, y1: 34, x2: 44, y2: 46 }, color: 'rgba(34, 197, 94, 0.03)', floorStyle: '#f0fdf4', type: 'tech' },

  { id: 'conf-a', name: 'CONFERENCE ROOM A', rect: { x1: 46, y1: 34, x2: 58, y2: 39 }, color: 'rgba(79, 70, 229, 0.05)', floorStyle: '#f5f7ff', type: 'meeting' },
  { id: 'conf-b', name: 'CONFERENCE ROOM B', rect: { x1: 46, y1: 41, x2: 58, y2: 46 }, color: 'rgba(79, 70, 229, 0.05)', floorStyle: '#f5f7ff', type: 'meeting' },

  { id: 'lobby', name: 'MAIN LOBBY', rect: { x1: 24, y1: 48, x2: 32, y2: 52 }, color: 'rgba(0, 0, 0, 0.05)', floorStyle: 'repeating-linear-gradient(45deg, #f3f4f6 0px, #f3f4f6 2px, transparent 2px, transparent 12px)', type: 'reception' },
];

const FURNITURE: OfficeObject[] = [
  ...CABINS.filter(c => c.type === 'executive').flatMap(c => ([
    { id: `rug-${c.id}`, name: 'Exec Rug', type: 'rug' as const, pos: { x: c.rect.x1 + 0.5, y: c.rect.y1 + 0.5 }, size: { w: c.rect.x2 - c.rect.x1, h: c.rect.y2 - c.rect.y1 } },
    { id: `desk-${c.id}`, name: 'Exec Desk', type: 'executive-desk' as const, pos: { x: c.rect.x1 + 2.5, y: c.rect.y1 + 2.5 }, size: { w: 3, h: 2 } },
    { id: `mon-${c.id}`, name: 'CEO Monitor', type: 'monitor-setup' as const, pos: { x: c.rect.x1 + 3.5, y: c.rect.y1 + 2.8 }, variant: 'ultra-wide' as const },
    { id: `cab-${c.id}`, name: 'Files', type: 'filing-cabinet' as const, pos: { x: c.rect.x1 + 0.5, y: c.rect.y1 + 0.5 }, size: { w: 1, h: 2 } },
    { id: `chair-${c.id}-1`, name: 'Guest Chair', type: 'guest-chair' as const, pos: { x: c.rect.x1 + 2.5, y: c.rect.y1 + 5.5 } },
    { id: `chair-${c.id}-2`, name: 'Guest Chair', type: 'guest-chair' as const, pos: { x: c.rect.x1 + 4.5, y: c.rect.y1 + 5.5 } },
    { id: `plant-${c.id}`, name: 'Corner Plant', type: 'plant' as const, pos: { x: c.rect.x2 - 0.5, y: c.rect.y2 - 0.5 } },
  ])),

  // Engineering ALPHA Workstations
  ...[0, 1, 2, 3].flatMap(i => ([
    { id: `desk-a-${i}`, name: 'Eng Desk', type: 'board-table' as const, pos: { x: 4, y: 22 + i * 2.5 }, size: { w: 4, h: 1.5 } },
    { id: `mon-a-${i}`, name: 'Eng Setup', type: 'monitor-setup' as const, pos: { x: 5, y: 22.2 + i * 2.5 }, variant: (['dual', 'code', 'vertical', 'laptop-dock'][i] as any) },
    { id: `desk-a2-${i}`, name: 'Eng Desk', type: 'board-table' as const, pos: { x: 18, y: 22 + i * 2.5 }, size: { w: 4, h: 1.5 } },
    { id: `mon-a2-${i}`, name: 'Eng Setup', type: 'monitor-setup' as const, pos: { x: 19, y: 22.2 + i * 2.5 }, variant: (['laptop-dock', 'vertical', 'code', 'dual'][i] as any) },
  ])),

  // Engineering BETA Workstations
  ...[0, 1, 2, 3].flatMap(i => ([
    { id: `desk-b-${i}`, name: 'Eng Desk', type: 'board-table' as const, pos: { x: 34, y: 22 + i * 2.5 }, size: { w: 4, h: 1.5 } },
    { id: `mon-b-${i}`, name: 'Eng Setup', type: 'monitor-setup' as const, pos: { x: 35, y: 22.2 + i * 2.5 }, variant: (['vertical', 'dual', 'laptop-dock', 'code'][i] as any) },
    { id: `desk-b2-${i}`, name: 'Eng Desk', type: 'board-table' as const, pos: { x: 48, y: 22 + i * 2.5 }, size: { w: 4, h: 1.5 } },
    { id: `mon-b2-${i}`, name: 'Eng Setup', type: 'monitor-setup' as const, pos: { x: 49, y: 22.2 + i * 2.5 }, variant: (['code', 'laptop-dock', 'dual', 'vertical'][i] as any) },
  ])),

  // Product Forge Workstations
  ...[0, 1, 2].flatMap(i => ([
    { id: `desk-p-${i}`, name: 'Product Desk', type: 'board-table' as const, pos: { x: 5 + i * 8, y: 37 }, size: { w: 4, h: 1.5 } },
    { id: `mon-p-${i}`, name: 'Design Setup', type: 'monitor-setup' as const, pos: { x: 6 + i * 8, y: 37.2 }, variant: 'design' as const },
  ])),

  { id: 'conf-table-a', name: 'Board Table', type: 'board-table', pos: { x: 49, y: 35.5 }, size: { w: 6, h: 2.5 } },
  { id: 'conf-mon-a', name: 'Presentation Screen', type: 'monitor-setup', pos: { x: 47, y: 36.5 }, variant: 'presentation' as const },
  { id: 'conf-table-b', name: 'Board Table', type: 'board-table', pos: { x: 49, y: 42.5 }, size: { w: 6, h: 2.5 } },
  { id: 'conf-mon-b', name: 'Presentation Screen', type: 'monitor-setup', pos: { x: 47, y: 43.5 }, variant: 'presentation' as const },

  { id: 'lounge-sofa-1', name: 'Velvet Sofa', type: 'couch', pos: { x: 33, y: 11 }, size: { w: 4, h: 1.5 } },
  { id: 'lounge-sofa-2', name: 'Velvet Sofa', type: 'couch', pos: { x: 33, y: 14.5 }, size: { w: 4, h: 1.5 } },
  { id: 'lounge-bag-1', name: 'Zen Pod', type: 'beanbag', pos: { x: 40, y: 11.5 } },
  { id: 'lounge-bag-2', name: 'Zen Pod', type: 'beanbag', pos: { x: 42, y: 13 } },
  { id: 'lounge-bag-3', name: 'Zen Pod', type: 'beanbag', pos: { x: 40, y: 14.5 } },

  { id: 'brainstorm-wb-1', name: 'Idea Board', type: 'whiteboard', pos: { x: 47, y: 10.5 }, size: { w: 5, h: 0.5 } },
  { id: 'brainstorm-table', name: 'Huddle Table', type: 'board-table', pos: { x: 49, y: 12.5 }, size: { w: 5, h: 2.5 } },

  { id: 'pantry-counter-1', name: 'Coffee Bar', type: 'pantry-counter', pos: { x: 35, y: 48.5 }, size: { w: 10, h: 1 } },
  { id: 'coffee-machine-1', name: 'Espresso', type: 'coffee', pos: { x: 36, y: 48.5 } },
  { id: 'coffee-machine-2', name: 'Cold Brew', type: 'coffee', pos: { x: 44, y: 48.5 } },

  { id: 'reception-desk', name: 'Front Desk', type: 'board-table', pos: { x: 26, y: 49 }, size: { w: 4, h: 1 } },
  { id: 'coffee-lobby', name: 'Lobby Coffee', type: 'coffee', pos: { x: 24, y: 50 } },
];

export default function SpatialOffice({ isFullScreen, onToggleFullScreen }: SpatialOfficeProps) {
  const [userPos, setUserPos] = useState<Point>({ x: 28, y: 50 });
  const [zoom, setZoom] = useState(0.8);
  const [activeCabin, setActiveCabin] = useState<Cabin | null>(null);
  const [nearbyTarget, setNearbyTarget] = useState<Employee | Cabin | null>(null);
  const [dismissedTargetId, setDismissedTargetId] = useState<string | null>(null);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const [actionPulse, setActionPulse] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const [employees] = useState<Employee[]>(
    TEAM_MEMBERS.map((m, i) => {
      let pos = { x: 0, y: 0 };
      const cabin = CABINS.find(c => c.owner === m.name);
      if (cabin) {
        pos = { x: cabin.rect.x1 + 4, y: cabin.rect.y1 + 4 };
      } else {
        if (m.department === 'Development') pos = { x: 6 + (i % 4) * 6, y: 24 + Math.floor(i / 4) * 3 };
        else if (m.department === 'Product') pos = { x: 7 + (i % 4) * 8, y: 39 };
        else if (m.department === 'Operations') pos = { x: 33, y: 42 };
        else pos = { x: 28, y: 49 + (i % 3) };
      }
      return { ...m, position: pos };
    })
  );

  const moveUser = useCallback((dx: number, dy: number) => {
    setUserPos(prev => {
      const nextX = Math.max(0, Math.min(MAP_WIDTH - 1, prev.x + dx));
      const nextY = Math.max(0, Math.min(MAP_HEIGHT - 1, prev.y + dy));
      return { x: nextX, y: nextY };
    });
  }, []);

  const handleActionClick = () => {
    setActionPulse(true);
    setTimeout(() => setActionPulse(false), 2000);
  };

  const handleVoiceCall = () => {
    setIsCalling(true);
    setTimeout(() => {
      setIsCalling(false);
      setShowConnectModal(false);
    }, 4000);
  };

  const handleDismissProximity = () => {
    if (nearbyTarget) {
      const id = 'id' in nearbyTarget ? nearbyTarget.id : (nearbyTarget as Cabin).id;
      setDismissedTargetId(id);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    isDragging.current = true;
    startPos.current = {
      x: e.pageX - containerRef.current.offsetLeft,
      y: e.pageY - containerRef.current.offsetTop,
      scrollLeft: containerRef.current.scrollLeft,
      scrollTop: containerRef.current.scrollTop
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const y = e.pageY - containerRef.current.offsetTop;
    const walkX = (x - startPos.current.x) * 1.5;
    const walkY = (y - startPos.current.y) * 1.5;
    containerRef.current.scrollLeft = startPos.current.scrollLeft - walkX;
    containerRef.current.scrollTop = startPos.current.scrollTop - walkY;
  };

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.3, Math.min(1.5, prev + delta)));
  };

  useEffect(() => {
    if (containerRef.current && !isDragging.current) {
      const targetX = userPos.x * TILE_SIZE * zoom - containerRef.current.clientWidth / 2;
      const targetY = userPos.y * TILE_SIZE * zoom - containerRef.current.clientHeight / 2;
      containerRef.current.scrollTo({ left: targetX, top: targetY, behavior: 'smooth' });
    }
  }, [userPos, zoom]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'w'].includes(e.key)) moveUser(0, -1);
      if (['ArrowDown', 's'].includes(e.key)) moveUser(0, 1);
      if (['ArrowLeft', 'a'].includes(e.key)) moveUser(-1, 0);
      if (['ArrowRight', 'd'].includes(e.key)) moveUser(1, 0);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveUser]);

  useEffect(() => {
    const inside = CABINS.find(c => 
      userPos.x >= c.rect.x1 && userPos.x <= c.rect.x2 && 
      userPos.y >= c.rect.y1 && userPos.y <= c.rect.y2
    );
    setActiveCabin(inside || null);

    const margin = 3;
    const nearbyEmp = employees.find(e => 
      Math.abs(e.position!.x - userPos.x) <= margin && Math.abs(e.position!.y - userPos.y) <= margin
    );
    const nearbyCab = CABINS.find(c => 
      userPos.x >= c.rect.x1 - margin && userPos.x <= c.rect.x2 + margin &&
      userPos.y >= c.rect.y1 - margin && userPos.y <= c.rect.y2 + margin
    );

    const target = nearbyEmp || nearbyCab || null;
    setNearbyTarget(target);

    if (!target) {
      setDismissedTargetId(null);
    }
  }, [userPos, employees]);

  const currentTargetId = nearbyTarget ? ('id' in nearbyTarget ? nearbyTarget.id : (nearbyTarget as Cabin).id) : null;
  const isTargetVisible = nearbyTarget && dismissedTargetId !== currentTargetId;

  return (
    <div className="bg-[#f3f4f6] rounded-[2.5rem] overflow-hidden border border-gray-200 flex flex-col shadow-2xl relative w-full h-full min-h-[600px] select-none">
      
      <div className="absolute top-6 right-6 z-[110] flex flex-col gap-2">
         <button onClick={() => handleZoom(0.1)} className="w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-90">+</button>
         <button onClick={() => handleZoom(-0.1)} className="w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-90">-</button>
      </div>

      {isTargetVisible && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-10 duration-500 pointer-events-none">
          <div className="bg-white/95 px-8 py-5 rounded-[2.5rem] border border-gray-200 flex items-center gap-10 backdrop-blur-xl pointer-events-auto shadow-2xl relative overflow-hidden group/hub">
            {actionPulse && <div className="absolute inset-0 bg-indigo-500/10 animate-pulse pointer-events-none" />}
            
            <button 
              onClick={handleDismissProximity}
              className="absolute top-3 right-5 p-1.5 rounded-full hover:bg-gray-100 transition-colors opacity-0 group-hover/hub:opacity-100"
              title="Dismiss"
            >
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-2xl border border-indigo-100 shadow-inner">
                  {nearbyTarget && 'avatar' in nearbyTarget ? '👤' : '🏢'}
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">{nearbyTarget && 'name' in nearbyTarget ? (nearbyTarget as any).name : 'ZONE'}</span>
                  <h4 className="text-base font-bold text-gray-900">{nearbyTarget && 'role' in nearbyTarget ? (nearbyTarget as any).role : (nearbyTarget && 'owner' in nearbyTarget ? (nearbyTarget as any).owner : 'Workspace Area')}</h4>
               </div>
            </div>
            <div className="flex gap-2 mr-2">
              <button 
                onClick={() => setShowConnectModal(true)} 
                className="px-6 py-3 rounded-2xl bg-indigo-600 text-white text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                Connect
              </button>
              <button 
                onClick={handleActionClick}
                className="px-6 py-3 rounded-2xl border border-gray-200 text-gray-900 text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-all active:scale-95"
              >
                Action
              </button>
            </div>
          </div>
        </div>
      )}

      {showConnectModal && (
        <div className="absolute inset-0 z-[200] bg-black/70 flex items-center justify-center p-4 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-sm p-8 md:p-12 rounded-[3.5rem] shadow-2xl animate-in zoom-in duration-300 text-center relative max-h-[90vh] overflow-y-auto no-scrollbar" onClick={e => e.stopPropagation()}>
              <div className="relative inline-block mb-8">
                <div className={`absolute -inset-8 bg-indigo-500/20 blur-3xl rounded-full ${isCalling ? 'animate-pulse' : ''}`} />
                <img 
                  src={nearbyTarget && ('avatar' in (nearbyTarget || {})) ? (nearbyTarget as Employee).avatar : MOCK_USER.avatar} 
                  className={`relative w-28 h-28 rounded-full border-8 border-white shadow-2xl mx-auto transition-transform ${isCalling ? 'scale-110' : ''}`} 
                  alt="Avatar" 
                />
                {isCalling && <div className="absolute inset-0 rounded-full border-4 border-indigo-500 animate-ping" />}
              </div>
              
              <h3 className="text-2xl font-black text-gray-900 mb-2 leading-tight">
                {nearbyTarget && 'name' in (nearbyTarget || {}) ? (nearbyTarget as any).name : 'Workspace'}
              </h3>
              <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-10 ${isCalling ? 'text-indigo-600' : 'text-gray-400'}`}>
                {isCalling ? 'Connecting Voice Channel...' : 'Ready to Connect'}
              </p>

              <div className="flex flex-col gap-3">
                 <button 
                  onClick={handleVoiceCall}
                  disabled={isCalling}
                  className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-xl active:scale-[0.98] ${isCalling ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20'}`}
                 >
                    {isCalling ? 'Calling...' : 'Voice Call'}
                 </button>
                 <button 
                  onClick={() => { setShowConnectModal(false); setIsCalling(false); }} 
                  className="w-full py-4 rounded-2xl border-2 border-gray-100 font-black uppercase tracking-widest text-[11px] text-gray-900 hover:bg-gray-100 transition-all active:scale-[0.98]"
                 >
                    Dismiss
                 </button>
              </div>
           </div>
        </div>
      )}

      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
        className="flex-1 relative grab-cursor overflow-auto no-scrollbar"
      >
        <div 
          className="relative origin-top-left transition-all duration-300"
          style={{ 
            width: MAP_WIDTH * TILE_SIZE * zoom, 
            height: MAP_HEIGHT * TILE_SIZE * zoom,
            backgroundColor: '#ffffff',
            backgroundImage: `radial-gradient(#e5e7eb 1.5px, transparent 1.5px)`,
            backgroundSize: `${TILE_SIZE * zoom}px ${TILE_SIZE * zoom}px`
          }}
        >
          {/* LAYER 1: ROOM BOUNDARIES */}
          {CABINS.map(c => (
            <div 
              key={c.id}
              className={`absolute border-2 rounded-[2.5rem] transition-all duration-700 ${activeCabin?.id === c.id ? 'border-indigo-400 ring-8 ring-indigo-50 shadow-2xl z-10' : 'border-gray-100 shadow-sm z-0'}`}
              style={{
                left: c.rect.x1 * TILE_SIZE * zoom,
                top: c.rect.y1 * TILE_SIZE * zoom,
                width: (c.rect.x2 - c.rect.x1 + 1) * TILE_SIZE * zoom,
                height: (c.rect.y2 - c.rect.y1 + 1) * TILE_SIZE * zoom,
                background: c.floorStyle || '#fff'
              }}
            />
          ))}

          {/* LAYER 2: FURNITURE */}
          {FURNITURE.map(f => (
            <div 
              key={f.id}
              className="absolute flex items-center justify-center pointer-events-none z-20"
              style={{
                left: f.pos.x * TILE_SIZE * zoom,
                top: f.pos.y * TILE_SIZE * zoom,
                width: (f.size?.w || 1) * TILE_SIZE * zoom,
                height: (f.size?.h || 1) * TILE_SIZE * zoom,
              }}
            >
              {f.type === 'rug' && <div className="w-full h-full bg-indigo-500/5 border border-indigo-500/10 rounded-2xl shadow-inner" />}
              {f.type === 'executive-desk' && (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                   <div className="w-[95%] h-[75%] bg-[#fdfdfd] border-b-8 border-indigo-200 rounded-2xl shadow-xl flex items-center justify-center relative overflow-hidden" />
                   <div className="w-[40%] h-[20%] bg-indigo-100/50 rounded-t-[3rem] border-t-4 border-indigo-200 shadow-md" />
                </div>
              )}
              {f.type === 'monitor-setup' && (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute bottom-0 w-1/3 h-[10%] bg-gray-600 rounded-full" />
                  
                  {f.variant === 'ultra-wide' && (
                    <div className="w-[120%] h-[50%] bg-gray-900 border-2 border-gray-700 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.2)] flex items-center justify-center overflow-hidden">
                       <div className="w-full h-full bg-gradient-to-br from-indigo-900/40 to-black p-1">
                          <div className="w-full h-2 bg-indigo-500/20 rounded-full mb-1" />
                          <div className="w-3/4 h-1 bg-white/5 rounded-full" />
                       </div>
                    </div>
                  )}
                  {f.variant === 'dual' && (
                    <div className="flex gap-1 w-[130%] h-[55%]">
                       <div className="flex-1 bg-gray-900 border-2 border-gray-700 rounded shadow-md transform -rotate-3 overflow-hidden p-0.5">
                          <div className="w-full h-full bg-indigo-500/5 rounded" />
                       </div>
                       <div className="flex-1 bg-gray-900 border-2 border-gray-700 rounded shadow-md transform rotate-3 overflow-hidden p-0.5">
                          <div className="w-full h-full bg-cyan-500/5 rounded" />
                       </div>
                    </div>
                  )}
                  {f.variant === 'code' && (
                    <div className="w-[90%] h-[65%] bg-gray-900 border-2 border-gray-700 rounded shadow-lg overflow-hidden p-1.5">
                       <div className="w-full h-full font-mono text-[3px] text-green-500/80 overflow-hidden leading-tight bg-black/40 rounded p-1">
                          {`import React from 'react';\nconst Dashboard = () => {\n  return <div>Welcome</div>\n}`}
                       </div>
                    </div>
                  )}
                  {f.variant === 'vertical' && (
                    <div className="flex gap-1 w-[110%] h-[75%] items-end">
                       <div className="w-[40%] h-full bg-gray-900 border-2 border-gray-700 rounded shadow-md overflow-hidden p-0.5">
                          <div className="w-full h-full bg-gray-800/50 flex flex-col gap-0.5">
                             {[...Array(8)].map((_, i) => <div key={i} className="h-1 bg-indigo-500/20 w-full" />)}
                          </div>
                       </div>
                       <div className="w-[60%] h-[60%] bg-gray-900 border-2 border-gray-700 rounded shadow-md" />
                    </div>
                  )}
                  {f.variant === 'laptop-dock' && (
                    <div className="flex gap-1 w-[120%] h-[50%] items-end justify-center">
                       <div className="w-[30%] h-[20%] bg-gray-400 rounded-sm shadow-inner" />
                       <div className="w-[70%] h-full bg-gray-900 border-2 border-gray-700 rounded shadow-xl flex flex-col p-1">
                          <div className="h-full w-full bg-blue-500/10 rounded" />
                       </div>
                    </div>
                  )}
                  {f.variant === 'design' && (
                    <div className="w-[110%] h-[60%] bg-gray-900 border-2 border-gray-700 rounded-xl shadow-2xl overflow-hidden p-1">
                       <div className="w-full h-full bg-gradient-to-tr from-purple-500/20 via-pink-500/10 to-transparent rounded flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-white/20 rounded-full" />
                       </div>
                    </div>
                  )}
                  {f.variant === 'presentation' && (
                    <div className="w-[220%] h-[130%] bg-black border-4 border-gray-800 rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent animate-pulse" />
                       <div className="text-white font-black text-[14px] opacity-40 tracking-tighter">PLANIGO SYNC</div>
                    </div>
                  )}
                  {!f.variant && (
                     <div className="w-[85%] h-[55%] bg-gray-900 border-2 border-gray-700 rounded shadow-md" />
                  )}
                </div>
              )}
              {f.type === 'couch' && (
                <div className="w-full h-full bg-indigo-100 border-2 border-indigo-200 rounded-3xl shadow-lg flex flex-col items-center justify-center">
                   <div className="w-[80%] h-[20%] bg-indigo-200/50 rounded-full mb-1" />
                </div>
              )}
              {f.type === 'beanbag' && (
                <div className="w-10 h-10 rounded-full bg-purple-200 border-4 border-purple-300 shadow-lg flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-purple-300/50" />
                </div>
              )}
              {f.type === 'whiteboard' && (
                <div className="w-full h-full bg-white border-4 border-gray-100 shadow-xl rounded-md flex flex-col p-1">
                   <div className="flex gap-1">
                      <div className="w-2 h-0.5 bg-red-400" />
                      <div className="w-2 h-0.5 bg-blue-400" />
                   </div>
                </div>
              )}
              {f.type === 'pantry-counter' && (
                <div className="w-full h-full bg-gray-100 border-b-4 border-gray-300 shadow-md rounded-lg" />
              )}
              {f.type === 'board-table' && (
                <div className="w-full h-full bg-white border-2 border-gray-200 shadow-xl rounded-2xl flex items-center justify-center">
                   <div className="w-[70%] h-[2px] bg-gray-100" />
                </div>
              )}
              {f.type === 'filing-cabinet' && <div className="w-full h-full bg-gray-50 border-2 border-gray-200 rounded shadow-sm flex flex-col p-1 gap-1" />}
              {f.type === 'guest-chair' && <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-100 shadow-sm" />}
              {f.type === 'plant' && <span className="drop-shadow-lg" style={{ fontSize: `${36 * zoom}px` }}>🪴</span>}
              {f.type === 'coffee' && <span className="drop-shadow-lg" style={{ fontSize: `${40 * zoom}px` }}>☕</span>}
            </div>
          ))}

          {/* LAYER 3: ROOM LABELS */}
          {CABINS.map(c => (
             <div 
               key={`label-${c.id}`}
               className="absolute pointer-events-none z-[100] flex flex-col transition-all duration-300"
               style={{
                 left: (c.rect.x1 + 0.3) * TILE_SIZE * zoom,
                 top: (c.rect.y1 + 0.3) * TILE_SIZE * zoom,
                 padding: `${4 * zoom}px ${8 * zoom}px`,
                 backgroundColor: 'rgba(255,255,255,0.7)',
                 backdropFilter: 'blur(4px)',
                 borderRadius: `${12 * zoom}px`,
                 border: '1px solid rgba(255,255,255,0.5)',
                 boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
               }}
             >
                <span 
                  className="font-black text-gray-800 uppercase tracking-[0.4em] whitespace-nowrap leading-none mb-1"
                  style={{ fontSize: `${Math.max(9, 13 * zoom)}px` }}
                >
                  {c.name}
                </span>
                {c.owner && (
                  <span 
                    className="font-bold text-indigo-600 tracking-tight whitespace-nowrap leading-none"
                    style={{ fontSize: `${Math.max(10, 14 * zoom)}px` }}
                  >
                    {c.owner}
                  </span>
                )}
             </div>
          ))}

          {/* LAYER 4: EMPLOYEES */}
          {employees.map(emp => (
            <div 
              key={emp.id}
              className="absolute transition-all duration-300 z-[110] group"
              style={{
                left: emp.position!.x * TILE_SIZE * zoom,
                top: emp.position!.y * TILE_SIZE * zoom,
                width: TILE_SIZE * zoom,
                height: TILE_SIZE * zoom,
              }}
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 rounded-2xl border border-white/10 shadow-2xl whitespace-nowrap scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none">
                <div className={`w-2 h-2 rounded-full ${emp.status === 'online' ? 'bg-green-500' : 'bg-orange-500'}`} />
                <span className="text-[11px] font-black text-white tracking-tight uppercase">{emp.name}</span>
              </div>
              <div className="relative w-full h-full flex items-center justify-center">
                 <img src={emp.avatar} className="rounded-full border-2 border-white shadow-xl group-hover:scale-110 transition-all" style={{ width: 50 * zoom, height: 50 * zoom }} alt={emp.name} />
                 <div className={`absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-white ${emp.status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`} />
              </div>
            </div>
          ))}

          {/* PLAYER (YOU) */}
          <div 
            className="absolute transition-all duration-150 z-[120]"
            style={{
              left: userPos.x * TILE_SIZE * zoom,
              top: userPos.y * TILE_SIZE * zoom,
              width: TILE_SIZE * zoom,
              height: TILE_SIZE * zoom,
            }}
          >
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#1a1a1a] px-5 py-2.5 rounded-[1.2rem] border-2 border-indigo-500 shadow-[0_10px_40px_rgba(0,0,0,0.3)] whitespace-nowrap z-[130]">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] font-black text-white tracking-[0.1em] uppercase">{MOCK_USER.name}</span>
            </div>
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full scale-[2.8] animate-pulse" />
              <img 
                src={MOCK_USER.avatar} 
                className="rounded-full border-4 border-white shadow-[0_0_40px_rgba(99,102,241,0.6)]" 
                style={{ width: 60 * zoom, height: 60 * zoom }} 
                alt="Me" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-10 py-6 bg-white border-t border-gray-100 flex items-center justify-between z-[200]">
        <div className="flex gap-4">
           <div className="flex flex-col">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Telemetry</span>
              <span className="text-xs font-bold font-mono text-gray-900">X{userPos.x.toString().padStart(2,'0')} Y{userPos.y.toString().padStart(2,'0')}</span>
           </div>
           <div className="w-[1px] h-8 bg-gray-100" />
           <div className="flex flex-col">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">View</span>
              <span className="text-xs font-bold text-gray-900">{Math.round(zoom * 100)}%</span>
           </div>
        </div>

        <div className="flex items-center gap-4">
           <button 
             onClick={onToggleFullScreen}
             className="px-6 py-3 rounded-2xl bg-gray-900 text-white font-black uppercase text-[10px] tracking-widest hover:bg-gray-800 transition-all shadow-lg active:scale-95"
           >
             {isFullScreen ? 'Minimize' : 'Full Screen'}
           </button>
        </div>
      </div>
    </div>
  );
}
