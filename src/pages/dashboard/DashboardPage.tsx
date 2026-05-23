import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, DollarSign, Users, User, List } from 'lucide-react';
import { getAllEquipes } from '@/services/equipeService';
import { getAllMatches } from '@/services/matchService';
import { getAllUsers } from '@/services/userService';
import { getAllSports } from '@/services/sportService';
import { Equipe } from '@/types/equipe';
import { Match } from '@/types/match';
import { User as UserType } from '@/types/auth';
import { Sport } from '@/types/sport';

const DashboardPage = () => {
  const { isAdmin } = useAuth();
  const [equipes, setEquipes] = useState<Equipe[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [users, setUsers] = useState<UserType[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const equipeData = await getAllEquipes();
        setEquipes(equipeData);

        const matchData = await getAllMatches();
        setMatches(matchData);

        if (isAdmin()) {
          const userData = await getAllUsers();
          setUsers(userData);

          const sportData = await getAllSports();
          setSports(sportData);
        }

        setLoading(false);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isAdmin]);

  const now = new Date();

  const upcomingMatches = matches
    .filter(
      (match) =>
        (match.status === 'UPCOMING' || match.status === 'ONGOING') &&
        new Date(match.date) >= now
    )
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const statsCards = [
    {
      title: 'Total Teams',
      value: equipes.length,
      icon: <Users className="h-8 w-8 text-sport-blue" />,
      color: 'border-sport-blue',
    },
    {
      title: 'Upcoming Matches',
      value: upcomingMatches.length,
      icon: <Calendar className="h-8 w-8 text-sport-green" />,
      color: 'border-sport-green',
    },
    {
      title: 'Members',
      value: users.length,
      icon: <User className="h-8 w-8 text-sport-purple" />,
      color: 'border-sport-purple',
    },
    {
      title: 'Sports',
      value: sports.length,
      icon: <List className="h-8 w-8 text-sport-red" />,
      color: 'border-sport-red',
    },
  ];

  if (loading) {
    return (
      <MainLayout title="Dashboard">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-100 h-32 rounded-lg animate-pulse"></div>
          ))}
        </div>
        <div className="bg-gray-100 h-96 rounded-lg animate-pulse"></div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout title="Dashboard">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Dashboard">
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
            <CardTitle>Upcoming Matches</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingMatches.length > 0 ? (
              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-md"
                  >
                    <div>
                      <p className="font-medium">
                        {match.equipe1Nom || 'Team A'} vs {match.equipe2Nom || 'Team B'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(match.date).toLocaleDateString()} • {match.lieu}
                      </p>
                    </div>
                    <div
                      className={`text-sm font-semibold ${
                        match.status === 'ONGOING'
                          ? 'text-yellow-600'
                          : 'text-sport-blue'
                      }`}
                    >
                      {match.status}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming or ongoing matches</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button
                onClick={() => (location.href = '/matches')}
                className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md font-medium flex items-center"
              >
                <Calendar className="h-4 w-4 mr-2 text-sport-blue" />
                View Match Schedule
              </button>
              <button
                onClick={() => (location.href = '/equipes')}
                className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md font-medium flex items-center"
              >
                <Users className="h-4 w-4 mr-2 text-sport-green" />
                Manage Teams
              </button>
              <button
                onClick={() => (location.href = '/profile')}
                className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md font-medium flex items-center"
              >
                <User className="h-4 w-4 mr-2 text-sport-purple" />
                My Profile
              </button>
              <button
                onClick={() => (location.href = '/paiements')}
                className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-md font-medium flex items-center"
              >
                <DollarSign className="h-4 w-4 mr-2 text-sport-red" />
                Payments
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
