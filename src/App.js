import {Component} from "react";
import Home from './Home';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import LoginComponent from './LoginComponent'
import SignUpComponent from "./SignUpComponent";
import RealEstateListComponent from "./RealEstateListComponent"
import RealEstateDetailComponent from "./RealEstateDetailComponent";
import PersonalAccountComponent from "./PersonalAccountComponent";
import HowItWorks from "./HowItWorksComponent";
import SwitchComponent from "./SwitchComponent";
import DashboardAdminComponent from "./DashboardAdminComponent";
class App extends Component {
  render() {
    return (
        <Router>
          <Switch>
            <Route path='/' exact={true} component={Home}/>
            <Route path='/login' exact={true} component={LoginComponent}/>
            <Route path='/signup' component={SignUpComponent}/>
            <Route path='/realestates' exact={true} component={RealEstateListComponent} />
            <Route path='/realestates/:id' exact={true} component={RealEstateDetailComponent} />
            <Route path='/profile' exact={true} component={PersonalAccountComponent} />
            <Route path='/help' exact={true} component={HowItWorks} />
            <Route path="/switch" component={SwitchComponent} />
             <Route path="/dashboard-admin" component={DashboardAdminComponent} />
          </Switch>
        </Router>
    );
  }
  
}
export default App;