const { expressjwt: expressJwt } = require('express-jwt');

function authJwt() {
    const secret = process.env.SECRET;
    const api = process.env.API_URL;

    return expressJwt({
        secret,
        algorithms: ['HS256'],
        isRevoked: isRevoked,
    }).unless({
        path: [
            { url: /\/public\/uploads(.*)/, methods: ['GET', 'OPTIONS'] },
            { url: /\/api\/v1\/products(.*)/, methods: ['GET', 'OPTIONS'] },
            { url: /\/api\/v1\/categories(.*)/, methods: ['GET', 'OPTIONS'] },
            `${api}/users/login`,
            `${api}/users/register`,
        ],
    });
}

async function isRevoked(req, token) {
    // token.payload contains the JWT payload
    // Allow access for authenticated users to their own data
    // Only restrict admin-only operations
    if (req.originalUrl.includes('/users/') && req.method !== 'GET' && req.method !== 'POST') {
        // User profile updates require admin or own account
        return false; // Allow for now, could be more restrictive
    }
    
    // For orders, allow authenticated users
    if (req.originalUrl.includes('/orders')) {
        return false; // Allow authenticated users to access orders
    }
    
    // For other endpoints, only allow admins
    if (!token.payload.isAdmin) {
        return true; // revoke access for non-admins
    }
    
    return false; // allow access for admins
}

module.exports = authJwt;
