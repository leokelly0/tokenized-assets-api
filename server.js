const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const assets = [
  {
    id: 'ast-1',
    name: 'London Residential SPV 1',
    assetType: 'Real Estate',
    jurisdiction: 'UK',
    tokenSymbol: 'LON1',
    annualYield: 0.065,
    status: 'Open for Investment'
  },
  {
    id: 'ast-2',
    name: 'European Private Credit Fund A',
    assetType: 'Private Credit',
    jurisdiction: 'EU',
    tokenSymbol: 'EPC-A',
    annualYield: 0.082,
    status: 'Closed'
  }
];

app.use(express.static('public'));

app.get('/api/assets', (req, res) => {
  res.json(assets);
});

app.get('/api/assets/:id', (req, res) => {
  const asset = assets.find(a => a.id === req.params.id);
  if (!asset) return res.status(404).json({ error: 'Asset not found' });
  res.json(asset);
});

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});