import React, { Component } from 'react'

class MyButton extends Component {
  name = 'My Button';
  constructor()
  {
    super();// hala2 l2nou m3moul inheritence badak t3mol super awel star 
    //alert('Created');
  }
  handleClick()
  {
    alert(this.name)
  }
  render() {
    return (
      <button onClick={()=>this.handleClick()} style={{width:'200px'}}>
            {this.props.title}
        </button>
    )
  }
}

export default MyButton;




// import React from 'react'

// export default function MyButton() {
//   return (
//     <div>MyButton</div>
//   )
// }



// step :
// enta la t5la2 component bel react js :
//1-bt5la2 using class
//2- using function
//lezm nzl extension react code snippets : aweta enou   btktob mslan rcc  bt3tik  react class component 

// awel chi bt3mol rcc + enter =>by3tik(  react class component)
//this what happened:
// import React, { Component } from 'react';
// class MyButton extends Component {
//   render() {
//     return (
//       <div>
        
//       </div>( heda hon JSX=> Javascript & XML)
//     );
//   }
// }
// export default MyButton;

// hadaf enou bn3mol your own component  esmou mybutton  badak tst3mlou 10 marat iza badak t8yar bt8yar mara we7di kelou byt8yer + 
//adi e3mlou build la react.js e3mlou build ytla3 online 

// export default class test{} => enta bas iza 3enk bel file mten eports fik t3mol default la we7 bas 
// bas t3mol exports sar fik t3mol import la file wen ma badk w tst3mal li m3mlou exports 

//example:
//App.js:
// function App() {
//   return <h1>Hello</h1>;
// }
// export default App;   // export ONE main thing

//index.js:
// import App from "./App";   // import the default export
// console.log(App);

// hala2 lech mtkoubi bara React =>  import React, { Component } from 'react'
// aya function aw class m7touti default mnk b7aji t7ta jewa
// aweta wen enou fik t8yerla esma mslan =>
// example:
//user.js:
// export default function sayHello() {
//   console.log("Hello!");
// }
// export const age = 22;
// export const country = "Lebanon";

//index.js:import sayHello, { age, country } from "./user";
// sayHello();          // Hello!
// console.log(age);    // 22
// console.log(country);// Lebanon
// momkn msln sayhello t3mla rename bel badak yeh 


//rfc=> react function component
// 3l2at ma3i ana nzlt :ES7+ React/Redux/React-Native snippets extension=>Make sure the author is:dsznajder


// import React from 'react'

// export default function MyButton() {// smha mybutton 3a  esm file 
//   return (
//     <div>MyButton</div>
//   )
// }


// bas t5las mn 3end App.js
//onClick={()=>this.handleClick()} 
// is ma 7ett ()=> bnfaz de8ri bala click de8ri awel ma tft7


//  ma fik tmed edak deamn li class 3ala aya function aw aya propreties bala ma tktob :this
// this.handleClick()
//this.name



// what is the  constructor?
//A constructor is a special method inside a class.
//It runs only one time when the component is created
// constructor()
  // {
  //   super();
  //   alert('Created');
  // }


  // kel mara btchouf  tag 8arib hewi powered by react.js
  //<MyButton title='btn1'/>
  // react.js byn5la2 object mnou 
  //react  heni sarou 3am y3mol crating la object de8ri let x= new mybutton ...



  //<MyButton title='btn1'/>(hala2 enta iza ktbet hk ma byt8yar chi badak t3mol)
  //<button>{this.props.title}</button>
  //Inside the props object, get the value of the property named title( props=> y3ni property)



  //✅ Why do we use {} in React?
  //Because React uses JSX, and JSX allows you to write JavaScript inside HTML, but ONLY when you wrap it with curly braces {}.
  // Think of {} as:
  // 👉 “Switch to JavaScript mode now.

  