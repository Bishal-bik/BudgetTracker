import {useEffect, useState} from 'react';

const ThemeToggle = () => {
 const[isDarkMode, setIsDarkMode] = useState(false);
//  let [count, setCount] = useState(0);
useEffect(()=>{
     const root = document.documentElement;

    if (isDarkMode) {
      root.style.setProperty("--color-primary", "#043E9A");  
      root.style.setProperty("--color-secondary", "#0c6485");
    } else {
      root.style.setProperty("--color-primary", "#0c6485"); 
      root.style.setProperty("--color-secondary", "#043E9A");
    }
},[isDarkMode])
    return(
        <div>
            <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="bg-primary hover:bg-secondary text-white px-6 rounded-lg duration-300 cursor-pointer"
            >
                {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>
        </div>
    )
}

export default ThemeToggle;