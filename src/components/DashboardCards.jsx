import React from 'react';

const cardsData = [
  { title: 'Employees', count: 128, bg: 'bg-blue-500' },
  { title: 'Departments', count: 8, bg: 'bg-indigo-500' },
  { title: 'Roles', count: 5, bg: 'bg-purple-500' },
  { title: 'Attendance Today', count: 112, bg: 'bg-green-500' },
  { title: 'Leaves Pending', count: 3, bg: 'bg-red-500' },
  { title: 'Payroll', count: 1, bg: 'bg-yellow-500' },
];

const DashboardCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
    {cardsData.map((card) => (
      <div
        key={card.title}
        className={`rounded-xl shadow-lg p-6 text-white ${card.bg}`}
      >
        <h3 className="text-lg font-medium mb-2">{card.title}</h3>
        <p className="text-3xl font-bold">{card.count}</p>
      </div>
    ))}
  </div>
);

export default DashboardCards;
