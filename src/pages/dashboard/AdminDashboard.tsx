
import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, DollarSign, List } from 'lucide-react';

// Mock data for admin dashboard
const AdminDashboard = () => {
  const [loading, setLoading] = useState(false);
  
  // Stats cards with demo data
  const statsCards = [
    {
      title: 'Total Users',
      value: 124,
      icon: <Users className="h-8 w-8 text-sport-blue" />,
      color: 'border-sport-blue',
    },
    {
      title: 'Total Teams',
      value: 16,
      icon: <Users className="h-8 w-8 text-sport-green" />,
      color: 'border-sport-green',
    },
    {
      title: 'Total Events',
      value: 42,
      icon: <Calendar className="h-8 w-8 text-sport-purple" />,
      color: 'border-sport-purple',
    },
    {
      title: 'Revenue',
      value: '€8,245',
      icon: <DollarSign className="h-8 w-8 text-sport-red" />,
      color: 'border-sport-red',
    },
  ];

  // Mock activity log
  const activityLog = [
    { id: 1, action: 'User Pierre Dupont created a new team', time: '2 hours ago' },
    { id: 2, action: 'Admin updated payment details', time: '5 hours ago' },
    { id: 3, action: 'New member Jean Martin joined', time: '1 day ago' },
    { id: 4, action: 'Match result updated by coach', time: '1 day ago' },
    { id: 5, action: 'New sports category added', time: '3 days ago' },
  ];

  // Recent payments
  const recentPayments = [
    { id: 1, user: 'Sophie Leclerc', amount: '€120', status: 'Completed', date: '2023-05-15' },
    { id: 2, user: 'Michel Bernard', amount: '€85', status: 'Pending', date: '2023-05-14' },
    { id: 3, user: 'Laura Petit', amount: '€240', status: 'Completed', date: '2023-05-12' },
    { id: 4, user: 'Thomas Dubois', amount: '€95', status: 'Failed', date: '2023-05-10' },
  ];

  return (
    <MainLayout title="Admin Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {statsCards.map((stat) => (
          <Card key={stat.title} className={`border-t-4 ${stat.color}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityLog.map((activity) => (
                <div key={activity.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPayments.map((payment) => (
                <div key={payment.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">{payment.user}</p>
                    <p className="text-sm text-gray-500">{payment.date}</p>
                  </div>
                  <div className={`text-sm font-semibold ${
                    payment.status === 'Completed' 
                      ? 'text-green-600' 
                      : payment.status === 'Failed' 
                      ? 'text-red-600' 
                      : 'text-yellow-600'
                  }`}>
                    {payment.amount}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
