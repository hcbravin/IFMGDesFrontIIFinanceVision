// src/App.js
import { useEffect, useState } from 'react';
import { getData, storeData } from './helper/LocalStorage';
import { v4 as uuidv4 } from 'uuid';
import TransactionForm from './form/TransactionForm';
import TransactionCard from './components/TransactionCard';
import SummaryCards from './components/SummaryCards';
import DoughnutChart from './components/DoughnutChart';
import BarChart from './components/BarChart';
import './App.css';

function loadInitialState() {
    return getData("transactions") || [];
}

function App() {
    const [transactions, setTransactions] = useState(loadInitialState());
    const [filter, setFilter] = useState('TODOS'); // TODOS, ENTRADAS, SAIDAS
    
    // Cálculos financeiros
    const totalEntradas = transactions
        .filter(t => t.tipo === 'Entrada')
        .reduce((acc, t) => acc + t.valor, 0);
    
    const totalSaidas = transactions
        .filter(t => t.tipo === 'Saída')
        .reduce((acc, t) => acc + t.valor, 0);
    
    const saldoTotal = totalEntradas - totalSaidas;
    
    // Agrupamento de despesas por categoria usando reduce
    const despesasPorCategoria = transactions
        .filter(t => t.tipo === 'Saída')
        .reduce((acc, transaction) => {
            const categoria = transaction.categoria;
            const valor = transaction.valor;
            acc[categoria] = (acc[categoria] || 0) + valor;
            return acc;
        }, {});
    
    // Filtro para a lista de transações
    const filteredTransactions = transactions.filter(transaction => {
        if (filter === 'ENTRADAS') return transaction.tipo === 'Entrada';
        if (filter === 'SAIDAS') return transaction.tipo === 'Saída';
        return true;
    });
    
    // Persistência no localStorage
    useEffect(() => {
        storeData("transactions", transactions);
    }, [transactions]);
    
    function handleAddTransaction(transaction) {
        const newTransaction = {
            ...transaction,
            id: uuidv4()
        };
        
        setTransactions(prev => [newTransaction, ...prev]);
    }
    
    function handleDeleteTransaction(id) {
        storeData("backup", transactions);
        setTransactions(prev => prev.filter(t => t.id !== id));
    }
    
    function handleUndo() {
        const backup = getData("backup");
        if (backup) {
            setTransactions(backup);
        }
    }
    
    return (
        <div className="App">
            <header className="app-header">
                <h1>💰 FinanceVision Dashboard</h1>
                <p>Gerencie suas finanças de forma inteligente</p>
            </header>
            
            <main className="app-main">
                <TransactionForm onAddTransaction={handleAddTransaction} />
                
                <SummaryCards 
                    saldo={saldoTotal}
                    totalEntradas={totalEntradas}
                    totalSaidas={totalSaidas}
                />
                
                <div className="charts-grid">
                    <div className="chart-card">
                        <DoughnutChart despesasPorCategoria={despesasPorCategoria} />
                    </div>
                    <div className="chart-card">
                        <BarChart 
                            totalEntradas={totalEntradas}
                            totalSaidas={totalSaidas}
                        />
                    </div>
                </div>
                
                <div className="transactions-section">
                    <div className="transactions-header">
                        <h3>📋 Histórico de Transações</h3>
                        <div className="filter-buttons">
                            <button 
                                className={`filter-btn ${filter === 'TODOS' ? 'active' : ''}`}
                                onClick={() => setFilter('TODOS')}
                            >
                                Todos
                            </button>
                            <button 
                                className={`filter-btn ${filter === 'ENTRADAS' ? 'active' : ''}`}
                                onClick={() => setFilter('ENTRADAS')}
                            >
                                Entradas
                            </button>
                            <button 
                                className={`filter-btn ${filter === 'SAIDAS' ? 'active' : ''}`}
                                onClick={() => setFilter('SAIDAS')}
                            >
                                Saídas
                            </button>
                        </div>
                    </div>
                    
                    <div className="transactions-list">
                        {filteredTransactions.length > 0 ? (
                            filteredTransactions.map(transaction => (
                                <TransactionCard
                                    key={transaction.id}
                                    id={transaction.id}
                                    descricao={transaction.descricao}
                                    valor={transaction.valor}
                                    tipo={transaction.tipo}
                                    categoria={transaction.categoria}
                                    data={transaction.data}
                                    onDelete={handleDeleteTransaction}
                                />
                            ))
                        ) : (
                            <div className="empty-state">
                                <p>📭 Nenhuma transação encontrada</p>
                                <p className="empty-hint">Adicione sua primeira transação acima</p>
                            </div>
                        )}
                    </div>
                    
                    {getData("backup") && (
                        <div className="undo-container">
                            <button className="undo-btn" onClick={handleUndo}>
                                ↩️ Desfazer última exclusão
                            </button>
                        </div>
                    )}

                    
                </div>
                <div className="footnote">
                  Desenvolvido por Henrique Casagrande (2026)
                  <br/>
                  IFMG Sudeste - Desenvolvimento FrontEnd II 
                  <br/>
                  PósGraduação em Desenvolvimento FullStack
                </div>
            </main>
        </div>
    );
}

export default App;