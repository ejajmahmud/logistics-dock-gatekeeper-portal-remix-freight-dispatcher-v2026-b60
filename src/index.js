const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'logistics-dock-gatekeeper-portal-remix-freight-dispatcher-v2026-b60',
        category: 'Multi-Vendor Logistics Dock Appointment & Freight Gatekeeper',
        tech: 'TypeScript / Remix & Prisma Container Yard Freight Dispatcher',
        source: 'Bitbucket Web Suite (bitbucket.org/remix-enterprise/freight-dispatcher)',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[logistics-dock-gatekeeper-portal-remix-freight-dispatcher-v2026-b60] Enterprise Service running on port ${PORT}`);
});
