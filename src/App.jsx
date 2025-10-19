import Copyright from './Public/Copyright';
import Footer from './Public/Footer';
import Header from './Public/Header';
import Social from './Public/Social';
import Cards from './assets/UI/Cards';
import Plans from './assets/UI/Plans';
import Project from './assets/UI/Project';
import Work from './assets/UI/Work';


const App = () => {
  return (
    <div>
      <Header/>
      <Cards/>
      <Work/>
      <Project/>
      <Plans/>
      <Footer/>
      <Social/>
      <Copyright/>
    </div>
  )
}

export default App