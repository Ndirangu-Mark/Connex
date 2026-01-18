Chart.register(window['chartjs-plugin-annotation']); // Register the annotation plugin

const ctx = document.getElementById('incomeChart').getContext('2d');

const incomeChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thur', 'Fri'],
    datasets: [{
      label: '',
      data: [350, 750, 620, 800, 950],
      borderColor: '#4A90E2',
      backgroundColor: 'rgba(255, 255, 255, 1)',
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 5,
      pointBackgroundColor: '#4A90E2',
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => `$${context.raw}`
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        max: 1000,
        ticks: {
          stepSize: 200,
          callback: value => `$${value}`
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  }
});

// Loading screen
// Simulate loading process
window.addEventListener("load", function() {
  const loader = document.getElementById("loading-screen");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1000);
});