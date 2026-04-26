import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Login from './Components/Login';
import Dashboard from './Components/Dashboard';
import Home from './Components/Home';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Employee from './Components/Employee';
import Category from './Components/Category';
import AddCategory from './Components/AddCategory';
import AddEmployee from './Components/AddEmployee';
import EditEmployee from './Components/EditEmployee';
import Start from './Components/Start';
import Employee_login from './Components/Employee_login';
import EmployeeDetail from './Components/EmployeeDetail';
import PrivateRoute from './Components/PrivateRoute';
import Instructions from './Components/Instructions';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/adminlogin" element={<Login />} />
        <Route path="/employee_login" element={<Employee_login />} />
        <Route path='/employee_detail/:id' element={<EmployeeDetail />} />
        <Route path="/instructions" element={<Instructions />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path='employee' element={<Employee />} />
          <Route path='category' element={<Category />} />
          <Route path='add_category' element={<AddCategory />} />
          <Route path='add_employee' element={<AddEmployee />} />
          <Route path='edit_employee/:id' element={<EditEmployee />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;