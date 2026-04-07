import PropTypes from "prop-types";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AXIS_COLOR = "#fff";
const GRID_COLOR = "rgba(255,255,255,0.1)";

function BarChart({ totalEntradas, totalSaidas }) {
    
    const data = {
        labels: ['Entradas', 'Saídas'],
        datasets: [{
            label: 'Valores (R$)',
            data: [totalEntradas, totalSaidas],
            backgroundColor: ['#2ecc71', '#e74c3c'],
            borderRadius: 8,
            borderWidth: 0,
            barPercentage: 0.6,
            categoryPercentage: 0.8
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                labels: {
                    color: AXIS_COLOR,
                    font: { size: 12 }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `R$ ${context.raw.toFixed(2)}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Valor (R$)',
                    color: AXIS_COLOR
                },
                grid: {
                    color: GRID_COLOR
                },
                ticks: {
                    color: AXIS_COLOR,
                    callback: function(value) {
                        return 'R$ ' + value.toFixed(2);
                    }
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Tipo de Transação',
                    color: AXIS_COLOR
                },
                grid: {
                    display: false
                },
                ticks: {
                    color: AXIS_COLOR,
                    font: { size: 14, weight: 'bold' }
                }
            }
        }
    };

    return (
        <div className="chart-container">
            <h3>Comparativo Entradas vs Saídas</h3>
            <div className="bar-wrapper">
                <Bar data={data} options={options} />
            </div>
        </div>
    );
}

BarChart.propTypes = {
    totalEntradas: PropTypes.number.isRequired,
    totalSaidas: PropTypes.number.isRequired
};

export default BarChart;