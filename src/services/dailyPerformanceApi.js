import axios from 'axios';

const API = axios.create({
    baseURL: 'https://oratrics-maths-dashboard-backend.onrender.com/dailyPerformance',
});

export const getDailyPerformance = () =>
    API.get('/daily-performance');


export const getPastActivities = () =>
    API.get('/past-activities');

export const getRecentActivities = () =>
    API.get('/recent-activities');