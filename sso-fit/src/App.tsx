import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import GoalSettings from './components/GoalSettings';
import UserInfoInput from './components/UserInfoInput';
import SupplementsAndFood from './components/SupplementsAndFood';
import WorkoutRoutines from './components/WorkoutRoutines';
import Recording from './components/Recording';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={GoalSettings} />
        <Route path="/user-info" component={UserInfoInput} />
        <Route path="/supplements" component={SupplementsAndFood} />
        <Route path="/workouts" component={WorkoutRoutines} />
        <Route path="/recording" component={Recording} />
      </Switch>
    </Router>
  );
};

export default App;