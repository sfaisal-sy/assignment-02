
import './App.css';
import Navbar from './COMPONENTS/NAVBAR/Navbar';
import MyCarousel from './COMPONENTS/CAROUSEL/MyCarousel';
import CategoryCard from './COMPONENTS/CARDS/CATEGORY-CARDS/CategoryCard'
import DealsCard from './COMPONENTS/CARDS/DEALS-CARDS/DealsCard';
import Myfooter from './COMPONENTS/MY-FOOTER/Myfooter';
function App() {
  return (
    <div className="App">
      <Navbar />
      <MyCarousel />
      <CategoryCard />
      <DealsCard />
      <Myfooter />
     
    </div>
  );
}

export default App;
