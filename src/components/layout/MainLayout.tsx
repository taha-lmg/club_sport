
import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/auth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Home,
  Users,
  Calendar,
  DollarSign,
  LogOut,
  User,
  List,
  Menu,
  X
} from 'lucide-react';

interface MainLayoutProps {
  children: ReactNode;
  title: string;
}

interface NavItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  roles?: UserRole[];
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, title }) => {
  const { authState, logout, isAdmin, isEntraineur, isJoueur } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems: NavItem[] = [
    {
      title: 'Dashboard',
      icon: <Home className="h-5 w-5" />,
      href: '/dashboard',
    },
    {
      title: 'Teams',
      icon: <Users className="h-5 w-5" />,
      href: '/equipes',
    },
    {
      title: 'Matches',
      icon: <Calendar className="h-5 w-5" />,
      href: '/matches',
    },
    {
      title: 'Users',
      icon: <Users className="h-5 w-5" />,
      href: '/users',
      roles: ['Admin'],
    },
    {
      title: 'Sports',
      icon: <List className="h-5 w-5" />,
      href: '/sports',
      roles: ['Admin'],
    },
    {
      title: 'Stadiums',
      icon: <List className="h-5 w-5" />,
      href: '/stades',
      roles: ['Admin'],
    },
    {
      title: 'My Profile',
      icon: <User className="h-5 w-5" />,
      href: '/profile',
    },
  ];

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || (authState.user && item.roles.includes(authState.user.role))
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Mobile sidebar toggle */}
      <div className="fixed top-4 left-4 z-40 md:hidden">
        <Button variant="outline" size="icon" onClick={toggleSidebar}>
          {isSidebarOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r transition-transform duration-300 ease-in-out md:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-center border-b px-6">
          <h1 className="text-xl font-bold text-sport-blue">Sports Club</h1>
        </div>

        <div className="flex flex-col justify-between h-[calc(100%-4rem)]">
          <nav className="px-4 py-6">
            <ul className="space-y-1">
              {filteredNavItems.map((item) => (
                <li key={item.href}>
                  <Button
                    variant={location.pathname === item.href ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start",
                      location.pathname === item.href
                        ? "bg-sport-blue hover:bg-sport-blue text-white"
                        : "hover:bg-gray-100"
                    )}
                    onClick={() => navigate(item.href)}
                  >
                    {item.icon}
                    <span className="ml-3">{item.title}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Avatar>
                  <AvatarFallback>
                    {authState.user ? getInitials(authState.user.name) : 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-3">
                  <p className="text-sm font-medium">{authState.user?.name}</p>
                  <p className="text-xs text-gray-500">{authState.user?.role}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="hover:text-red-600"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div
        className={cn(
          "flex-1 transition-all duration-300 ease-in-out",
          isSidebarOpen ? "md:ml-64" : ""
        )}
      >
        <header className="sticky top-0 z-20 bg-white border-b h-16 flex items-center px-6 shadow-sm">
          <h1 className="text-xl font-semibold">{title}</h1>
        </header>
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
