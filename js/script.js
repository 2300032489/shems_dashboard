function calculateAndUpdate() {
    // Get input values
    const tvHours = parseFloat(document.getElementById('tvHours').value);
    const tvPower = parseFloat(document.getElementById('tvPower').value);
    const ovenHours = parseFloat(document.getElementById('ovenHours').value);
    const ovenPower = parseFloat(document.getElementById('ovenPower').value);
    const electricityRate = parseFloat(document.getElementById('electricityRate').value);
    
    // Calculate energy consumption (kWh per day)
    const tvEnergyBefore = (tvHours * tvPower) / 1000;
    const ovenEnergyBefore = (ovenHours * ovenPower) / 1000;
    
    // Apply SHEMS savings percentages (research findings: 25% TV, 30% Oven)
    const tvSavingsPercent = 0.25;
    const ovenSavingsPercent = 0.30;
    
    const tvEnergyAfter = tvEnergyBefore * (1 - tvSavingsPercent);
    const ovenEnergyAfter = ovenEnergyBefore * (1 - ovenSavingsPercent);
    
    // Calculate savings
    const tvSavingsKwh = tvEnergyBefore - tvEnergyAfter;
    const ovenSavingsKwh = ovenEnergyBefore - ovenEnergyAfter;
    const totalSavingsKwh = tvSavingsKwh + ovenSavingsKwh;
    
    // Calculate costs
    const totalEnergyBefore = tvEnergyBefore + ovenEnergyBefore;
    const totalEnergyAfter = tvEnergyAfter + ovenEnergyAfter;
    
    const dailyCostBefore = totalEnergyBefore * electricityRate;
    const dailyCostAfter = totalEnergyAfter * electricityRate;
    const dailySavings = dailyCostBefore - dailyCostAfter;
    
    const monthlyCostBefore = dailyCostBefore * 30;
    const monthlyCostAfter = dailyCostAfter * 30;
    const monthlySavings = monthlyCostBefore - monthlyCostAfter;
    
    const annualCostBefore = dailyCostBefore * 365;
    const annualCostAfter = dailyCostAfter * 365;
    const annualSavings = annualCostBefore - annualCostAfter;
    
    // Calculate total savings percentage
    const totalSavingsPercent = ((totalEnergyBefore - totalEnergyAfter) / totalEnergyBefore * 100);
    
    // Update metric cards
    document.getElementById('tvSavingsMetric').textContent = '25%';
    document.getElementById('ovenSavingsMetric').textContent = '30%';
    document.getElementById('totalSavingsMetric').textContent = totalSavingsPercent.toFixed(1) + '%';
    document.getElementById('annualSavingsMetric').textContent = '₹' + annualSavings.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    // Update chart
    const maxEnergy = Math.max(tvEnergyBefore, ovenEnergyBefore);
    const scale = 250 / maxEnergy;
    
    document.getElementById('bar1').style.height = (tvEnergyBefore * scale) + 'px';
    document.getElementById('bar2').style.height = (tvEnergyAfter * scale) + 'px';
    document.getElementById('bar3').style.height = (ovenEnergyBefore * scale) + 'px';
    document.getElementById('bar4').style.height = (ovenEnergyAfter * scale) + 'px';
    
    document.getElementById('barValue1').textContent = tvEnergyBefore.toFixed(2);
    document.getElementById('barValue2').textContent = tvEnergyAfter.toFixed(2);
    document.getElementById('barValue3').textContent = ovenEnergyBefore.toFixed(2);
    document.getElementById('barValue4').textContent = ovenEnergyAfter.toFixed(2);
    
    // Update table
    document.getElementById('tableTvBefore').textContent = tvEnergyBefore.toFixed(2);
    document.getElementById('tableTvAfter').textContent = tvEnergyAfter.toFixed(2);
    document.getElementById('tableTvSavings').textContent = tvSavingsKwh.toFixed(2) + ' kWh (25%)';
    
    document.getElementById('tableOvenBefore').textContent = ovenEnergyBefore.toFixed(2);
    document.getElementById('tableOvenAfter').textContent = ovenEnergyAfter.toFixed(2);
    document.getElementById('tableOvenSavings').textContent = ovenSavingsKwh.toFixed(2) + ' kWh (30%)';
    
    document.getElementById('tableTotalBefore').textContent = totalEnergyBefore.toFixed(2);
    document.getElementById('tableTotalAfter').textContent = totalEnergyAfter.toFixed(2);
    document.getElementById('tableTotalSavings').textContent = totalSavingsKwh.toFixed(2) + ' kWh (' + totalSavingsPercent.toFixed(1) + '%)';
    
    document.getElementById('tableMonthlyCostBefore').textContent = monthlyCostBefore.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    document.getElementById('tableMonthlyCostAfter').textContent = monthlyCostAfter.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    document.getElementById('tableMonthlySavings').textContent = '₹' + monthlySavings.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    document.getElementById('tableAnnualCostBefore').textContent = annualCostBefore.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    document.getElementById('tableAnnualCostAfter').textContent = annualCostAfter.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    document.getElementById('tableAnnualSavings').textContent = '₹' + annualSavings.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    // Update environmental impact
    const co2Savings = (totalSavingsKwh * 365 * 0.82).toFixed(0);
    document.getElementById('co2Savings').textContent = co2Savings + ' kg';
    document.getElementById('paybackSavings').textContent = '₹' + annualSavings.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Form submission handler
document.getElementById('inputForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAndUpdate();
    // Smooth scroll to results
    document.querySelector('.metrics-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Calculate on page load with default values
calculateAndUpdate();
