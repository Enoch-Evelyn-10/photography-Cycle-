import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect} from 'react';

const imageList = [
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/Cherri+jpeg+test.jpg",
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/Anisha+png+test.png",
  "https://myphotos-nocturne.s3.us-east-1.amazonaws.com/night-time-vibes.png"
]

function App() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % imageList.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <h1>My Photo Gallery</h1>
      <img
        src={imageList[index]}
        alt={`Slide ${index}`}
        style={{ width: '90%', borderRadius: '12px' }}
      />
    </div>
  );
}

export default App;





// function App() {
//   return (
//     <div className="App">
//       <h1>"Morning Star"</h1>
//       <img src="https://myphotos-nocturne.s3.us-east-1.amazonaws.com/astral-butterflies.jpg" alt= "Image of a star" style ={{width: '200px', borderRadius: '8px'}} />
//     </div>
//   );
// }
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <p>
//           The photo gallery.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
