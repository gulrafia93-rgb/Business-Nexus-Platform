import React, { useState, useEffect } from 'react';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, ArrowRightLeft, 
  RefreshCw, DollarSign, ShieldCheck, CheckCircle2, Clock, XCircle, Send
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

interface Transaction {
  id: string;
  amount: number;
  type: 'Deposit' | 'Withdraw' | 'Transfer' | 'Funding Deal';
  sender: string;
  receiver: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export const PaymentPage: React.FC = () => {
  const { user } = useAuth();
  
  // Wallet Balances State mapped dynamically by user identifier
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem(`nexus_balance_${user?.id}`);
    if (saved) return Number(saved);
    // Initial capital based on roles: Investors have more initial cash for deployment
    return user?.role === 'investor' ? 250000 : 15000;
  });

  // Transaction Ledger State
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(`nexus_ledger_${user?.id}`);
    if (saved) return JSON.parse(saved);
    
    // Default initial mockup ledger records
    return [
      { id: 'tx-101', amount: 5000, type: 'Deposit', sender: 'External Bank Account', receiver: user?.name || 'User', date: '2026-06-12', status: 'Completed' },
      { id: 'tx-102', amount: 1200, type: 'Withdraw', sender: user?.name || 'User', receiver: 'HBL Account', date: '2026-06-14', status: 'Completed' },
    ];
  });

  // Modal forms states for action simulations
  const [activeModal, setActiveModal] = useState<'deposit' | 'withdraw' | 'transfer' | 'funding' | null>(null);
  const [formAmount, setFormAmount] = useState<string>('');
  const [targetEntity, setTargetEntity] = useState<string>('');

  // Sync balances and ledger data instantly to local storage
  useEffect(() => {
    if (user?.id) {
      localStorage.setItem(`nexus_balance_${user.id}`, balance.toString());
      localStorage.setItem(`nexus_ledger_${user.id}`, JSON.stringify(transactions));
    }
  }, [balance, transactions, user]);

  // Handle Action Operations
  const executeTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(formAmount);
    
    if (isNaN(amountNum) || amountNum <= 0) {
      window.alert('Please enter a valid amount.');
      return;
    }

    if ((activeModal === 'withdraw' || activeModal === 'transfer' || activeModal === 'funding') && amountNum > balance) {
      window.alert('Insufficient wallet balance to process this request.');
      return;
    }

    let newTx: Transaction = {
      id: `tx-${Date.now().toString().slice(-4)}`,
      amount: amountNum,
      type: 'Deposit',
      sender: 'External Source',
      receiver: user?.name || 'User',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed'
    };

    if (activeModal === 'deposit') {
      setBalance(prev => prev + amountNum);
      newTx.type = 'Deposit';
      newTx.sender = 'Visa / MasterCard Gateway';
    } else if (activeModal === 'withdraw') {
      setBalance(prev => prev - amountNum);
      newTx.type = 'Withdraw';
      newTx.sender = user?.name || 'User';
      newTx.receiver = 'Linked Business Bank Wire';
    } else if (activeModal === 'transfer' || activeModal === 'funding') {
      setBalance(prev => prev - amountNum);
      newTx.type = activeModal === 'funding' ? 'Funding Deal' : 'Transfer';
      newTx.sender = user?.name || 'User';
      newTx.receiver = targetEntity || 'Target Account Ledger';
    }

    setTransactions(prev => [newTx, ...prev]);
    setFormAmount('');
    setTargetEntity('');
    setActiveModal(null);
    window.alert('Transaction secure execution token compiled successfully!');
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'Completed': return <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs flex items-center gap-1 py-0.5"><CheckCircle2 size={12}/> Completed</Badge>;
      case 'Pending': return <Badge className="bg-amber-50 text-amber-700 border border-amber-200 text-xs flex items-center gap-1 py-0.5"><Clock size={12}/> Pending</Badge>;
      default: return <Badge className="bg-rose-50 text-rose-700 border border-rose-200 text-xs flex items-center gap-1 py-0.5"><XCircle size={12}/> Failed</Badge>;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Page Heading Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <ShieldCheck className="text-primary-600" size={26} /> Financial Vault & Deals Settlement
        </h1>
        <p className="text-sm text-gray-500">Stripe & PayPal compliant clearing terminal for escrow deployments.</p>
      </div>

      {/* Stripe-Styled Main Credit Dashboard Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Wallet Balance Display Card */}
        <Card className="lg:col-span-1 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden border border-slate-800">
          <div className="absolute right-[-20px] bottom-[-20px] text-white/5 pointer-events-none">
            <Wallet size={160} />
          </div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">Available Nexus Balance</span>
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
              <Wallet size={20} className="text-indigo-300" />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-3xl font-black tracking-tight flex items-baseline">
              <span className="text-xl font-medium text-indigo-300 mr-1">$</span>
              {balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h2>
            <p className="text-[11px] text-indigo-200/60 flex items-center gap-1 pt-1">
              <ShieldCheck size={12} className="text-emerald-400" /> Secure Node Node Ledger Verified
            </p>
          </div>
        </Card>

        {/* Action Controls Interface Panel */}
        <Card className="lg:col-span-2 bg-white border border-gray-200 p-6 rounded-2xl flex flex-col justify-center gap-4">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Vault Liquidity Operations</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button onClick={() => setActiveModal('deposit')} className="flex flex-col items-center justify-center py-4 bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-xl transition-all gap-1.5 h-auto">
              <ArrowDownLeft size={22} className="text-emerald-600" />
              <span className="text-xs font-bold">Deposit Cash</span>
            </Button>
            <Button onClick={() => setActiveModal('withdraw')} className="flex flex-col items-center justify-center py-4 bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-xl transition-all gap-1.5 h-auto">
              <ArrowUpRight size={22} className="text-blue-600" />
              <span className="text-xs font-bold">Withdraw Wire</span>
            </Button>
            <Button onClick={() => setActiveModal('transfer')} className="flex flex-col items-center justify-center py-4 bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-xl transition-all gap-1.5 h-auto">
              <ArrowRightLeft size={22} className="text-amber-600" />
              <span className="text-xs font-bold">Transfer Balance</span>
            </Button>
            
            {/* Conditional execution rendering block based on role context */}
            <Button 
              onClick={() => setActiveModal('funding')} 
              disabled={user?.role !== 'investor'}
              className={`flex flex-col items-center justify-center py-4 rounded-xl transition-all gap-1.5 h-auto text-white shadow-sm ${user?.role === 'investor' ? 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'}`}
            >
              <Send size={22} className={user?.role === 'investor' ? 'text-indigo-200' : 'text-gray-400'} />
              <span className="text-xs font-bold">Deploy Fund Deal</span>
            </Button>
          </div>
        </Card>
      </div>

      {/* Interactive Action Overlay Modal Simulator Section */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <Card className="bg-white border border-gray-200 p-5 rounded-2xl max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <h3 className="font-bold text-base text-gray-900 capitalize flex items-center gap-1.5">
                <RefreshCw size={18} className="text-primary-600 animate-spin-slow" /> {activeModal} Gateway Terminal
              </h3>
              <button onClick={() => setActiveModal(null)} className="text-gray-400 hover:text-gray-600 font-bold text-sm">✕</button>
            </div>

            <form onSubmit={executeTransaction} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Enter Amount ($)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><DollarSign size={16}/></div>
                  <input 
                    type="number" 
                    required 
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-gray-50 border border-gray-200 pl-8 pr-3 py-2 rounded-xl text-sm focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>
              </div>

              {(activeModal === 'transfer' || activeModal === 'funding') && (
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1">
                    {activeModal === 'funding' ? 'Select Target Startup Company' : 'Recipient Account Identifier / Email'}
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={targetEntity}
                    onChange={(e) => setTargetEntity(e.target.value)}
                    placeholder={activeModal === 'funding' ? 'e.g., Nexus AI Labs' : 'e.g., receiver@nexus.com'}
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setActiveModal(null)} className="w-1/2 py-2 rounded-xl text-xs font-semibold">Cancel</Button>
                <Button type="submit" className="w-1/2 bg-slate-900 hover:bg-slate-800 text-white text-xs py-2 rounded-xl font-bold">Process Wire</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Transaction Records Audit Ledger Table */}
      <Card className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-sm text-gray-800">Cryptographic Transaction Ledger Logs</h3>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">PCI-DSS Mock Stream</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider font-semibold">
                <th className="p-3">Reference ID</th>
                <th className="p-3">Type</th>
                <th className="p-3">Origin / Sender</th>
                <th className="p-3">Destination / Receiver</th>
                <th className="p-3">Date Stamp</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs text-gray-700 font-medium">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3 font-mono text-gray-400">#{tx.id}</td>
                  <td className="p-3 font-bold text-gray-900">{tx.type}</td>
                  <td className="p-3 text-gray-500">{tx.sender}</td>
                  <td className="p-3 text-gray-500">{tx.receiver}</td>
                  <td className="p-3 text-gray-400">{tx.date}</td>
                  <td className={`p-3 text-right font-bold text-sm ${tx.type === 'Deposit' ? 'text-emerald-600' : 'text-gray-900'}`}>
                    {tx.type === 'Deposit' ? '+' : '-'} ${tx.amount.toLocaleString()}
                  </td>
                  <td className="p-3 flex justify-center">{getStatusIcon(tx.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

    </div>
  );
};