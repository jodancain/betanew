import React, { useState } from 'react';
import { 
  Home, FileText, Activity, MessageCircle, User, 
  Plus, Droplets, Utensils, Pill, ChevronRight, 
  TrendingUp, AlertCircle, Search, ArrowLeft,
  CheckCircle, Zap, BookOpen, Gift, Trophy,
  Clock, Calendar as CalendarIcon, Send, Camera
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';
import { 
  AppContainer, ScrollArea, BottomNav, Card, StatCard, 
  SectionHeader, Button, Chip, AppHeader, SegmentedControl, 
  ProgressBar, PainSlider 
} from '../ui/Common';
import { generateHealthAdvice } from '../../services/ai';
import { Task, WaterLog, Medication } from '../../types';

// --- Mock Data ---
const MOCK_UA_DATA = [
  { date: '周一', value: 420 },
  { date: '周二', value: 415 },
  { date: '周三', value: 430 },
  { date: '周四', value: 400 },
  { date: '周五', value: 390 },
  { date: '周六', value: 380 },
  { date: '周日', value: 375 },
];

const INITIAL_MEDS: Medication[] = [
  { id: '1', name: '非布司他', dosage: '40mg', frequency: '每日一次', nextDose: '08:00', taken: true },
  { id: '2', name: '碳酸氢钠', dosage: '0.5g', frequency: '每日三次', nextDose: '12:00', taken: false },
];

const INITIAL_TASKS: Task[] = [
  { id: '1', title: '早晨饮水 300ml', completed: true, type: 'drink', points: 10 },
  { id: '2', title: '记录午餐', completed: false, type: 'log', points: 20 },
  { id: '3', title: '服用非布司他', completed: true, type: 'med', points: 15 },
  { id: '4', title: '阅读一篇痛风知识', completed: false, type: 'read', points: 30 },
];

// --- Sub-Components ---

const QuickActionTile: React.FC<{ icon: any, label: string, color: string, onClick: () => void }> = ({ icon: Icon, label, color, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] active:scale-95 transition-all"
  >
    <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center mb-2`}>
      <Icon size={20} className="text-white" />
    </div>
    <span className="text-xs font-bold text-slate-700">{label}</span>
  </button>
);

// --- Feature Screens ---

const PatientHome = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  return (
    <ScrollArea className="px-5 pt-2">
      <div className="flex justify-between items-end mb-6">
        <div>
          <p className="text-slate-500 text-sm font-medium">早上好，</p>
          <h1 className="text-2xl font-bold text-slate-900">张伟</h1>
        </div>
        <div className="h-10 w-10 bg-slate-200 rounded-full overflow-hidden border-2 border-white shadow-sm" onClick={() => onNavigate('me')}>
           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full bg-slate-100" />
        </div>
      </div>

      {/* Main Status Card */}
      <Card className="bg-[#0f766e] text-white border-none shadow-xl mb-6 relative overflow-hidden h-48">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-teal-400 opacity-10 rounded-full blur-xl"></div>
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-teal-200 text-xs font-bold uppercase tracking-wider mb-1">今日尿酸</p>
              <div className="flex items-baseline gap-2">
                 <span className="text-4xl font-bold tracking-tight">375</span>
                 <span className="text-sm font-medium opacity-80">µmol/L</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full mt-2 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                <span className="text-xs font-bold">控制良好</span>
              </div>
            </div>
            
            <div className="relative w-16 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[{ value: 75 }, { value: 25 }]} innerRadius={22} outerRadius={28} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                    <Cell fill="#ffffff" />
                    <Cell fill="rgba(255,255,255,0.2)" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-teal-100">
                <span className="text-[10px]">任务</span>
                <span className="text-xs font-bold leading-none">75%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-2">
             <button onClick={() => onNavigate('records')} className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl py-2 px-3 text-xs font-bold flex items-center justify-center gap-2 transition-all">
               <Plus size={14} /> 记录数值
             </button>
             <button onClick={() => onNavigate('tasks')} className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl py-2 px-3 text-xs font-bold flex items-center justify-center gap-2 transition-all">
               <CheckCircle size={14} /> 今日任务
             </button>
          </div>
        </div>
      </Card>

      {/* Metrics Row */}
      <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar pb-2">
        <div className="min-w-[140px] flex-1">
          <StatCard title="近期趋势" value="下降 5%" trend="down" icon={TrendingUp} color="text-emerald-500" />
        </div>
        <div className="min-w-[140px] flex-1">
           <Card className="flex flex-col justify-between h-full min-h-[110px]" onClick={() => onNavigate('attack')}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-slate-500 text-xs font-semibold uppercase">发作频率</span>
                <Zap size={18} className="text-amber-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">0 次</div>
                <div className="text-xs mt-1 text-slate-400 font-medium">最近 30 天</div>
              </div>
           </Card>
        </div>
      </div>

      <SectionHeader title="快速记录" />
      <div className="grid grid-cols-3 gap-3 mb-8">
        <QuickActionTile icon={Utensils} label="饮食记录" color="bg-orange-400" onClick={() => onNavigate('diet')} />
        <QuickActionTile icon={Droplets} label="饮水打卡" color="bg-blue-400" onClick={() => onNavigate('water')} />
        <QuickActionTile icon={Pill} label="用药打卡" color="bg-purple-400" onClick={() => onNavigate('meds')} />
        <QuickActionTile icon={Zap} label="记录痛风" color="bg-red-400" onClick={() => onNavigate('attack')} />
        <QuickActionTile icon={Activity} label="运动" color="bg-emerald-400" onClick={() => {}} />
        <QuickActionTile icon={BookOpen} label="知识库" color="bg-indigo-400" onClick={() => onNavigate('knowledge')} />
      </div>

      {/* AI Tip */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100/50 mb-8 p-5">
        <div className="flex gap-4">
          <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
            <Activity size={20} />
          </div>
          <div>
            <h3 className="font-bold text-indigo-900 text-sm mb-1.5 flex items-center gap-2">
              AI 健康贴士
              <span className="bg-indigo-100 text-indigo-600 text-[10px] px-1.5 py-0.5 rounded">刚刚</span>
            </h3>
            <p className="text-xs text-indigo-800/80 leading-relaxed">
              您昨天的饮水量未达标（1200ml）。充足的水分有助于尿酸排泄，建议今天设定目标为 2000ml。
            </p>
          </div>
        </div>
      </Card>

      <SectionHeader title="推荐阅读" />
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6 -mx-5 px-5">
        {[
          {id:1, title: '低嘌呤饮食完全指南', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400'},
          {id:2, title: '如何应对痛风急性发作?', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400'}
        ].map((item) => (
          <div key={item.id} className="min-w-[240px] h-36 rounded-2xl bg-slate-200 relative overflow-hidden flex-shrink-0 shadow-md group">
             <img src={item.img} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
               <p className="text-white font-bold text-sm leading-tight">{item.title}</p>
               <p className="text-white/70 text-[10px] mt-1 flex items-center gap-1"><Clock size={10}/> 5 分钟阅读</p>
             </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
};

const PatientAttackLog = ({ onBack }: { onBack: () => void }) => {
  const [pain, setPain] = useState(0);
  const [bodyPart, setBodyPart] = useState<string | null>(null);

  const parts = ['左大脚趾', '右大脚趾', '左膝', '右膝', '左踝', '右踝', '手指', '手肘'];

  return (
    <ScrollArea className="px-5 pt-2 bg-white">
      <AppHeader title="记录发作" onBack={onBack} transparent />
      
      <div className="mb-8 mt-2">
        <SectionHeader title="1. 疼痛位置" className="mt-0" />
        <div className="grid grid-cols-4 gap-2">
          {parts.map(p => (
            <button 
              key={p}
              onClick={() => setBodyPart(p)}
              className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border ${
                bodyPart === p 
                ? 'bg-red-50 border-red-200 text-red-600 shadow-sm' 
                : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <SectionHeader title="2. 疼痛程度" className="mt-0" />
        <Card className="border-red-50 bg-red-50/10">
           <PainSlider value={pain} onChange={setPain} />
        </Card>
      </div>

      <div className="mb-8">
        <SectionHeader title="3. 可能诱因" className="mt-0" />
        <div className="flex flex-wrap gap-2">
          {['高嘌呤食物', '饮酒', '受凉', '剧烈运动', '熬夜', '忘记吃药'].map(t => (
            <button key={t} className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-200 active:bg-slate-300 transition-colors">
              {t}
            </button>
          ))}
        </div>
      </div>
      
      <div className="fixed bottom-8 left-0 w-full px-5">
        <Button fullWidth size="lg" className="shadow-xl shadow-red-500/20 bg-red-500 hover:bg-red-600">
          保存记录
        </Button>
      </div>
    </ScrollArea>
  );
};

const PatientWater = ({ onBack }: { onBack: () => void }) => {
  const [log, setLog] = useState<WaterLog>({
    current: 1250,
    target: 2000,
    history: [
      {time: '08:30', amount: 300},
      {time: '10:15', amount: 450},
      {time: '13:00', amount: 500},
    ]
  });

  const percentage = Math.round((log.current / log.target) * 100);
  
  const addWater = (amount: number) => {
    setLog(prev => ({
      ...prev,
      current: prev.current + amount,
      history: [{time: new Date().toLocaleTimeString('zh-CN', {hour: '2-digit', minute:'2-digit'}), amount}, ...prev.history]
    }));
  };

  return (
    <ScrollArea className="px-5 pt-2">
      <AppHeader title="饮水记录" onBack={onBack} transparent />
      
      <div className="flex flex-col items-center justify-center my-8 relative">
         <div className="w-56 h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie data={[{ value: percentage }, { value: 100 - percentage }]} innerRadius={80} outerRadius={90} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                     <Cell fill="#3b82f6" />
                     <Cell fill="#e2e8f0" />
                  </Pie>
               </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
               <Droplets size={32} className="text-blue-500 mb-2 opacity-80" />
               <div className="text-4xl font-bold text-slate-800">{log.current}</div>
               <div className="text-sm text-slate-400 font-medium">/ {log.target} ml</div>
            </div>
         </div>
      </div>

      <div className="flex justify-center gap-4 mb-10">
         {[100, 250, 500].map(amt => (
            <button 
               key={amt}
               onClick={() => addWater(amt)} 
               className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm border border-slate-100 w-24 active:scale-95 transition-all hover:border-blue-200"
            >
               <div className="text-blue-500 font-bold text-lg">+{amt}</div>
               <div className="text-[10px] text-slate-400 uppercase">ml</div>
            </button>
         ))}
      </div>

      <SectionHeader title="今日记录" />
      <div className="space-y-3">
         {log.history.map((h, i) => (
           <Card key={i} className="flex justify-between items-center py-3">
              <div className="flex items-center gap-3">
                 <div className="h-2 w-2 rounded-full bg-blue-400"></div>
                 <span className="text-sm font-medium text-slate-700">{h.time}</span>
              </div>
              <span className="font-bold text-slate-900">{h.amount} ml</span>
           </Card>
         ))}
      </div>
    </ScrollArea>
  );
};

const PatientRecords = () => {
  return (
    <ScrollArea className="px-5 pt-2">
      <AppHeader title="健康记录" transparent />
      
      <Card className="mb-6 p-0 overflow-hidden border-none shadow-lg">
        <div className="p-5 border-b border-slate-50 flex justify-between items-center bg-white">
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">尿酸趋势</p>
              <h3 className="font-bold text-slate-900 text-lg">最近 7 天</h3>
            </div>
            <select className="text-xs bg-slate-100 font-bold rounded-lg px-3 py-2 text-slate-600 outline-none border-transparent">
                <option>7 天</option>
                <option>30 天</option>
                <option>半年</option>
            </select>
        </div>
        <div className="h-56 w-full bg-white pt-4">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_UA_DATA} margin={{top: 10, right: 0, left: 0, bottom: 0}}>
                <defs>
                <linearGradient id="colorUa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} dy={10} />
                <YAxis hide domain={['dataMin - 50', 'dataMax + 50']} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -5px rgba(0,0,0,0.1)'}} 
                  itemStyle={{color: '#0f766e', fontWeight: 'bold'}}
                  labelStyle={{color: '#64748b', fontSize: '12px', marginBottom: '4px'}}
                />
                <Area type="monotone" dataKey="value" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorUa)" />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </Card>

      <div className="flex justify-between items-center mb-4 px-1">
        <h3 className="font-bold text-slate-800">历史记录</h3>
        <Button size="sm" variant="secondary" className="gap-1">
          <Plus size={14} /> 补录
        </Button>
      </div>

      <div className="space-y-3 pb-8">
        {[
            { val: 375, status: 'Normal', label: '正常', date: '今天, 8:00', tag: '空腹' },
            { val: 410, status: 'High', label: '偏高', date: '昨天, 8:30', tag: '餐后' },
            { val: 425, status: 'High', label: '偏高', date: '周一, 9:00', tag: '空腹' },
        ].map((item, idx) => (
            <Card key={idx} className="flex justify-between items-center py-4">
                <div className="flex gap-4 items-center">
                    <div className={`w-1 h-10 rounded-full ${item.status === 'Normal' ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                    <div>
                        <div className="text-xs text-slate-400 font-medium mb-0.5">{item.date} • {item.tag}</div>
                        <div className="font-bold text-xl text-slate-900 tracking-tight">{item.val} <span className="text-xs font-normal text-slate-400">µmol/L</span></div>
                    </div>
                </div>
                <Chip label={item.label} status={item.status as any} />
            </Card>
        ))}
      </div>
    </ScrollArea>
  );
};

const PatientAICoach = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [activeQuery, setActiveQuery] = useState<string | null>(null);

  const handleAsk = async (topic: 'diet' | 'medication' | 'lifestyle') => {
    setLoading(true);
    setActiveQuery(topic);
    setResponse(null);
    const context = "男性，45岁，尿酸420，服用别嘌醇100mg。大脚趾经常发作。";
    const result = await generateHealthAdvice(context, topic);
    setResponse(result);
    setLoading(false);
  };

  return (
    <ScrollArea className="px-5 pt-2">
      <AppHeader title="AI 顾问" transparent />
      
      <div className="mb-8 mt-4 text-center">
        <div className="w-20 h-20 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-[2rem] mx-auto mb-4 flex items-center justify-center shadow-lg shadow-teal-200/50 rotate-3">
            <Activity className="text-white" size={36} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">今天有什么可以帮您？</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-[240px] mx-auto">基于您的健康数据，为您提供个性化的痛风管理建议。</p>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-8">
        <Button variant="outline" className="justify-start px-5 bg-white border-slate-200 h-14" fullWidth onClick={() => handleAsk('diet')} disabled={loading}>
          <div className="p-1.5 bg-orange-100 text-orange-600 rounded-lg mr-2"><Utensils size={18} /></div>
          <span className="flex-1 text-left">这顿饭能吃吗？获取饮食建议</span>
          <ChevronRight size={16} className="text-slate-300" />
        </Button>
        <Button variant="outline" className="justify-start px-5 bg-white border-slate-200 h-14" fullWidth onClick={() => handleAsk('medication')} disabled={loading}>
          <div className="p-1.5 bg-purple-100 text-purple-600 rounded-lg mr-2"><Pill size={18} /></div>
          <span className="flex-1 text-left">忘记吃药怎么办？用药咨询</span>
          <ChevronRight size={16} className="text-slate-300" />
        </Button>
        <Button variant="outline" className="justify-start px-5 bg-white border-slate-200 h-14" fullWidth onClick={() => handleAsk('lifestyle')} disabled={loading}>
          <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg mr-2"><Zap size={18} /></div>
          <span className="flex-1 text-left">如何预防下次发作？生活建议</span>
          <ChevronRight size={16} className="text-slate-300" />
        </Button>
      </div>

      {loading && (
        <div className="flex flex-col items-center gap-4 py-8">
           <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
           <p className="text-slate-400 text-xs">AI 正在思考中...</p>
        </div>
      )}

      {response && (
        <div className="animate-fade-in-up">
           <Card className="bg-gradient-to-b from-teal-50 to-white border-teal-100 shadow-md">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-teal-100/50">
                <div className="w-6 h-6 rounded-full bg-teal-500 flex items-center justify-center">
                    <Activity size={12} className="text-white" />
                </div>
                <span className="font-bold text-sm text-teal-800">AI 建议</span>
            </div>
            <p className="text-slate-700 text-sm leading-7 whitespace-pre-wrap">
                {response}
            </p>
           </Card>
           <div className="mt-4 flex justify-end">
             <button onClick={() => setResponse(null)} className="text-slate-400 text-xs font-medium">清除对话</button>
           </div>
        </div>
      )}
    </ScrollArea>
  );
};

const PatientDiet = ({ onBack }: { onBack: () => void }) => {
    return (
        <ScrollArea className="px-5 pt-2">
             <AppHeader title="食物库" onBack={onBack} transparent />
             <div className="relative mb-6">
                 <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
                 <input 
                    type="text" 
                    placeholder="搜索食物 (如: 海鲜, 豆制品)..." 
                    className="w-full pl-11 pr-4 py-3 bg-white rounded-2xl shadow-sm border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                 />
                 <button className="absolute right-3 top-2.5 p-1 bg-slate-100 rounded-lg text-slate-500">
                    <Camera size={18} />
                 </button>
             </div>

             <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
                {['全部', '肉类', '海鲜', '蔬菜', '水果', '饮品'].map((c, i) => (
                    <button key={c} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${i === 0 ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                        {c}
                    </button>
                ))}
             </div>

             <SectionHeader title="常见查询" />
             <div className="space-y-3">
                 {[
                     { name: '三文鱼', purine: 'High', label: '避免', cal: 206, icon: '🐟' },
                     { name: '鸡胸肉', purine: 'Medium', label: '适量', cal: 165, icon: '🍗' },
                     { name: '菠菜', purine: 'Medium', label: '适量', cal: 23, icon: '🥬' },
                     { name: '低脂牛奶', purine: 'Low', label: '安全', cal: 42, icon: '🥛' },
                     { name: '啤酒', purine: 'High', label: '避免', cal: 43, icon: '🍺' },
                 ].map((food, i) => (
                     <Card key={i} className="flex justify-between items-center py-4">
                         <div className="flex items-center gap-4">
                             <div className="text-3xl w-10 text-center">{food.icon}</div>
                             <div>
                                 <div className="font-bold text-slate-800">{food.name}</div>
                                 <div className="text-xs text-slate-400 font-medium">{food.cal} 千卡 / 100g</div>
                             </div>
                         </div>
                         <Chip 
                            label={food.label} 
                            status={food.purine === 'High' ? 'Avoid' : food.purine === 'Medium' ? 'Moderate' : 'Safe'} 
                         />
                     </Card>
                 ))}
             </div>
        </ScrollArea>
    )
}

const PatientTasks = ({ onBack }: { onBack: () => void }) => {
    const [tasks, setTasks] = useState(INITIAL_TASKS);
    
    const toggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const totalPoints = tasks.filter(t => t.completed).reduce((acc, t) => acc + t.points, 0);

    return (
        <ScrollArea className="px-5 pt-2">
            <AppHeader title="任务与奖励" onBack={onBack} transparent />
            
            <Card className="bg-gradient-to-r from-orange-400 to-pink-500 text-white border-none shadow-lg mb-8">
               <div className="flex justify-between items-center">
                  <div>
                      <p className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">当前积分</p>
                      <h2 className="text-4xl font-bold">{totalPoints}</h2>
                  </div>
                  <div className="h-14 w-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                      <Trophy size={28} className="text-yellow-200" fill="currentColor" />
                  </div>
               </div>
               <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-medium">
                  <span>距离下一级还差 150 分</span>
                  <button className="bg-white text-orange-500 px-3 py-1 rounded-full font-bold">兑换商城</button>
               </div>
            </Card>

            <SectionHeader title="今日任务" />
            <div className="space-y-3">
                {tasks.map(task => (
                    <Card 
                        key={task.id} 
                        onClick={() => toggleTask(task.id)}
                        className={`transition-all duration-300 ${task.completed ? 'bg-slate-50 border-transparent opacity-80' : 'border-slate-100'}`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                task.completed ? 'bg-teal-500 border-teal-500' : 'border-slate-300'
                            }`}>
                                {task.completed && <CheckCircle size={14} className="text-white" />}
                            </div>
                            <div className="flex-1">
                                <div className={`font-bold text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                    {task.title}
                                </div>
                                <div className="text-xs text-slate-400 mt-0.5">+{task.points} 积分</div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
            
            <SectionHeader title="我的成就" className="mt-8" />
            <div className="grid grid-cols-3 gap-3">
                {[1,2,3].map(i => (
                    <div key={i} className="flex flex-col items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                            <Trophy size={18} className="text-yellow-600" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-600">打卡达人</span>
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
};

const PatientChat = () => {
    return (
        <ScrollArea className="px-5 pt-2 flex flex-col h-full">
            <AppHeader title="李医生" transparent />
            
            <div className="flex-1 space-y-4 py-4">
                <div className="flex justify-center">
                    <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded-full">今天 09:30</span>
                </div>
                
                {/* Doctor Msg */}
                <div className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                        <img src="https://picsum.photos/100/100?2" alt="Doc" />
                    </div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
                        <p className="text-sm text-slate-700">张先生，我看您最近的尿酸控制得不错，继续保持。有没有什么不适？</p>
                    </div>
                </div>

                {/* User Msg */}
                <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-teal-100 overflow-hidden flex-shrink-0">
                         <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Me" />
                    </div>
                    <div className="bg-teal-500 p-3 rounded-2xl rounded-tr-none shadow-md shadow-teal-500/10">
                        <p className="text-sm text-white">谢谢李医生。目前感觉良好，偶尔大脚趾有点隐痛，是不是因为昨晚吃了火锅？</p>
                    </div>
                </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-slate-100 p-3 -mx-5 flex gap-2 items-center">
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-full"><Plus size={24}/></button>
                <input 
                    className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="发消息..."
                />
                <button className="p-2 bg-teal-500 text-white rounded-full shadow-lg shadow-teal-500/30 hover:bg-teal-600">
                    <Send size={18} />
                </button>
            </div>
        </ScrollArea>
    )
}

const PatientMeds = ({ onBack }: { onBack: () => void }) => {
    const [meds, setMeds] = useState(INITIAL_MEDS);

    const takeMed = (id: string) => {
        setMeds(meds.map(m => m.id === id ? {...m, taken: true} : m));
    }

    return (
        <ScrollArea className="px-5 pt-2">
            <AppHeader title="用药提醒" onBack={onBack} transparent />
            
            <SectionHeader title="今日药物" />
            <div className="space-y-4">
                {meds.map(med => (
                    <Card key={med.id} className="flex justify-between items-center p-5">
                        <div className="flex gap-4 items-center">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${med.taken ? 'bg-slate-100 text-slate-400' : 'bg-purple-100 text-purple-600'}`}>
                                <Pill size={24} />
                            </div>
                            <div>
                                <h3 className={`font-bold ${med.taken ? 'text-slate-400' : 'text-slate-800'}`}>{med.name}</h3>
                                <p className="text-xs text-slate-500 mt-0.5">{med.dosage} • {med.frequency}</p>
                            </div>
                        </div>
                        {med.taken ? (
                            <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                                <CheckCircle size={14}/> 已服用
                            </span>
                        ) : (
                            <Button size="sm" onClick={() => takeMed(med.id)}>
                                打卡
                            </Button>
                        )}
                    </Card>
                ))}
            </div>

            <Button variant="outline" fullWidth className="mt-6 border-dashed border-slate-300 text-slate-400">
                <Plus size={16} /> 添加药物
            </Button>
        </ScrollArea>
    )
}

const PatientKnowledge = ({ onBack }: { onBack: () => void }) => {
    const categories = ['全部', '病因', '药物', '饮食', '运动'];
    const [activeCat, setActiveCat] = useState('全部');

    return (
        <ScrollArea className="px-5 pt-2">
            <AppHeader title="知识库" onBack={onBack} transparent />
            
            <SegmentedControl options={categories} selected={activeCat} onChange={setActiveCat} />
            
            <div className="mt-6 space-y-4">
                {[1,2,3].map(i => (
                    <Card key={i} className="p-0 overflow-hidden group cursor-pointer">
                        <div className="h-40 bg-slate-200 relative overflow-hidden">
                            <img 
                                src={`https://picsum.photos/400/200?random=${i+10}`} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                alt=""
                            />
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                专家讲解
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-slate-800 mb-2 leading-snug">痛风患者为什么不能喝啤酒？专家深度解析嘌呤代谢机制</h3>
                            <div className="flex justify-between items-center text-xs text-slate-400">
                                <span className="flex items-center gap-1"><Clock size={12}/> 8 分钟视频</span>
                                <span>2.3k 次观看</span>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </ScrollArea>
    )
}

const PatientProfile = ({ onSwitchRole }: { onSwitchRole: () => void }) => {
    return (
        <ScrollArea className="px-5 pt-2 bg-[#F2F4F7]">
            <div className="bg-white rounded-b-3xl -mx-5 px-5 pb-8 pt-4 shadow-sm mb-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="h-20 w-20 bg-slate-100 rounded-full overflow-hidden border-4 border-slate-50 shadow-inner">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full" />
                    </div>
                    <div>
                        <h2 className="font-bold text-2xl text-slate-900">张伟</h2>
                        <p className="text-sm text-slate-500 font-medium">ID: 88219 • 痛风病史 3 年</p>
                    </div>
                </div>
                <div className="flex gap-4">
                     <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center">
                         <p className="text-xs text-slate-400 font-bold uppercase mb-1">目标尿酸</p>
                         <p className="text-lg font-bold text-slate-800">360</p>
                     </div>
                     <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center">
                         <p className="text-xs text-slate-400 font-bold uppercase mb-1">已连续记录</p>
                         <p className="text-lg font-bold text-slate-800">12 天</p>
                     </div>
                </div>
            </div>

            <div className="space-y-3">
                {[
                    {icon: Pill, label: '我的处方'},
                    {icon: Zap, label: '连接设备'},
                    {icon: Bell, label: '通知设置', badge: true},
                    {icon: Lock, label: '隐私与权限'}
                ].map((item, i) => (
                    <Card key={i} className="flex items-center justify-between py-4" onClick={() => {}}>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
                                <item.icon size={18} />
                            </div>
                            <span className="font-bold text-sm text-slate-700">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                             {item.badge && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                             <ChevronRight size={16} className="text-slate-300" />
                        </div>
                    </Card>
                ))}
            </div>

            <Button variant="secondary" fullWidth onClick={onSwitchRole} className="mt-8 mb-4">
                切换到医生端 (演示)
            </Button>
            
            <p className="text-center text-[10px] text-slate-400 pb-6">v1.2.0 Build 2024</p>
        </ScrollArea>
    );
};
import { Bell, Lock } from 'lucide-react';


// --- Main Component ---

export const PatientApp = ({ onSwitchRole }: { onSwitchRole: () => void }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');

  const tabs = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'records', label: '记录', icon: FileText },
    { id: 'coach', label: 'AI顾问', icon: Activity },
    { id: 'chat', label: '咨询', icon: MessageCircle },
    { id: 'me', label: '我的', icon: User },
  ];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setCurrentScreen(id);
  };

  const handleNavigate = (screen: string) => {
      setCurrentScreen(screen);
      // Reset tab if navigating away from main tabs
      if (!tabs.find(t => t.id === screen)) {
          // keep active tab highlighted or logic to clear it
      }
  };

  const renderScreen = () => {
      switch(currentScreen) {
          case 'home': return <PatientHome onNavigate={handleNavigate} />;
          case 'records': return <PatientRecords />;
          case 'coach': return <PatientAICoach />;
          case 'chat': return <PatientChat />;
          case 'me': return <PatientProfile onSwitchRole={onSwitchRole} />;
          
          // Sub-screens
          case 'attack': return <PatientAttackLog onBack={() => handleNavigate('home')} />;
          case 'diet': return <PatientDiet onBack={() => handleNavigate('home')} />;
          case 'water': return <PatientWater onBack={() => handleNavigate('home')} />;
          case 'meds': return <PatientMeds onBack={() => handleNavigate('home')} />;
          case 'knowledge': return <PatientKnowledge onBack={() => handleNavigate('home')} />;
          case 'tasks': return <PatientTasks onBack={() => handleNavigate('home')} />;
          
          default: return <PatientHome onNavigate={handleNavigate} />;
      }
  }

  return (
    <AppContainer>
      {renderScreen()}
      {/* Hide bottom nav on detail screens to feel more native/immersive */}
      {['home', 'records', 'coach', 'chat', 'me'].includes(currentScreen) && (
          <BottomNav tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </AppContainer>
  );
};