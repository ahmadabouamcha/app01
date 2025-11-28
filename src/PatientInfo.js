// i need you to create a class based component in react js that shows the patient informaation like image ,name ,date of birth


import React, { Component } from "react";

class PatientInfo extends Component {
  render() {
    const { imageUrl, name, dob } = this.props; // Destructive Operator

    return (
      <div style={styles.card}>
        <img src={imageUrl} alt="Patient" style={styles.image} />

        <h2 style={styles.name}>{name}</h2>

        <p style={styles.dob}>
          <strong>Date of Birth:</strong> {dob}
        </p>
      </div>
    );
  }
}

// Simple inline styles
//  Css m5lou2 as object 
const styles = {
  card: {
    width: "250px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "center",
    fontFamily: "Arial",
    backgroundColor: "#f9f9f9",
  },
  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  },
  name: {
    margin: "10px 0 5px 0",
  },
  dob: {
    color: "#555",
  },
};

export default PatientInfo;



// Explanation: const { imageUrl, name, dob } = this.props;
// What this.props is

// In a class-based React component, this.props is the object that contains all properties passed to the component by its parent.

// Example parent usage:
// <PatientInfo
//   imageUrl="https://example.com/pic.jpg"
//   name="Alice Doe"
//   dob="1990-04-01"
// />

//What the destructuring does (step-by-step)( tfkik=destructuring)
//const { imageUrl, name, dob } = this.props;( btkoun hk w kl value brou7 la li elu kif)
//example:
//it creates three new local constants/variables — imageUrl, name, and dob
// kel variable by5od li elou 
// imageUrl ← this.props.imageUrl
// name ← this.props.name
// dob ← this.props.dob

//const { imageUrl, name, dob } = this.props;( mtl e5tsar )
// badal ma ektob hek 
//Equivalent code without destructuring
// const imageUrl = this.props.imageUrl;
// const name = this.props.name;
// const dob = this.props.dob;



// heda byn7at bel App.js 
//// <PatientInfo
//   imageUrl="https://example.com/pic.jpg"
//   name="Alice Doe"
//   dob="1990-04-01"
// />


//<div style={styles.card}>
// 3mlt div 7tyta card style 

// char7 soura
// index.html=> 3mal ref index.js =>fi component asesi kbir esmou App.js
//=> heda component 5l2at fi kaza component li heni button , patient info


// chouf website Wheelers.Me 
//chou klchi mkrar componentchouf card la syerat 
//A component in React is a small, reusable piece of UI (User Interface).
//Think of a component as a function or class that returns HTML

//المكوّن في React هو جزء صغير قابل لإعادة الاستخدام من واجهة المستخدم (UI). تخيّل المكوّن كدالة أو فئة تُرجع HTML