import './App.css';
import MyButton from './MyButton'
import PatientInfo from './PatientInfo'
import CarCard from './CarCard'

function App() {
  return (
    <div className="App">
      Track / MEAN with Rony Rizk
      <MyButton title='btn1'/>
      <MyButton title='btn2'/>
      <MyButton title='btn3'/>
      <MyButton title='btn4'/>
      <MyButton title='btn5'/>  

      <CarCard imageUrl='https://cdn.pixabay.com/photo/2024/07/13/07/40/cars-8891625_1280.jpg' />

      <PatientInfo 
        name='Izabelle'
        dob='2000-01-03'
        imageUrl='https://cdn.pixabay.com/photo/2022/04/26/10/29/wheel-chair-7158030_1280.jpg' 
      />
      <PatientInfo 
        name='Lara'
        dob='1989-01-03'
        imageUrl='https://cdn.pixabay.com/photo/2024/01/11/06/27/ai-generated-8500905_960_720.jpg' 
      />
    </div>
  );
}

export default App;

// m7i klchi  import './App.css'; l2nou mst3mla class mnou 
// fik t3mol run => npm start btchouf package.json

 
// bas t3mol npm start awel chi  by3ti localhost:3000 lech => mst3mlin  express server to serve index.html li 3endk yeh ma wara2 kweles heda 3am sir  
// function App() {
//   return (
//     <div className="App">
//       Track / MEAN with Rony Rizk
//         </div>
//   );
// }

// export default App;

// tyb n7na 3ena 3ena index.html 3enda reference la index.js bas kafi 3al haki mafi script??
// hala2 enta bas t3mol inspect btl2i hewi 3mal chi 
// <script defer src="/static/js/main.234afc.bundle.js"></script>
// bas iza btrou7 btchou bel index.html mafi chi hk 
// y3ni npm start mou bas el3at express server 3al localhost:3000 de8ri zre3et entry esma =>// <script defer src="/static/js/main.234afc.bundle.js"></script>
//chou bundle.js ??
// y3ni n7na wa2et bet3mol npm start brou7 b3yet  "react-scripts start"(package.json) hydi chou bt3mol bytl3 3ala kl javascript li 3endak hon  ad ma 3endak file js => 
// b7eton deman 2 file javascript =>akid btre2a mrtab ch8ltou mouhm =>w  n5la2 file esmou bundle.js w b7tou bel html 


// 3endak index.html :
//<div id="root"></div>
//This is an empty box in the page.
//React needs a place to draw your app

//index.js:
//ReactDOM.createRoot(...)
//This prepares React to start controlling that div

//const root = ReactDOM.createRoot(...);
//Take control of this div. Everything inside it will be React components

//root.render(<App />)
//Draw the App component inside the root div.( b7et klchi bel component bel div draw it )

//what is <App />?
//It represents the code inside App.js
//function App() {}

//What does import App from './App'; represent?
//Bring the App component from the App.js file.


// hala2 3endk badi est3mal MyButton:
//import MyButton(l2nou default ) from './MyButton'
//<MyButton title='btn1'/> ( bsta st3mla hk ad ma badak title bas esm )


// kif 3mlt tag button 5las react fhm li browser be class aw function


