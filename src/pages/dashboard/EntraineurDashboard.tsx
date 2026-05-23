
import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const EntraineurDashboard = () => {
  // Mock data for coach dashboard
  const myTeams = [
    { id: 1, name: 'Senior Football Team', playersCount: 18, sport: 'Football' },
    { id: 2, name: 'Junior Basketball', playersCount: 12, sport: 'Basketball' },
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
      id: 2, 
      teamA: 'Junior Basketball', 
      teamB: 'Stars Academy', 
      date: '2023-05-22', 
      time: '14:30', 
      location: 'Indoor Court' 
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

  const recentResults = [
    { 
      id: 1, 
      teamA: 'Senior Football Team', 
      teamB: 'Northside FC', 
      scoreA: 3, 
      scoreB: 1, 
      date: '2023-05-10' 
    },
    { 
      id: 2, 
      teamA: 'Junior Basketball', 
      teamB: 'Youth Academy', 
      scoreA: 68, 
      scoreB: 72, 
      date: '2023-05-08' 
    },
  ];

  return (
    <MainLayout title="Coach Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Teams</CardTitle>
            <Users className="h-5 w-5 text-sport-blue" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myTeams.map((team) => (
                <div key={team.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">{team.name}</p>
                    <p className="text-sm text-gray-500">{team.sport} • {team.playersCount} players</p>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => location.href = `/equipes/${team.id}`}
                    className="bg-sport-blue hover:bg-blue-600"
                  >
                    Manage
                  </Button>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2"
                onClick={() => location.href = '/equipes'}
              >
                View All Teams
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recent Results</CardTitle>
            <Calendar className="h-5 w-5 text-sport-green" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentResults.map((match) => (
                <div key={match.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">
                      {match.teamA} vs {match.teamB}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(match.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-lg font-semibold">
                    {match.scoreA} - {match.scoreB}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Matches</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingMatches.map((match) => (
              <div key={match.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium">
                    {match.teamA} vs {match.teamB}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(match.date).toLocaleDateString()} • {match.time} • {match.location}
                  </p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => location.href = `/matches/${match.id}`}
                >
                  Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default EntraineurDashboard;
