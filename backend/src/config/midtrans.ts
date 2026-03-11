const midtransClient = require('midtrans-client');

import dotenv from 'dotenv';
dotenv.config();

export const snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY as string,
    clientKey: process.env.MIDTRANS_CLIENT_KEY as string
});