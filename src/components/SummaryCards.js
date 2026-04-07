import PropTypes from "prop-types";

function SummaryCards({ saldo, totalEntradas, totalSaidas }) {
    
    const formatMoney = (value) => {
        return `R$ ${value.toFixed(2)}`;
    };

    return (
        <div className="summary-cards">
            <div className="summary-card saldo-card">
                <div className="summary-icon">💰</div>
                <div className="summary-info">
                    <span className="summary-label">Saldo Total</span>
                    <span className={`summary-value ${saldo >= 0 ? 'positive' : 'negative'}`}>
                        {formatMoney(saldo)}
                    </span>
                </div>
            </div>
            
            <div className="summary-card entradas-card">
                <div className="summary-icon">📈</div>
                <div className="summary-info">
                    <span className="summary-label">Total Entradas</span>
                    <span className="summary-value positive">
                        {formatMoney(totalEntradas)}
                    </span>
                </div>
            </div>
            
            <div className="summary-card saidas-card">
                <div className="summary-icon">📉</div>
                <div className="summary-info">
                    <span className="summary-label">Total Saídas</span>
                    <span className="summary-value negative">
                        {formatMoney(totalSaidas)}
                    </span>
                </div>
            </div>
        </div>
    );
}

SummaryCards.propTypes = {
    saldo: PropTypes.number.isRequired,
    totalEntradas: PropTypes.number.isRequired,
    totalSaidas: PropTypes.number.isRequired
};

export default SummaryCards;