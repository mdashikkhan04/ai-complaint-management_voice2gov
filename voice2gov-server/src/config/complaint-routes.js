"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROUTES = void 0;
exports.ROUTES = [
    {
        category: 'road',
        keywords: ['road', 'pothole', 'potholes', 'road broken', 'street'],
        recipientEmail: process.env.CITYCORP_ROAD_EMAIL || 'citycorp-roads@city.gov.bd',
        template: 'road'
    },
    {
        category: 'electricity',
        keywords: ['electricity', 'power', 'no electricity', 'power cut', 'loadshedding', 'transformer'],
        recipientEmail: process.env.DESCO_EMAIL || 'desco@desco.gov.bd',
        template: 'electricity'
    },
    {
        category: 'water',
        keywords: ['water', 'no water', 'tap', 'pipe burst', 'water supply'],
        recipientEmail: process.env.WATER_EMAIL || 'oiasa@water.gov.bd',
        template: 'water'
    },
    {
        category: 'garbage',
        keywords: ['garbage', 'trash', 'waste', 'dustbin', 'garbage collection'],
        recipientEmail: process.env.CITYCORP_GARBAGE_EMAIL || 'citycorp-garbage@city.gov.bd',
        template: 'garbage'
    },
    {
        category: 'drainage',
        keywords: ['drain', 'drainage', 'blocked drain', 'drain overflow', 'sewer'],
        recipientEmail: process.env.CITYCORP_DRAIN_EMAIL || 'citycorp-drainage@city.gov.bd',
        template: 'drainage'
    }
];
