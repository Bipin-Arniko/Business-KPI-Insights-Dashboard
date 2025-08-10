// Company branding data
const companyBranding = {
  bain: { name: 'Bain & Company' },
  google: { name: 'Google' },
  meta: { name: 'Meta' },
  jpmorgan: { name: 'JPMorgan' },
  other: { name: 'Other Company' }
};

function updateCompanyBranding(companyKey) {
  const nameDiv = document.getElementById('companyName');
  const branding = companyBranding[companyKey] || companyBranding['other'];
  if (nameDiv) {
    nameDiv.textContent = branding.name;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setupFilters();
  // Initial render for default company
  fetchKPIs(document.getElementById('companySelect').value);
  createCharts(document.getElementById('yearFilter').value, document.getElementById('categoryFilter').value);

  // Company selector logic
  const companySelect = document.getElementById('companySelect');
  if (companySelect) {
    companySelect.addEventListener('change', (e) => {
      updateCompanyBranding(e.target.value);
      fetchKPIs(e.target.value);
      createCharts(document.getElementById('yearFilter').value, document.getElementById('categoryFilter').value);
    });
  }

  // Update charts when filters change
  document.getElementById('yearFilter').addEventListener('change', () => {
    createCharts(document.getElementById('yearFilter').value, document.getElementById('categoryFilter').value);
  });
  document.getElementById('categoryFilter').addEventListener('change', () => {
    createCharts(document.getElementById('yearFilter').value, document.getElementById('categoryFilter').value);
  });
});

// ...existing code...

// Static realistic KPI data for each company
const companyKPIs = {
  bain: {
    totalSales: 4700000000, // $4.7B (2023 estimate)
    profitMargin: 18.5, // estimated
    activeCustomers: 10000, // estimated
    retentionRate: 90 // estimated
  },

  google: {
    totalSales: 307394000000, // $307.4B (2023)
    profitMargin: 25.0, // 2023
    activeCustomers: 4500000000, // Google users (estimate)
    retentionRate: 92 // estimate
  },
};

// Realistic sample chart data for each company
const chartData = {
  bain: {
    salesTrend: {
      2024: {
        Consulting: [35000, 37000, 39000, 41000, 43000, 45000, 47000, 49000, 51000, 53000, 55000, 57000],
        Services: [20000, 21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000],
        Electronics: [12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000, 21000, 22000, 23000]
      },
      2025: {
        Consulting: [37000, 39000, 41000, 43000, 45000, 47000, 49000, 51000, 53000, 55000, 57000, 59000],
        Services: [21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000],
        Electronics: [13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000, 21000, 22000, 23000, 24000]
      }
    },
    regionalSales: {
      2024: {
        Consulting: [53000, 47000, 39000, 31000],
        Services: [31000, 27000, 23000, 20000],
        Electronics: [23000, 19000, 15000, 12000]
      },
      2025: {
        Consulting: [59000, 55000, 47000, 39000],
        Services: [32000, 30000, 26000, 22000],
        Electronics: [24000, 21000, 17000, 13000]
      }
    }
  },
  google: {
    salesTrend: {
      2024: {
        Electronics: [25000, 27000, 29000, 31000, 33000, 35000, 37000, 39000, 41000, 43000, 45000, 47000],
        Consulting: [18000, 19000, 20000, 21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000],
        Services: [22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000, 33000]
      },
      2025: {
        Electronics: [27000, 29000, 31000, 33000, 35000, 37000, 39000, 41000, 43000, 45000, 47000, 49000],
        Consulting: [19000, 20000, 21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000],
        Services: [23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000, 33000, 34000]
      }
    },
    regionalSales: {
      2024: {
        Electronics: [47000, 41000, 33000, 25000],
        Consulting: [29000, 25000, 21000, 18000],
        Services: [33000, 29000, 25000, 22000]
      },
      2025: {
        Electronics: [49000, 45000, 37000, 27000],
        Consulting: [30000, 27000, 23000, 19000],
        Services: [34000, 31000, 27000, 23000]
      }
    }
  },
  meta: {
    salesTrend: {
      2024: {
        Electronics: [15000, 17000, 19000, 21000, 23000, 25000, 27000, 29000, 31000, 33000, 35000, 37000],
        Consulting: [12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000, 21000, 22000, 23000],
        Services: [20000, 21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000]
      },
      2025: {
        Electronics: [17000, 19000, 21000, 23000, 25000, 27000, 29000, 31000, 33000, 35000, 37000, 39000],
        Consulting: [13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000, 21000, 22000, 23000, 24000],
        Services: [21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000]
      }
    },
    regionalSales: {
      2024: {
        Electronics: [37000, 31000, 23000, 15000],
        Consulting: [23000, 19000, 15000, 12000],
        Services: [31000, 27000, 23000, 20000]
      },
      2025: {
        Electronics: [39000, 35000, 27000, 17000],
        Consulting: [24000, 21000, 17000, 13000],
        Services: [32000, 29000, 25000, 21000]
      }
    }
  },
  jpmorgan: {
    salesTrend: {
      2024: {
        Electronics: [8000, 9000, 10000, 11000, 12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000],
        Consulting: [40000, 41000, 42000, 43000, 44000, 45000, 46000, 47000, 48000, 49000, 50000, 51000],
        Services: [20000, 21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000]
      },
      2025: {
        Electronics: [9000, 10000, 11000, 12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000],
        Consulting: [42000, 43000, 44000, 45000, 46000, 47000, 48000, 49000, 50000, 51000, 52000, 53000],
        Services: [21000, 22000, 23000, 24000, 25000, 26000, 27000, 28000, 29000, 30000, 31000, 32000]
      }
    },
    regionalSales: {
      2024: {
        Electronics: [19000, 15000, 11000, 8000],
        Consulting: [51000, 47000, 43000, 40000],
        Services: [31000, 27000, 23000, 20000]
      },
      2025: {
        Electronics: [20000, 17000, 13000, 9000],
        Consulting: [53000, 49000, 45000, 42000],
        Services: [32000, 29000, 25000, 21000]
      }
    }
  }
};

let kpiData = { ...companyKPIs.bain };

function fetchKPIs(companyKey) {
  kpiData = companyKPIs[companyKey] || companyKPIs.bain;
  updateKPIs();
}

const salesTrendData = {
  2024: {
    Electronics: [12000, 15000, 18000, 20000, 22000, 25000, 27000, 30000, 32000, 35000, 37000, 40000],
    Consulting: [10000, 12000, 14000, 16000, 18000, 20000, 22000, 24000, 26000, 28000, 30000, 32000],
    Services: [8000, 9000, 10000, 11000, 12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000]
  },
  2025: {
    Electronics: [14000, 16000, 20000, 22000, 25000, 27000, 30000, 32000, 35000, 37000, 40000, 42000],
    Consulting: [12000, 14000, 16000, 18000, 20000, 22000, 24000, 26000, 28000, 30000, 32000, 34000],
    Services: [9000, 10000, 11000, 12000, 13000, 14000, 15000, 16000, 17000, 18000, 19000, 20000]
  }
};

const regionalSalesData = {
  2024: {
    Electronics: [40000, 35000, 30000, 25000],
    Consulting: [32000, 28000, 24000, 20000],
    Services: [19000, 17000, 15000, 13000]
  },
  2025: {
    Electronics: [42000, 40000, 37000, 35000],
    Consulting: [34000, 32000, 30000, 28000],
    Services: [20000, 19000, 18000, 17000]
  }
};

const regions = ["Americas", "EMEA", "APAC", "Other"];
const companyCategories = {
  bain: ["Consulting", "Services", "Electronics"],
  google: ["Electronics", "Services", "Consulting"],
  meta: ["Electronics", "Services", "Consulting"],
  jpmorgan: ["Consulting", "Services", "Electronics"]
};
const years = [2024, 2025];

// KPI Animation
function animateValue(id, start, end, duration, decimals = 0) {
  const obj = document.getElementById(id);
  if (end === 'N/A') {
    obj.textContent = 'N/A';
    return;
  }
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.textContent = (progress * (end - start) + start).toFixed(decimals);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function updateKPIs() {
  animateValue('totalSales', 0, kpiData.totalSales, 1000);
  animateValue('profitMargin', 0, kpiData.profitMargin, 1000, 1);
  animateValue('activeCustomers', 0, kpiData.activeCustomers, 1000);
  animateValue('retentionRate', 0, kpiData.retentionRate, 1000, 1);
}

window.addEventListener('DOMContentLoaded', () => {
  updateKPIs();
  setupFilters();
  createCharts(years[0], categories[0]);

  // Company selector logic
  const companySelect = document.getElementById('companySelect');
  if (companySelect) {
    companySelect.addEventListener('change', (e) => {
      updateCompanyBranding(e.target.value);
      fetchKPIs(e.target.value);
    });
    // Initial fetch for default company
    fetchKPIs(companySelect.value);
  }
});

// Chart.js Setup
let salesChart, regionChart;


function createCharts(year, category) {
  const companyKey = document.getElementById('companySelect')?.value || 'bain';
  const salesCtx = document.getElementById('salesChart').getContext('2d');
  const regionCtx = document.getElementById('regionChart').getContext('2d');

  const salesData = chartData[companyKey]?.salesTrend?.[year]?.[category] || [];
  const regionData = chartData[companyKey]?.regionalSales?.[year]?.[category] || [];

  if (salesChart) salesChart.destroy();
  if (regionChart) regionChart.destroy();

  salesChart = new Chart(salesCtx, {
    type: 'line',
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [{
        label: 'Monthly Sales',
        data: salesData,
        borderColor: '#4f8cff',
        backgroundColor: 'rgba(79,140,255,0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#4f8cff',
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      }
    }
  });

  regionChart = new Chart(regionCtx, {
    type: 'bar',
    data: {
      labels: regions,
      datasets: [{
        label: 'Regional Sales',
        data: regionData,
        backgroundColor: [
          '#4f8cff', '#1e293b', '#64748b', '#334155'
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      }
    }
  });
}

// Filter Controls
function setupFilters() {
  const yearSelect = document.getElementById('yearFilter');
  const categorySelect = document.getElementById('categoryFilter');
  const companySelect = document.getElementById('companySelect');

  // Populate years
  yearSelect.innerHTML = '';
  years.forEach(y => {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    yearSelect.appendChild(opt);
  });

  function updateCategories(companyKey) {
    categorySelect.innerHTML = '';
    (companyCategories[companyKey] || []).forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      categorySelect.appendChild(opt);
    });
    categorySelect.value = (companyCategories[companyKey] || [])[0];
  }

  // Initial categories
  updateCategories(companySelect.value);

  yearSelect.value = years[0];

  yearSelect.addEventListener('change', () => {
    createCharts(yearSelect.value, categorySelect.value);
  });
  categorySelect.addEventListener('change', () => {
    createCharts(yearSelect.value, categorySelect.value);
  });
  companySelect.addEventListener('change', () => {
    updateCategories(companySelect.value);
    createCharts(yearSelect.value, categorySelect.value);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  updateKPIs();
  setupFilters();
  createCharts(years[0], categories[0]);
});
