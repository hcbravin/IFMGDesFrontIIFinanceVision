import { useState } from 'react';
import PropTypes from "prop-types";

const CATEGORIAS = [
    'Alimentação', 'Transporte', 'Moradia', 'Lazer', 
    'Saúde', 'Educação', 'Salário', 'Investimentos', 
    'Compras', 'Outros'
];

const TIPOS = ['Entrada', 'Saída'];

const INITIAL_VALUES = {
    descricao: "",
    valor: "",
    tipo: "Entrada",
    categoria: CATEGORIAS[0]
};

function TransactionForm({ onAddTransaction }) {
    const [formData, setFormData] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState({});

    function handleChange(event) {
        const { name, value } = event.target;
        
        let processedValue = value;
        
        // Validação para o campo valor
        if (name === 'valor') {
            const numValue = parseFloat(value);
            if (value !== '' && (numValue < 0 || isNaN(numValue))) {
                setErrors(prev => ({ ...prev, valor: 'Valor deve ser positivo' }));
            } else {
                setErrors(prev => ({ ...prev, valor: '' }));
            }
            processedValue = value;
        }
        
        setFormData(prev => ({
            ...prev,
            [name]: processedValue
        }));
    }

    function validateForm() {
        const newErrors = {};
        
        if (!formData.descricao.trim()) {
            newErrors.descricao = 'Descrição é obrigatória';
        }
        
        if (!formData.valor) {
            newErrors.valor = 'Valor é obrigatório';
        } else if (parseFloat(formData.valor) <= 0) {
            newErrors.valor = 'Valor deve ser maior que zero';
        }
        
        if (!formData.categoria) {
            newErrors.categoria = 'Selecione uma categoria';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit() {
        if (!validateForm()) return;
        
        const dataAtual = new Date().toLocaleDateString('pt-BR');
        
        const newTransaction = {
            ...formData,
            valor: parseFloat(formData.valor),
            data: dataAtual
        };
        
        onAddTransaction(newTransaction);
        setFormData(INITIAL_VALUES);
    }

    return (
        <div className="form-container">
            <h2>Nova Transação</h2>
            
            <div className="form-row">
                <div className="form-group full-width">
                    <label>Descrição</label>
                    <input
                        type="text"
                        name="descricao"
                        placeholder="Ex: Supermercado, Salário, etc."
                        value={formData.descricao}
                        onChange={handleChange}
                        className={errors.descricao ? 'error' : ''}
                    />
                    {errors.descricao && <span className="error-message">{errors.descricao}</span>}
                </div>
            </div>
            
            <div className="form-row">
                <div className="form-group">
                    <label>Tipo</label>
                    <select
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleChange}
                    >
                        {TIPOS.map(tipo => (
                            <option key={tipo} value={tipo}>{tipo}</option>
                        ))}
                    </select>
                </div>
                
                <div className="form-group">
                    <label>Categoria</label>
                    <select
                        name="categoria"
                        value={formData.categoria}
                        onChange={handleChange}
                        className={errors.categoria ? 'error' : ''}
                    >
                        {CATEGORIAS.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    {errors.categoria && <span className="error-message">{errors.categoria}</span>}
                </div>
                
                <div className="form-group">
                    <label>Valor (R$)</label>
                    <input
                        type="number"
                        name="valor"
                        step="0.01"
                        min="0.01"
                        placeholder="0,00"
                        value={formData.valor}
                        onChange={handleChange}
                        className={errors.valor ? 'error' : ''}
                    />
                    {errors.valor && <span className="error-message">{errors.valor}</span>}
                </div>
            </div>
            
            <div className="center-button">
                <button
                    className="add-btn"
                    type="button"
                    onClick={handleSubmit}
                >
                    + Adicionar Transação
                </button>
            </div>
        </div>
    );
}

TransactionForm.propTypes = {
    onAddTransaction: PropTypes.func.isRequired
};

export default TransactionForm;