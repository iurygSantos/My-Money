/**
 * Home — My Money
 * Página principal: Header + SummaryCards + TransactionsTable + NewTransactionModal
 * Design: Dark Finance Dashboard, verde esmeralda #00b37e, fundo #121214
 */
import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { SummaryCards } from '@/components/SummaryCards';
import { TransactionsTable } from '@/components/TransactionsTable';
import { NewTransactionModal } from '@/components/NewTransactionModal';
import { transactions as initialTransactions, type Transaction } from '@/lib/data';

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalIncome, totalExpense, total } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    return {
      totalIncome: income,
      totalExpense: expense,
      total: income - expense,
    };
  }, [transactions]);

  function handleAddTransaction(transaction: Omit<Transaction, 'id'>) {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#121214' }}>
      {/* Header with extra bottom padding to allow cards to overlap */}
      <div style={{ backgroundColor: '#1d1d1d', paddingBottom: '2rem sm:pb-16' }}>
        <Header onNewTransaction={() => setIsModalOpen(true)} />
      </div>

      {/* Summary Cards overlap the header bottom */}
      <SummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        total={total}
      />

      {/* Transactions table */}
      <TransactionsTable transactions={transactions} />

      {/* Modal */}
      <NewTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}
