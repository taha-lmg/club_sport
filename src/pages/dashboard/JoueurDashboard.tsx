
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, DollarSign, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const JoueurDashboard = () => {
  // Mock data for player dashboard
  const myTeams = [
    { id: 1, name: 'Senior Football Team', sport: 'Football', role: 'Striker' },
  ];

  const upcomingMatches = [
    { 
      id: 1, 
      teamA: 'Senior Football Team', 
      teamB: 'City United', 
      date: '2023-05-20', 
      time: '15:00', 
      location: 'Main Field' 
    },
    { 
      id: 3, 
      teamA: 'Senior Football Team', 
      teamB: 'Riverside FC', 
      date: '2023-05-27', 
      time: '16:00', 
      location: 'Away Field' 
    },
  ];

  const payments = [
    { 
      id: 1, 
      description: 'Annual Membership', 
      amount: '€120', 
      date: '2023-04-15', 
      status: 'Completed' 
    },
    { 
      id: 2, 
      description: 'Equipment Fee', 
      amount: '€45', 
      date: '2023-04-30', 
      status: 'Pending' 
    },
  ];

  return (
    <MainLayout title="Player Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Teams</CardTitle>
            <Users className="h-5 w-5 text-sport-blue" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myTeams.map((team) => (
                <div key={team.id} className="p-3 bg-gray-50 rounded-md">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium">{team.name}</p>
                    <Badge variant="outline">{team.sport}</Badge>
                  </div>
                  <p className="text-sm text-gray-500">Role: {team.role}</p>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2"
                onClick={() => location.href = '/equipes'}
              >
                Browse Teams to Join
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Matches</CardTitle>
            <Calendar className="h-5 w-5 text-sport-green" />
          </CardHeader>
          <CardContent>
            {upcomingMatches.length > 0 ? (
              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <div key={match.id} className="p-3 bg-gray-50 rounded-md">
                    <p className="font-medium">
                      {match.teamA} vs {match.teamB}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(match.date).toLocaleDateString()} • {match.time}
                    </p>
                    <p className="text-sm text-gray-500">
                      {match.location}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming matches</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recent Payments</CardTitle>
            <DollarSign className="h-5 w-5 text-sport-red" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments.map((payment) => (
                <div key={payment.id} className="p-3 bg-gray-50 rounded-md">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{payment.description}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(payment.date).toLocaleDateString()}
                      </p>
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
                  <div className="mt-1">
                    <Badge variant={payment.status === 'Completed' ? 'default' : 'outline'}>
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2"
                onClick={() => location.href = '/paiements'}
              >
                View All Payments
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Profile</CardTitle>
          <User className="h-5 w-5 text-sport-purple" />
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-gray-50 rounded-md">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div>
                <h3 className="font-bold text-lg">Thomas Martin</h3>
                <p className="text-gray-500">Player since January 2023</p>
                <div className="mt-2">
                  <Badge>Football</Badge>
                </div>
              </div>
              <Button 
                className="mt-4 sm:mt-0"
                onClick={() => location.href = '/profile'}
              >
                Edit Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default JoueurDashboard;
