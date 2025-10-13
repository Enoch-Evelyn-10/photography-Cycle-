import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect} from 'react';

//This is my array of photos from AWS S3. arranged into an array to list through the multiple photos I have. The syntax allows the photos to be connected and pulled from my AWS S3 bucket when my program runs. 
//This is ideal to demonstrate my understanding and knowly how of AWS.
const imageList = [
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/Cherri+jpeg+test.jpg",
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/Anisha+png+test.png",
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/night-time-vibes.png",
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/Collage-Image-1.jpeg"

]

//React function syntax labled App 
function App() { 
  const [index, setIndex] = useState(0);

  //This part of the syntax is responsible for the photo to change every 3 secs. 
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % imageList.length);
  //This part of the syntax is time being meseasured in 3000 ms which equals 30s 
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <h1>Elite Exhibition</h1>
      <img
        src={imageList[index]}
        alt={`Slide ${index}`}
        style={{ width: '90%', borderRadius: '12px' }}
      />
    </div>
  );
}

export default App;





