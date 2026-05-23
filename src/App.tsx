import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import EntraineurDashboard from "./pages/dashboard/EntraineurDashboard";
import JoueurDashboard from "./pages/dashboard/JoueurDashboard";
import UserProfilePage from "./pages/profile/UserProfilePage";
import EquipeListPage from "./pages/equipe/EquipeListPage";
import AddEquipeForm from "./pages/equipe/AddEquipeForm";
import EquipeDetailPage from "./pages/equipe/EquipeDetailPage";
import MatchListPage from "./pages/match/MatchListPage";
import PaiementPage from "./pages/payment/PaiementPage";
import SportListPage from "./pages/sport/SportListPage";
import AddSportPage from "./pages/sport/AddSportPage";
import SportDetailPage from "./pages/sport/SportDetailPage";
import EditSportPage from "./pages/sport/editsportpage";
import EditUserPage from "./pages/user/EditUserPage";
import UserDetailPage from "./pages/user/UserDetailPage";
import UserListPage from "./pages/user/UserListPage";
import AddUserPage from "./pages/user/AddUserPage";
import EditEquipeForm from "./pages/equipe/editequipe";
import AddMatchPage from "./pages/match/AddMatchPage";
import MatchDetailPage from "./pages/match/MatchDetailPage";
import EditMatchPage from "./pages/match/EditMatchPage";
import StadeListPage from "./pages/stade/StadeListPage";
import StadeDetailPage from "./pages/stade/StadeDetailPage";
import EditStadePage from "./pages/stade/EditStadePage";
import AddStadePage from "./pages/stade/AddStadePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/admin" 
              element={
                <ProtectedRoute requiredRoles={['Admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/entraineur" 
              element={
                <ProtectedRoute requiredRoles={['Entraineur']}>
                  <EntraineurDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/joueur" 
              element={
                <ProtectedRoute requiredRoles={['Joueur']}>
                  <JoueurDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <UserProfilePage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/equipes" 
              element={
                <ProtectedRoute>
                  <EquipeListPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/equipes/add" 
              element={
                <ProtectedRoute requiredRoles={['Admin', 'Entraineur']}>
                  <AddEquipeForm />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/equipes/:id" 
              element={
                <ProtectedRoute>
                  <EquipeDetailPage />
                </ProtectedRoute>
              } 
            />
            <Route path="/equipes/:id/edit" element={<EditEquipeForm />} />
            <Route 
              path="/matches" 
              element={
                <ProtectedRoute>
                  <MatchListPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/paiements" 
              element={
                <ProtectedRoute>
                  <PaiementPage />
                </ProtectedRoute>
              } 
            />
            <Route path="/sports" element={<SportListPage />} />
            <Route path="/sports/add" element={<AddSportPage />} />
            <Route path="/sports/:id" element={<SportDetailPage />} />
            <Route path="/sports/edit/:id" element={<EditSportPage />} />
            <Route path="/users/edit/:id" element={<EditUserPage />} />
            <Route path="/users/:id" element={<UserDetailPage />} />
            <Route path="/users" element={<UserListPage />} />
            <Route path="/users/add" element={<AddUserPage />} />
            <Route path="/matches/add" element={<AddMatchPage />} />
            <Route path="/matches/:id" element={<MatchDetailPage />} />
            <Route path="/matches/:id/edit" element={<EditMatchPage />} />
            <Route path="/stades" element={<StadeListPage />} />
            <Route path="/stades/:id" element={<StadeDetailPage />} />
            <Route path="/stades/add" element={<AddStadePage />} />
            <Route path="/stades/edit/:id" element={<EditStadePage />} />
            
            






            
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
