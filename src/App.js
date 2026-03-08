import React from "react";
import { Card } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Cedric"; // ton prénom

function App() {
  return (
    <div style={{display:"flex", justifyContent:"center", marginTop:"50px"}}>

      <Card style={{ width: "18rem", padding:"10px" }}>
        
        <Image />

        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>

      </Card>

      <div style={{position:"absolute", top:"400px", textAlign:"center"}}>

        <h3>
          Hello, {firstName ? firstName : "there !"}
        </h3>

        {firstName && (
          <img
            src="https://i.pravatar.cc/150"
            alt="profile"
            style={{marginTop:"10px", borderRadius:"50%"}}
          />
        )}

      </div>

    </div>
  );
}

export default App;