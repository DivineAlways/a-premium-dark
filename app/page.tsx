'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';

const TradingDashboard = () => {
  const data = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Stock Price',
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        backgroundColor: 'rgba(75,192,192,1)',
        borderColor: 'rgba(75,192,192,1)',
      },
    ],
  };

  const options = {
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'white',
        },
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'white',
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: 'white',
        },
      },
    },
    elements: {
      point: {
        radius: 0,
      },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="text-3xl font-bold text-white mb-6">Trading Dashboard</h1>
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Real-Time Chart</h2>
        <Line data={data} options={options} />
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-semibold text-white">Portfolio Value</h3>
          <p className="text-white text-2xl">$12,345.67</p>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-4">
          <h3 className="text-lg font-semibold text-white">Daily Change</h3>
          <p className="text-white text-2xl text-green-500">+3.45%</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TradingDashboard;