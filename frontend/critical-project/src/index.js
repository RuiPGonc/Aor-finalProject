//import './index.css';
//import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter as Router } from 'react-router-dom';
import { Route, Routes } from "react-router-dom";
// pages
import Registration from './pages/Registration/Registration';
import AccountValidation from './pages/AccountValidation/AccountValidation';
import Welcome from './pages/Welcome/Welcome';
import Recovery from './pages/Recovery/Recovery';
import NewPassword from './pages/NewPassword/NewPassword';
import Home from './pages/Home/Home';
import PersonalPage from './pages/PersonalArea/PersonalPage';
import FindProject from './pages/FindProject/FindProject';
import CreateProject from './pages/CreateProject/CreateProject';
import FindContest from './pages/FindContest/FindContest';
import CreateContest from './pages/CreateContest/CreateContest';
import Chatbox from './pages/Chatbox/Chatbox';
import ProjectChatbox from './pages/ProjectChatbox/ProjectChatbox';
import ProjectPage from './pages/ProjectPage/ProjectPage';
import Incidents from './pages/IncidentsPage/Incidents';
import ProjectPlanification from './pages/ProjectPlanification/ProjectPlanification';
import ShowTask from './pages/ShowTask/ShowTask';
import EditTask from './pages/EditTask/EditTask';
import CreateTask from './pages/CreateTask/CreateTask';
import ContestPage from './pages/ContestPage/ContestPage';
import CreateNewPassword from './pages/NewPassword/NewPassword'


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route index element={<App />} />
        <Route path="/registration" element={<Registration />}/>
        <Route path="/accountValidation/:registrationToken" element={<AccountValidation />} />
        <Route path="/newPasswordValidation/:urlInfo" element={<CreateNewPassword />} />
        <Route path="/welcome" element={<Welcome />}/>
        <Route path="/recovery" element={<Recovery />}/>
        <Route path="/newpassword" element={<NewPassword />} />
        <Route path="/home" element={<Home />} />
        {/* <Route path="/personal-page" element={<PersonalPage />} /> */}
        <Route path="/personal-page/:page_userId" element={<PersonalPage />} />
     
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/project-page" element={<ProjectPage />} />
        <Route path="/project-page/:urlInfo" element={<ProjectPage />} />
        <Route path="/find-project" element={<FindProject />} />
     
        <Route path="/chatbox" element={<Chatbox/>} />
        <Route path="/chatbox/:userId_chat" element={<Chatbox/>} />
        <Route path="/incidents/:projectId" element={<Incidents />} />
        <Route path="/project-chatbox/:projectId" element={<ProjectChatbox />} />
     
        <Route path="/project-planification/:projectId" element={<ProjectPlanification />} />
        <Route path="/project-task/project/:projectId/task/:taskId" element={<ShowTask/>} />
        <Route path="/project-task-edit/project/:projectId/task/:taskId" element={<EditTask/>} />
        <Route path="/project-task-create/:projectId" element={<CreateTask/>} />
        {/* <Route path="/contest-page" element={<ContestPage />} /> */}
     
        <Route path="/create-contest" element={<CreateContest />} />
        <Route path="/contest-page/:contestId" element={<ContestPage />} />
        <Route path="/contest-page/:contestId/:apply" element={<ContestPage />} />
        <Route path="/find-contest" element={<FindContest />} />
        

      </Routes>
    </Router>
  </React.StrictMode>
);

reportWebVitals();