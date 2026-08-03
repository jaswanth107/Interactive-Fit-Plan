import React from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Shell } from '@/components/layout/Shell';

import Welcome from '@/pages/welcome';
import Assessment from '@/pages/assessment';
import Dashboard from '@/pages/dashboard';
import Meals from '@/pages/meals';
import Workouts from '@/pages/workouts';
import Progress from '@/pages/progress';
import Profile from '@/pages/profile';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Shell>
          <Switch>
            <Route path="/" component={Welcome} />
            <Route path="/assessment" component={Assessment} />
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/meals" component={Meals} />
            <Route path="/workouts" component={Workouts} />
            <Route path="/progress" component={Progress} />
            <Route path="/profile" component={Profile} />
            <Route component={NotFound} />
          </Switch>
        </Shell>
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
