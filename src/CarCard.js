// i will attach an images of car component and create for me coresspond component
// add photo la chkel card badk yeh la sayerat
import React, { Component } from "react";

class CarCard extends Component {
  render() {
    const {
      dealer,
      imageUrl,
      title,
      trim,
      specs,
    } = this.props;

    return (
      <div style={styles.card}>
        
        {/* Dealer Bar */}
        <div style={styles.dealerBar}>
          <span>{dealer}</span>
        </div>

        {/* Car Image */}
        <img src={imageUrl} alt="Car" style={styles.image} />

        {/* Compare Tag */}
        <div style={styles.compareTag}>COMPARE</div>

        {/* Title + Trim */}
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.trim}>{trim}</p>

        {/* Specs */}
        <p style={styles.specs}>{specs}</p>

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <button style={styles.btnPrimary}>CHECK AVAILABILITY</button>
          <button style={styles.btnChat}>CHAT NOW</button>
        </div>
      </div>
    );
  }
}

const styles = {
  card: {
    width: "260px",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial",
    background: "#fff",
  },

  dealerBar: {
    background: "#4a4a4a",
    color: "#fff",
    padding: "6px",
    fontSize: "13px",
    textAlign: "center",
    borderRadius: "4px",
    marginBottom: "8px",
  },

  image: {
    width: "100%",
    borderRadius: "5px",
    marginBottom: "10px",
  },

  compareTag: {
    background: "#FFD700",
    padding: "3px 6px",
    fontSize: "11px",
    fontWeight: "bold",
    width: "70px",
    borderRadius: "3px",
    marginBottom: "8px",
  },

  title: {
    margin: "5px 0 0 0",
    fontSize: "16px",
  },

  trim: {
    margin: "2px 0",
    fontSize: "14px",
    color: "#555",
  },

  specs: {
    margin: "5px 0",
    color: "#777",
    fontSize: "13px",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },

  btnPrimary: {
    background: "#008CFF",
    color: "white",
    border: "none",
    padding: "6px 8px",
    borderRadius: "5px",
    fontSize: "12px",
    cursor: "pointer",
  },

  btnChat: {
    background: "#00C853",
    color: "white",
    border: "none",
    padding: "6px 8px",
    borderRadius: "5px",
    fontSize: "12px",
    cursor: "pointer",
  },
};

export default CarCard;


// we need 5 object for cars
// assure that the link of images is online and exist on the web 
//7et soura iza ma hewi 3tak swar mwejoudi  mn pixaby