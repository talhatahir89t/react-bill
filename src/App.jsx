import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useContext } from 'react';
import { MyContext } from './context/MyProvider.jsx';
import StageOne from './components/StageONe.jsx';
import StageTwo from './components/StageTwo.jsx';

const App = () => {
  const context = useContext(MyContext)
  return (
   <>
     <div className="wrapper">
       <div className="center-wrapper">
        <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSR00mI9mYsxc4CrVbJXMregTRujzr0z29xQ&s"  />
         <h1>Who pays the bill?</h1>
         {context.stage === 1 ? <StageOne /> : <StageTwo />}
       </div>
      </div>
    </>
  );
};

export default App;




