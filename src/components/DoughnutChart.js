import PropTypes from "prop-types";
import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

// Cores vibrantes para as categorias
const CATEGORY_COLORS = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
    '#FF9F40', '#FF6384', '#C9CBCF', '#7CFF6B', '#FF6B6B'
];

function DoughnutChart({ despesasPorCategoria }) {
    
    const labels = Object.keys(despesasPorCategoria);
    const dataValues = Object.values(despesasPorCategoria);
    
    const data = {
        labels: labels,
        datasets: [{
            data: dataValues,
            backgroundColor: CATEGORY_COLORS.slice(0, labels.length),
            borderWidth: 2,
            borderColor: '#172b4d',
            hoverOffset: 10
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#fff',
                    font: {
                        size: 12
                    },
                    padding: 15
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: R$ ${value.toFixed(2)} (${percentage}%)`;
                    }
                }
            }
        }
    };

    if (labels.length === 0) {
        return (
            <div className="chart-empty">
                <p>Nenhuma despesa registrada</p>
                <p className="chart-empty-hint">Adicione despesas para visualizar o gráfico</p>
            </div>
        );
    }

    return (
        <div className="chart-container">
            <h3>Distribuição de Despesas por Categoria</h3>
            <div className="doughnut-wrapper">
                <Doughnut data={data} options={options} />
            </div>
        </div>
    );
}

DoughnutChart.propTypes = {
    despesasPorCategoria: PropTypes.object.isRequired
};

export default DoughnutChart;