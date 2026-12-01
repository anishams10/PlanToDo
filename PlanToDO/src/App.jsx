
import Header from './components/Header';
import Card from './components/Card';
import Input from './components/Input';
import ToDoContainer from './components/ToDoContainer';

function App() {

  return (
    <div className="App bg-[#B2ADE8] p-4 md:p-16 md:py-20" >
      <div className='bg-white flex flex-col gap-6 p-8 md:p-16 rounded-lg shadow-lg'>
        <Header />


        <div className='flex justify-between gap-4 flex-nowrap overflow-x-auto md:flex-wrap text-center'>
           <Card bgColor={'#FFF1E5'} titlebgcolor={'#493321'} title={"02:00 PM"} subtitle={'Local Time'} desc={"Tiruchirapalli"} />
           <Card bgColor={'#E9F4FF'} titlebgcolor={'#12303B'} title={"29°C"} subtitle={'Weather'} desc={"Partly cloudy"} />
           <Card bgColor={'#E8F6EC'} titlebgcolor={'#275E36'} title={"25 Nov"} subtitle={"Today's Date"} desc={"Tuesday"} /> 
        </div>

       <div>
         <ToDoContainer />
       </div>

      </div>
      

    </div>
  )
}

export default App
