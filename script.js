/* ============================================
   SHARED JAVASCRIPT - Alberta Electricity Dashboard
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Initialize expandable sections
    initializeExpandables();

    // Wait for Chart.js to be loaded, then initialize charts
    if (typeof Chart !== 'undefined') {
        initializeCharts();
    } else {
        // If Chart.js hasn't loaded yet, try again after a delay
        setTimeout(function() {
            if (typeof Chart !== 'undefined') {
                initializeCharts();
            }
        }, 500);
    }
});

// Initialize all expandable sections on the page
function initializeExpandables() {
    const expandableHeaders = document.querySelectorAll('.expandable-header');
    expandableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content && content.classList.contains('expandable-content')) {
                content.classList.toggle('active');
            }
        });
    });
}

// Initialize all charts on the page
function initializeCharts() {
    // Chart.js configuration
    const chartConfig = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#000000',
                    font: { size: 12, family: "'Segoe UI', 'Helvetica Neue', sans-serif" },
                    padding: 15
                }
            }
        },
        scales: {
            x: {
                ticks: { 
                    color: '#000000',
                    font: { size: 11 }
                },
                grid: { color: '#e0e0e0' }
            },
            y: {
                ticks: { 
                    color: '#000000',
                    font: { size: 11 }
                },
                grid: { color: '#e0e0e0' },
                beginAtZero: true
            }
        }
    };

    // Waterfall Chart
    const waterfallCtx = document.getElementById('waterfallChart');
    if (waterfallCtx) {
        new Chart(waterfallCtx, {
            type: 'bar',
            data: {
                labels: ['Urban Baseline', 'Add Rural', 'Add Indigenous', 'Add Density', 'Final with Income'],
                datasets: [{
                    label: 'Burden (%)',
                    data: [0.74, 1.04, 1.30, 1.23, 1.20],
                    backgroundColor: ['#0066cc', '#999999', '#cccccc', '#e6e6e6', '#0066cc'],
                    borderColor: '#000000',
                    borderWidth: 1
                }]
            },
            options: { ...chartConfig }
        });
    }

    // Comparison Chart
    const comparisonCtx = document.getElementById('comparisonChart');
    if (comparisonCtx) {
        new Chart(comparisonCtx, {
            type: 'bar',
            data: {
                labels: ['Annual Cost ($)', 'As % of Income'],
                datasets: [
                    {
                        label: 'Urban ($50k household)',
                        data: [370, 0.74],
                        backgroundColor: '#0066cc',
                        borderColor: '#000000',
                        borderWidth: 1
                    },
                    {
                        label: 'Rural ($50k household)',
                        data: [650, 1.30],
                        backgroundColor: '#999999',
                        borderColor: '#000000',
                        borderWidth: 1
                    }
                ]
            },
            options: { ...chartConfig }
        });
    }

    // Income Effect Chart
    const incomeCtx = document.getElementById('incomeChart');
    if (incomeCtx) {
        new Chart(incomeCtx, {
            type: 'line',
            data: {
                labels: ['$40k', '$50k', '$60k', '$70k', '$80k'],
                datasets: [{
                    label: 'Burden %',
                    data: [1.50, 1.35, 1.20, 1.05, 0.90],
                    borderColor: '#0066cc',
                    backgroundColor: 'rgba(0, 102, 204, 0.05)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0066cc',
                    pointBorderColor: '#000000',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    borderWidth: 2
                }]
            },
            options: { ...chartConfig }
        });
    }

    // Model Progression Chart
    const modelCtx = document.getElementById('modelProgressChart');
    if (modelCtx) {
        new Chart(modelCtx, {
            type: 'line',
            data: {
                labels: ['Stage 1\n(Rural Only)', 'Stage 2\n(+ Indigenous)', 'Stage 3\n(+ Density)', 'Stage 4\n(+ Income)'],
                datasets: [{
                    label: 'Explanation %',
                    data: [38.5, 55.0, 60.0, 66.0],
                    borderColor: '#0066cc',
                    backgroundColor: 'rgba(0, 102, 204, 0.05)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0066cc',
                    pointBorderColor: '#000000',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    borderWidth: 2
                }]
            },
            options: { ...chartConfig }
        });
    }

    // Distribution Chart
    const distributionCtx = document.getElementById('distributionChart');
    if (distributionCtx) {
        new Chart(distributionCtx, {
            type: 'bar',
            data: {
                labels: ['0-0.5%', '0.5-1%', '1-1.5%', '1.5-2%', '2%+'],
                datasets: [{
                    label: 'Number of Communities',
                    data: [45, 120, 140, 80, 30],
                    backgroundColor: '#0066cc',
                    borderColor: '#000000',
                    borderWidth: 1
                }]
            },
            options: { ...chartConfig }
        });
    }

    // Subgroup Chart
    const subgroupCtx = document.getElementById('subgroupChart');
    if (subgroupCtx) {
        new Chart(subgroupCtx, {
            type: 'bar',
            data: {
                labels: ['Urban', 'Rural', 'Indigenous'],
                datasets: [{
                    label: 'Average Burden %',
                    data: [0.74, 1.33, 1.89],
                    backgroundColor: ['#0066cc', '#999999', '#666666'],
                    borderColor: '#000000',
                    borderWidth: 1
                }]
            },
            options: { ...chartConfig }
        });
    }
}

// Download helper function
function downloadFile(filename, content, type = 'text/plain') {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:' + type + ';charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// Download CSV helper
function downloadCSV(filename, csvContent) {
    downloadFile(filename, csvContent, 'text/csv');
}
