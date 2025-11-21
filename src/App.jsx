import React, { useState } from 'react'
import Page1 from './components/Page1'
import Page2 from './components/Page2'
import Page3 from './components/Page3'

const App = () => {

const [page, setPage] = useState(true); 
  // true = Page1, false = Page2

  const gotoPage2 = () => {
    setPage(false);
  };

  return (

    <div>
     {page ? (
        <Page1 goto={gotoPage2} />
      ) : (
        <Page2 />
      )}

    
    </div>
  )
}

export default App