import PropTypes from "prop-types";

function TransactionCard({ id, descricao, valor, tipo, categoria, data, onDelete }) {
    
    const estiloValor = {
        color: tipo === 'Entrada' ? '#2ecc71' : '#e74c3c',
        fontWeight: 'bold',
        fontSize: '1.1rem'
    };

    const tipoIcon = tipo === 'Entrada' ? '↑' : '↓';

    function handleDelete() {
        onDelete(id);
    }

    return (
        <div className="transaction-card">
            <div className="card-content">
                <div className="card-header">
                    <span className="card-category">{categoria}</span>
                    <button className="delete-btn" onClick={handleDelete}>✕</button>
                </div>
                <div className="card-description">{descricao}</div>
                <div className="card-footer">
                    <span className="card-date">{data}</span>
                    <span className="card-value" style={estiloValor}>
                        {tipoIcon} R$ {Number(valor).toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );
}

TransactionCard.propTypes = {
    id: PropTypes.string.isRequired,
    descricao: PropTypes.string.isRequired,
    valor: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    tipo: PropTypes.oneOf(['Entrada', 'Saída']).isRequired,
    categoria: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
    onDelete: PropTypes.func.isRequired
};

export default TransactionCard;